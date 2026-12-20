import bridge from '@vkontakte/vk-bridge';
import type { ApplicationReportInput, Role, StoredApplication, VkUser } from './types';

const STORAGE_KEY = 'corex_application_status';
const COOLDOWN_DAYS = 7;

export const VK_APP_ID = 54981680;
export const COMMUNITY_PEER_ID = -243795335;
export const VK_API_VERSION = '5.199';

export async function fetchVkUser(): Promise<VkUser | null> {
  try {
    const user = await bridge.send('VKWebAppGetUserInfo');
    return user as VkUser;
  } catch {
    return null;
  }
}

export function getCooldownInfo(): { blocked: boolean; until?: string; application?: StoredApplication } {
  const local = localStorage.getItem(STORAGE_KEY);
  if (!local) return { blocked: false };
  try {
    const app = JSON.parse(local) as StoredApplication;
    const submitted = new Date(app.submittedAt).getTime();
    const untilMs = submitted + COOLDOWN_DAYS * 24 * 60 * 60 * 1000;
    if (Date.now() < untilMs) {
      return { blocked: true, until: new Date(untilMs).toISOString(), application: app };
    }
    return { blocked: false, application: app };
  } catch {
    return { blocked: false };
  }
}

export async function saveApplicationLocal(application: StoredApplication): Promise<void> {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(application));
  try {
    await bridge.send('VKWebAppStorageSet', { key: STORAGE_KEY, value: JSON.stringify(application) });
  } catch {
    // localStorage fallback is enough
  }
}

export async function loadApplicationLocal(): Promise<StoredApplication | null> {
  const local = localStorage.getItem(STORAGE_KEY);
  if (local) {
    try {
      return JSON.parse(local) as StoredApplication;
    } catch {
      // ignore
    }
  }
  try {
    const res = await bridge.send('VKWebAppStorageGet', { keys: [STORAGE_KEY] });
    const value = res.keys?.[0]?.value;
    if (value) {
      localStorage.setItem(STORAGE_KEY, value);
      return JSON.parse(value) as StoredApplication;
    }
  } catch {
    // ignore
  }
  return null;
}

export function formatDate(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return iso;
  }
}

function formatDuration(totalSeconds: number): string {
  const sec = Math.max(0, Math.round(totalSeconds) || 0);
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const parts: string[] = [];
  if (h > 0) parts.push(`${h} ч`);
  if (m > 0 || h > 0) parts.push(`${m} мин`);
  parts.push(`${s} сек`);
  return parts.join(' ');
}

function formatAnswer(answer: string | string[]): string {
  if (Array.isArray(answer)) return answer.length ? answer.join(', ') : '—';
  return answer.trim() ? answer.trim() : '—';
}

export function buildApplicationReport(input: ApplicationReportInput): string {
  const fullName = input.user
    ? [input.user.first_name, input.user.last_name].filter(Boolean).join(' ')
    : 'Неизвестный пользователь';
  const userId = input.user?.id ? `@id${input.user.id}` : 'id не указан';
  const submitted = formatDate(input.submittedAt);

  const lines: string[] = [
    'Заявка CoreX Team',
    '',
    `Направление: ${input.roleTitle}`,
    `Кандидат: ${fullName} (${userId})`,
    `Время прохождения: ${formatDuration(input.durationSeconds)}`,
    `Дата отправки: ${submitted}`,
    `Кол-во ответов: ${input.answers.length}`,
    '',
    'Ответы:'
  ];

  input.answers.forEach((item, index) => {
    const category = item.category ? `[${item.category}] ` : '';
    lines.push('');
    lines.push(`${index + 1}. ${category}${item.question}`);
    lines.push(`Ответ: ${formatAnswer(item.answer)}`);
  });

  return lines.join('\n');
}

export function splitReport(text: string, maxLength = 3500): string[] {
  const chunks: string[] = [];
  let remaining = text;

  while (remaining.length > maxLength) {
    let cut = remaining.lastIndexOf('\n\n', maxLength);
    if (cut < maxLength * 0.5) cut = remaining.lastIndexOf('\n', maxLength);
    if (cut < maxLength * 0.5) cut = maxLength;
    chunks.push(remaining.slice(0, cut).trim());
    remaining = remaining.slice(cut).trim();
  }

  if (remaining.trim()) chunks.push(remaining.trim());
  return chunks.length ? chunks : [text];
}

function getTokenFromResult(result: unknown): string | null {
  if (!result || typeof result !== 'object') return null;
  const obj = result as Record<string, unknown>;
  const candidates = [obj.access_token, obj.token, obj.accessToken];
  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.length > 0) return candidate;
  }
  return null;
}

export async function requestMessagesToken(): Promise<string> {
  const result = await bridge.send('VKWebAppGetAuthToken', {
    app_id: VK_APP_ID,
    scope: 'messages'
  });

  const token = getTokenFromResult(result);
  if (!token) throw new Error('Не удалось получить доступ к сообщениям');
  return token;
}

export async function sendReportToCommunity(token: string, report: string): Promise<void> {
  const parts = splitReport(report, 3500);

  for (let i = 0; i < parts.length; i += 1) {
    const prefix = parts.length > 1 ? `(${i + 1}/${parts.length})\n` : '';
    await bridge.send('VKWebAppCallAPIMethod', {
      method: 'messages.send',
      params: {
        peer_id: COMMUNITY_PEER_ID,
        random_id: Math.floor(Math.random() * 2_000_000_000) + i,
        message: prefix + parts[i],
        access_token: token,
        v: VK_API_VERSION
      }
    });
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export async function openCommunityDialog(): Promise<void> {
  window.open(`https://vk.com/im?sel=${COMMUNITY_PEER_ID}`, '_blank', 'noopener,noreferrer');
}
