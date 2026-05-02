export type FrameType = 'flower' | 'simple' | 'stars' | 'rainbow';

export interface Frame {
  id: string;
  label: string;
  type: FrameType;
}

export const FRAMES: Frame[] = [
  { id: 'flower',  label: '春のお花',  type: 'flower' },
  { id: 'simple',  label: 'シンプル',  type: 'simple' },
  { id: 'stars',   label: '星空',      type: 'stars' },
  { id: 'rainbow', label: 'にじいろ',  type: 'rainbow' },
  { id: 'simple2', label: 'おやすみ',  type: 'simple' },
];
