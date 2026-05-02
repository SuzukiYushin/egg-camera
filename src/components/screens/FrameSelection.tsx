import { useState } from 'react';
import { IPad } from '../IPad';
import { Baby } from '../Baby';
import { FrameOverlay } from '../FrameOverlay';
import { FRAMES } from '../../data/frames';

interface FrameSelectionProps {
  onNext: () => void;
}

export function FrameSelection({ onNext }: FrameSelectionProps) {
  const [selectedId, setSelectedId] = useState('flower');
  const sel = FRAMES.find(f => f.id === selectedId)!;

  return (
    <IPad step={3} animKey="frame">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '24px 48px 0' }}>
          <div className="t-eyebrow" style={{ marginBottom: 10 }}>ステップ 3 / 9</div>
          <div className="t-heading" style={{ fontSize: 24 }}>フレームを選んでください</div>
          <div className="t-body" style={{ fontSize: 13, marginTop: 4 }}>
            写真に重ねるグラフィックを選びます
          </div>
        </div>

        {/* Large preview */}
        <div style={{
          flex: 1, margin: '16px 48px 0',
          borderRadius: 16, overflow: 'hidden',
          background: 'var(--color-brand-50)',
          position: 'relative',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '1.5px solid var(--color-brand-100)',
        }}>
          <Baby size={260} color="#C8DCEE" faceColor="#7AAAD4" />
          <FrameOverlay type={sel.type} size={400} />
          <div style={{
            position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)',
            background: 'rgba(255,255,255,0.92)', borderRadius: 99,
            padding: '6px 20px', border: '1px solid var(--color-brand-200)',
            fontFamily: 'Noto Sans JP', fontSize: 13, fontWeight: 500,
            color: 'var(--color-brand-500)', backdropFilter: 'blur(4px)',
            whiteSpace: 'nowrap',
          }}>{sel.label}</div>
        </div>

        {/* Thumbnail row */}
        <div style={{
          flexShrink: 0, padding: '14px 48px 0',
          display: 'flex', gap: 12,
          overflowX: 'auto', scrollSnapType: 'x mandatory',
        }}>
          {FRAMES.map(f => (
            <div
              key={f.id}
              className={`frame-thumb${selectedId === f.id ? ' selected' : ''}`}
              onClick={() => setSelectedId(f.id)}
              style={{ scrollSnapAlign: 'start' }}
            >
              <div style={{
                height: 80, background: 'var(--color-brand-50)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative', overflow: 'hidden',
              }}>
                <Baby size={60} color="#C8DCEE" faceColor="#7AAAD4" />
                <FrameOverlay type={f.type} size={110} />
              </div>
              <div style={{
                padding: '6px 0', textAlign: 'center',
                fontFamily: 'Noto Sans JP', fontSize: 11,
                color: selectedId === f.id ? 'var(--color-brand-500)' : 'var(--color-ink-400)',
                fontWeight: selectedId === f.id ? 500 : 400,
                background: '#fff', borderTop: '1px solid var(--color-gray-100)',
              }}>{f.label}</div>
            </div>
          ))}
        </div>

        <div style={{ padding: '14px 48px 32px', flexShrink: 0 }}>
          <button className="btn-primary" onClick={onNext}>
            このフレームで撮影する
          </button>
        </div>
      </div>
    </IPad>
  );
}
