import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import bridge, { type AnyReceiveMethodName, type VKBridgeEvent } from '@vkontakte/vk-bridge';
import {
  Alert,
  Avatar,
  Banner,
  Button,
  Caption,
  Cell,
  Checkbox,
  ConfigProvider,
  Div,
  FixedLayout,
  Group,
  Header,
  Panel,
  PanelHeader,
  PanelHeaderBack,
  Placeholder,
  Progress,
  Radio,
  RichCell,
  Separator,
  SimpleCell,
  Spinner,
  SplitCol,
  SplitLayout,
  Text,
  Textarea,
  Title,
  View
} from '@vkontakte/vkui';
import { Icon24ChevronRight } from '@vkontakte/icons';
import { buildQuestionSet, roleLabels } from './data/questions';
import {
  buildApplicationReport,
  copyTextToClipboard,
  fetchVkUser,
  formatDate,
  getCooldownInfo,
  loadApplicationLocal,
  openCommunityDialog,
  requestMessagesToken,
  saveApplicationLocal,
  sendReportToCommunity
} from './api';
import { VkEmoji } from './vk-emojis';
import type { AnswerRecord, ApplicationReportInput, Question, Role, StoredApplication, VkUser } from './types';

type PanelId = 'home' | 'test' | 'status';
type Appearance = 'light' | 'dark';

function getInitialAppearance(): Appearance {
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

function normalizeAnswer(value: string | string[] | undefined): string | string[] {
  if (Array.isArray(value)) return value;
  return value ?? '';
}

function isAnswered(question: Question, value: string | string[] | undefined): boolean {
  if (question.type === 'multi') return Array.isArray(value) && value.length > 0;
  const text = typeof value === 'string' ? value.trim() : '';
  if (question.required) return text.length > 0;
  if (question.type === 'single') return text.length > 0;
  return true;
}

export default function App() {
  const [activePanel, setActivePanel] = useState<PanelId>('home');
  const [appearance, setAppearance] = useState<Appearance>(getInitialAppearance());
  const [user, setUser] = useState<VkUser | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fallbackReport, setFallbackReport] = useState<string | null>(null);
  const [popout, setPopout] = useState<ReactNode | null>(null);

  const [storedApp, setStoredApp] = useState<StoredApplication | null>(null);
  const [cooldownUntil, setCooldownUntil] = useState<string | null>(null);

  const finishedRef = useRef(false);

  useEffect(() => {
    const handler = (event: VKBridgeEvent<AnyReceiveMethodName>) => {
      if (event.detail?.type === 'VKWebAppUpdateConfig') {
        const scheme = (event.detail.data as { scheme?: string }).scheme;
        if (typeof scheme === 'string') setAppearance(scheme.includes('dark') ? 'dark' : 'light');
      }
    };
    bridge.subscribe(handler);
    bridge.send('VKWebAppGetConfig').then((data: any) => {
      const scheme = data?.scheme;
      if (typeof scheme === 'string') setAppearance(scheme.includes('dark') ? 'dark' : 'light');
    }).catch(() => {});
    return () => bridge.unsubscribe(handler);
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoadingUser(true);
      const [vkUser, saved] = await Promise.all([fetchVkUser(), loadApplicationLocal()]);
      if (!mounted) return;
      setUser(vkUser);
      const app = saved ?? getCooldownInfo().application ?? null;
      if (app) setStoredApp(app);
      const cooldown = getCooldownInfo();
      if (cooldown.until) setCooldownUntil(cooldown.until);
      if (cooldown.blocked) setActivePanel('status');
      setLoadingUser(false);
    })();
    return () => { mounted = false; };
  }, []);

  const total = questions.length;
  const currentQuestion = questions[currentIndex];
  const progressPercent = total > 0 ? Math.round(((currentIndex + 1) / total) * 100) : 0;
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;
  const canProceed = currentQuestion ? isAnswered(currentQuestion, currentAnswer) : false;

  const resetTest = useCallback(() => {
    setQuestions([]);
    setAnswers({});
    setCurrentIndex(0);
    setSelectedRole(null);
    setStartedAt(null);
    setSubmitError(null);
    setFallbackReport(null);
    finishedRef.current = false;
  }, []);

  const startTest = useCallback((role: Role) => {
    const cooldown = getCooldownInfo();
    if (cooldown.blocked && cooldown.until) {
      setCooldownUntil(cooldown.until);
      if (cooldown.application) setStoredApp(cooldown.application);
      setActivePanel('status');
      return;
    }
    setSelectedRole(role);
    setQuestions(buildQuestionSet(role));
    setAnswers({});
    setCurrentIndex(0);
    setStartedAt(Date.now());
    setSubmitError(null);
    setFallbackReport(null);
    finishedRef.current = false;
    setActivePanel('test');
  }, []);

  const handleBack = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => Math.max(0, i - 1));
      return;
    }
    setPopout(
      <Alert
        header="Прервать тест?"
        text="Вы уверены, что хотите прервать тест? Прогресс не сохранится."
        actions={[
          { title: 'Отмена', mode: 'cancel' },
          {
            title: 'Прервать',
            mode: 'destructive',
            action: () => {
              resetTest();
              setActivePanel('home');
            }
          }
        ]}
        actionsLayout="horizontal"
        onClose={() => setPopout(null)}
      />
    );
  }, [currentIndex, resetTest]);

  const setSingleAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const toggleMultiAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => {
      const current = Array.isArray(prev[questionId]) ? (prev[questionId] as string[]) : [];
      const exists = current.includes(value);
      const next = exists ? current.filter((v) => v !== value) : [...current, value];
      return { ...prev, [questionId]: next };
    });
  };

  const setTextAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const buildReport = useCallback((): { report: string; submittedAt: string } | null => {
    if (!selectedRole) return null;
    const durationSeconds = startedAt ? Math.max(1, Math.round((Date.now() - startedAt) / 1000)) : 0;
    const answerRecords: AnswerRecord[] = questions.map((q) => ({
      questionId: q.id,
      question: q.text,
      category: q.category,
      answer: normalizeAnswer(answers[q.id])
    }));
    const submittedAt = new Date().toISOString();
    const input: ApplicationReportInput = {
      user,
      role: selectedRole,
      roleTitle: roleLabels[selectedRole],
      durationSeconds,
      answers: answerRecords,
      submittedAt
    };
    return { report: buildApplicationReport(input), submittedAt: submittedAt };
  }, [answers, questions, selectedRole, startedAt, user]);

  const finishTest = useCallback(async () => {
    if (!selectedRole || finishedRef.current) return;
    const built = buildReport();
    if (!built) return;

    setSubmitting(true);
    setSubmitError(null);
    setFallbackReport(null);

    try {
      const token = await requestMessagesToken();
      await sendReportToCommunity(token, built.report);

      const app: StoredApplication = {
        role: selectedRole,
        submittedAt: built.submittedAt,
        status: 'pending'
      };
      await saveApplicationLocal(app);
      setStoredApp(app);
      const cooldown = getCooldownInfo();
      setCooldownUntil(cooldown.until ?? null);
      finishedRef.current = true;
      setActivePanel('status');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Не удалось отправить заявку.';
      setSubmitError(message);
      setFallbackReport(built.report);
    } finally {
      setSubmitting(false);
    }
  }, [buildReport, selectedRole]);

  const handleNext = async () => {
    if (!currentQuestion) return;
    if (!isAnswered(currentQuestion, currentAnswer)) return;
    if (currentIndex < total - 1) {
      setCurrentIndex((i) => i + 1);
      return;
    }
    await finishTest();
  };

  const closeApp = async () => {
    try {
      await bridge.send('VKWebAppClose', { status: 'success' });
    } catch {
      // no-op outside VK
    }
  };

  const headerUserName = user?.first_name ? user.first_name : 'друг';
  const roleTitle = storedApp ? roleLabels[storedApp.role] : selectedRole ? roleLabels[selectedRole] : '—';
  const submittedAtText = storedApp?.submittedAt ? formatDate(storedApp.submittedAt) : '—';
  const cooldownText = cooldownUntil ? formatDate(cooldownUntil) : '—';
  const cooldownState = getCooldownInfo();
  const isBlocked = cooldownState.blocked;

  const handleFallbackCopy = async () => {
    if (!fallbackReport) return;
    const ok = await copyTextToClipboard(fallbackReport);
    if (ok) setSubmitError('Текст скопирован. Откройте диалог с сообществом и отправьте его.');
    else setSubmitError('Не удалось скопировать текст автоматически. Выделите его вручную.');
    await openCommunityDialog();
  };

  return (
    <ConfigProvider appearance={appearance}>
      <SplitLayout popout={popout}>
        <SplitCol>
          <View activePanel={activePanel}>
            <Panel id="home">
              <PanelHeader delimiter="none">CoreX Team</PanelHeader>

              <div className="corex-hero">
                <div className="corex-hero__icon" aria-hidden="true">
                  <VkEmoji name="shield" size={32} />
                </div>
                <h1 className="corex-hero__title">CoreX Studio — Отбор</h1>
                <p className="corex-hero__subtitle">
                  Официальная платформа тестирования кандидатов и медиа-партнеров
                </p>
              </div>

              <Group className="corex-sheet" separator="hide">
                <Div style={{ paddingTop: 20, paddingBottom: 8 }}>
                  {loadingUser ? (
                    <Cell before={<Spinner size="regular" />}>Загрузка профиля...</Cell>
                  ) : (
                    <SimpleCell
                      before={<Avatar size={48} src={user?.photo_200} initials={!user?.photo_200 ? headerUserName[0] : undefined} />}
                      subtitle="Команда CoreX Studio"
                    >
                      <Text weight="2">Привет, {headerUserName}!</Text>
                    </SimpleCell>
                  )}
                  <div style={{ padding: '4px 16px 0', color: 'var(--vkui--color_text_secondary)' }}>
                    <Text>
                      Пройди вступительное тестирование, чтобы присоединиться к команде CoreX Studio.
                    </Text>
                  </div>
                </Div>

                <Separator />

                <Header mode="secondary">НАПРАВЛЕНИЯ ОТБОРА</Header>

                <RichCell
                  before={
                    <Avatar size={48} style={{ background: 'var(--vkui--color_accent_blue)' }}>
                      <VkEmoji name="code" size={28} />
                    </Avatar>
                  }
                  subhead="Разработка и поддержка проектов CoreX Studio"
                  text="HTML/CSS, JS/TS, React, Node.js, PHP, XenForo, VK API"
                  caption="35–60 вопросов • Проверка знаний"
                  after={<Icon24ChevronRight fill="var(--vkui--color_icon_tertiary)" />}
                  onClick={() => startTest('developer')}
                  disabled={isBlocked}
                  style={{ cursor: isBlocked ? 'default' : 'pointer' }}
                >
                  Разработчик
                </RichCell>

                <RichCell
                  before={
                    <Avatar size={48} style={{ background: 'var(--vkui--color_accent_blue)' }}>
                      <VkEmoji name="media" size={28} />
                    </Avatar>
                  }
                  subhead="Сотрудничество и продвижение проектов"
                  text="Площадки, охваты, тематика и условия сотрудничества"
                  caption="5–15 вопросов • Анкета площадки"
                  after={<Icon24ChevronRight fill="var(--vkui--color_icon_tertiary)" />}
                  onClick={() => startTest('media')}
                  disabled={isBlocked}
                  style={{ cursor: isBlocked ? 'default' : 'pointer' }}
                >
                  Медиа-партнер
                </RichCell>

                {isBlocked && cooldownUntil && (
                  <Div>
                    <Banner
                      before={<VkEmoji name="clock" size={28} />}
                      header="Повторная подача временно недоступна"
                      subheader={`Следующая попытка будет доступна после ${formatDate(cooldownUntil)}.`}
                    />
                  </Div>
                )}

                <Div style={{ paddingTop: 4, paddingBottom: 24 }}>
                  <Banner
                    before={<VkEmoji name="info" size={28} />}
                    header="Как это работает"
                    subheader="Заявка автоматически направляется администрации CoreX Studio после завершения всех вопросов."
                  />
                </Div>
              </Group>
            </Panel>

            <Panel id="test">
              <PanelHeader before={<PanelHeaderBack onClick={handleBack} />}>
                {selectedRole ? roleLabels[selectedRole] : 'Тестирование'}
              </PanelHeader>

              {currentQuestion && (
                <>
                  <div className="corex-progress-wrap">
                    <Progress value={progressPercent} style={{ height: 4, borderRadius: 0 }} />
                  </div>

                  <Group>
                    <div className="corex-question-meta">
                      <Caption level="1" weight="2" className="corex-question-meta__counter">
                        ВОПРОС {currentIndex + 1} ИЗ {total}
                      </Caption>
                      <Caption level="1" className="corex-question-meta__category">
                        {currentQuestion.category}
                      </Caption>
                    </div>

                    <div className="corex-question-title">
                      <Title level="3" weight="2">{currentQuestion.text}</Title>
                    </div>

                    <Separator />

                    <div className="corex-answer-wrap">
                      {currentQuestion.type === 'single' && currentQuestion.options?.map((option) => (
                        <Radio
                          key={option}
                          name={currentQuestion.id}
                          value={option}
                          checked={currentAnswer === option}
                          onChange={() => setSingleAnswer(currentQuestion.id, option)}
                        >
                          {option}
                        </Radio>
                      ))}

                      {currentQuestion.type === 'multi' && currentQuestion.options?.map((option) => {
                        const selectedValues = Array.isArray(currentAnswer) ? currentAnswer : [];
                        return (
                          <Checkbox
                            key={option}
                            checked={selectedValues.includes(option)}
                            onChange={() => toggleMultiAnswer(currentQuestion.id, option)}
                          >
                            {option}
                          </Checkbox>
                        );
                      })}

                      {currentQuestion.type === 'text' && (
                        <Div>
                          <Textarea
                            value={typeof currentAnswer === 'string' ? currentAnswer : ''}
                            onChange={(e) => setTextAnswer(currentQuestion.id, e.target.value)}
                            placeholder={currentQuestion.placeholder || 'Введите ответ'}
                            rows={6}
                          />
                          {currentQuestion.required && (
                            <div className="corex-answer-note">
                              <Caption level="1" style={{ color: 'var(--vkui--color_text_secondary)' }}>
                                Это обязательный вопрос.
                              </Caption>
                            </div>
                          )}
                        </Div>
                      )}

                      {submitError && (
                        <Div>
                          <Banner
                            before={<VkEmoji name="warning" size={28} />}
                            header="Не удалось отправить заявку автоматически"
                            subheader={submitError}
                            actions={
                              fallbackReport
                                ? <Button size="s" mode="secondary" onClick={handleFallbackCopy}>Открыть диалог с сообществом</Button>
                                : undefined
                            }
                          />
                          {fallbackReport && (
                            <Div>
                              <Textarea
                                value={fallbackReport}
                                readOnly
                                rows={6}
                                placeholder="Текст заявки для ручной отправки"
                              />
                            </Div>
                          )}
                          <Div>
                            <Button
                              size="s"
                              mode="tertiary"
                              onClick={() => {
                                setSubmitError(null);
                                void finishTest();
                              }}
                            >
                              Повторить отправку
                            </Button>
                          </Div>
                        </Div>
                      )}
                    </div>
                  </Group>

                  <FixedLayout vertical="bottom" filled>
                    <Separator wide />
                    <div className="corex-bottom-safe">
                      <Button
                        size="l"
                        stretched
                        mode="primary"
                        onClick={handleNext}
                        disabled={!canProceed || submitting}
                        loading={submitting}
                      >
                        {currentIndex === total - 1 ? 'Отправить заявку' : 'Далее'}
                      </Button>
                    </div>
                  </FixedLayout>
                </>
              )}
            </Panel>

            <Panel id="status">
              <PanelHeader>Статус заявки</PanelHeader>

              <Group>
                <Placeholder
                  icon={
                    <span className="corex-emoji-badge" aria-hidden="true">
                      <VkEmoji name="check" size={32} />
                    </span>
                  }
                  title="Заявка отправлена на рассмотрение"
                >
                  Ваша анкета на позицию «{roleTitle}» передана руководству CoreX Studio. Решение придет в личные сообщения ВКонтакте.
                </Placeholder>
              </Group>

              <Group header={<Header mode="secondary">ДЕТАЛИ ЗАЯВКИ</Header>} className="corex-status-details">
                <SimpleCell indicator={<Caption level="1" weight="2" style={{ color: 'var(--vkui--color_accent_blue)' }}>На рассмотрении</Caption>}>
                  Статус
                </SimpleCell>
                <SimpleCell indicator={<Text>{roleTitle}</Text>}>Направление</SimpleCell>
                <SimpleCell indicator={<Text>{submittedAtText}</Text>}>Дата подачи</SimpleCell>
                <SimpleCell indicator={<Text>{cooldownText}</Text>}>Повторная попытка после</SimpleCell>
              </Group>

              <Div style={{ paddingBottom: 24 }}>
                <Button size="l" stretched mode="secondary" onClick={closeApp}>
                  Вернуться в сообщество
                </Button>
              </Div>
            </Panel>
          </View>
        </SplitCol>
      </SplitLayout>
    </ConfigProvider>
  );
}
