import shield1x from './assets/emoji/shield.png';
import shield2x from './assets/emoji/shield-2x.png';
import code1x from './assets/emoji/code.png';
import code2x from './assets/emoji/code-2x.png';
import media1x from './assets/emoji/media.png';
import media2x from './assets/emoji/media-2x.png';
import info1x from './assets/emoji/info.png';
import info2x from './assets/emoji/info-2x.png';
import check1x from './assets/emoji/check.png';
import check2x from './assets/emoji/check-2x.png';
import send1x from './assets/emoji/send.png';
import send2x from './assets/emoji/send-2x.png';
import clock1x from './assets/emoji/clock.png';
import clock2x from './assets/emoji/clock-2x.png';
import retry1x from './assets/emoji/retry.png';
import retry2x from './assets/emoji/retry-2x.png';
import warning1x from './assets/emoji/warning.png';
import warning2x from './assets/emoji/warning-2x.png';

export type VkEmojiName =
  | 'shield'
  | 'code'
  | 'media'
  | 'info'
  | 'check'
  | 'send'
  | 'clock'
  | 'retry'
  | 'warning';

// PNG files are copied from the official VK emoji CDN:
// https://vk.com/images/emoji/<code>.png and <code>_2x.png.
// Both 1x and 2x variants are bundled so Retina screens get the native asset.
const EMOJI: Record<VkEmojiName, { src: string; srcSet: string; label: string }> = {
  shield: { src: shield1x, srcSet: `${shield1x} 1x, ${shield2x} 2x`, label: 'щит' },
  code: { src: code1x, srcSet: `${code1x} 1x, ${code2x} 2x`, label: 'ноутбук' },
  media: { src: media1x, srcSet: `${media1x} 1x, ${media2x} 2x`, label: 'кино' },
  info: { src: info1x, srcSet: `${info1x} 1x, ${info2x} 2x`, label: 'информация' },
  check: { src: check1x, srcSet: `${check1x} 1x, ${check2x} 2x`, label: 'галочка' },
  send: { src: send1x, srcSet: `${send1x} 1x, ${send2x} 2x`, label: 'конверт' },
  clock: { src: clock1x, srcSet: `${clock1x} 1x, ${clock2x} 2x`, label: 'часы' },
  retry: { src: retry1x, srcSet: `${retry1x} 1x, ${retry2x} 2x`, label: 'повтор' },
  warning: { src: warning1x, srcSet: `${warning1x} 1x, ${warning2x} 2x`, label: 'внимание' }
};

interface VkEmojiProps {
  name: VkEmojiName;
  size?: number;
  className?: string;
}

export function VkEmoji({ name, size = 20, className }: VkEmojiProps) {
  const emoji = EMOJI[name];

  return (
    <img
      className={`vk-emoji ${className || ''}`}
      src={emoji.src}
      srcSet={emoji.srcSet}
      alt={emoji.label}
      width={size}
      height={size}
      draggable={false}
      decoding="async"
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        objectFit: 'contain',
        verticalAlign: 'middle'
      }}
    />
  );
}
