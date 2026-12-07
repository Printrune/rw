import type { BotId } from '../../shared/protocol';
import { BASE_PATH } from '../config';

const PORTRAITS = {
  witchdoctor: { file: 'cairn-c4.webp', alt: 'Cairn C4 with teal wheel guards, a vented ivory hatch and a machined front drum', height: 400 },
  tombstone: { file: 'daybreak.webp', alt: 'Daybreak with a segmented amber shell and three swept metal rotor lobes', height: 400 },
} satisfies Record<BotId, { file: string; alt: string; height: number }>;

export function BotPortrait({ botId, decorative = false }: { botId: BotId; decorative?: boolean }) {
  const portrait = PORTRAITS[botId];
  return <img className="bot-portrait" src={`${BASE_PATH}assets/bots/${portrait.file}`} alt={decorative ? '' : portrait.alt}
    width={600} height={portrait.height} decoding="async" draggable={false} />;
}

