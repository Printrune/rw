import type { BotId } from '../../shared/protocol';
import { BASE_PATH } from '../config';

const PORTRAITS = {
  witchdoctor: { file: 'cairn-c4.svg', alt: 'Cairn C4 with twin teal fenders and a front drum', height: 280 },
  tombstone: { file: 'daybreak.svg', alt: 'Daybreak with a round amber shell and three-lobed rotor', height: 280 },
} satisfies Record<BotId, { file: string; alt: string; height: number }>;

export function BotPortrait({ botId, decorative = false }: { botId: BotId; decorative?: boolean }) {
  const portrait = PORTRAITS[botId];
  return <img className="bot-portrait" src={`${BASE_PATH}assets/bots/${portrait.file}`} alt={decorative ? '' : portrait.alt}
    width={420} height={portrait.height} decoding="async" draggable={false} />;
}
