import { useState } from 'react';
import { IPad } from '../IPad';
import { Baby } from '../Baby';

interface PhotoSelectProps {
  onNext: () => void;
}

const BABIES = [
  { color: '#C8DCEE', face: '#7AAAD4' },
  { color: '#C8E0C0', face: '#6AAA6A' },
  { color: '#E0C8DC', face: '#AA7AA8' },
  { color: '#E0D0C0', face: '#AA8855' },
  { color: '#C8DCEE', face: '#5A8CC2' },
  { color: '#DCE0C8', face: '#8AAA55' },
];

export function PhotoSelect({ onNext }: PhotoSelectProps) {
  const [sel, setSel] = useState<number | null>(null);

  return (
    <IPad step={5} animKey="photosel">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '24px 48px 12px', flexShrink: 0 }}>
          <div className="t-eyebrow" style={{ marginBottom: 10 }}>ステップ 5 / 9</div>
          <div className="t-heading" style={{ fontSize: 24 }}>1枚選んでください</div>
          <div className="t-body" style={{ fontSize: 13, marginTop: 4 }}>
            6枚の中からお気に入りを1枚だけ
          </div>
        </div>

        {/* 2×3 grid */}
        <div style={{
          flex: 1, padding: '0 48px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: 'repeat(3, 1fr)',
          gap: 12, overflow: 'hidden',
        }}>
          {BABIES.map((b, i) => (
            <div
              key={i}
              className={`photo-cell${sel === i ? ' selected' : ''}`}
              onClick={() => setSel(i)}
              style={{
                background: `linear-gradient(135deg, ${b.color}44 0%, ${b.color}22 100%)`,
                border: `1.5px solid ${b.color}88`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Baby size={80} color={b.color} faceColor={b.face} />
              {sel === i && <div className="check">✓</div>}
            </div>
          ))}
        </div>

        <div style={{ padding: '14px 48px 32px', flexShrink: 0 }}>
          <button
            className="btn-primary"
            disabled={sel === null}
            onClick={() => sel !== null && onNext()}
          >
            この写真に決める
          </button>
        </div>
      </div>
    </IPad>
  );
}
