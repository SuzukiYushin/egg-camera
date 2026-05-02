import { useState, useEffect } from 'react';
import { IPad } from '../IPad';
import { Baby } from '../Baby';

interface CaptureProps {
  onNext: () => void;
}

export function Capture({ onNext }: CaptureProps) {
  const [count, setCount] = useState(1);

  useEffect(() => {
    if (count >= 6) {
      const t = setTimeout(onNext, 800);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setCount(c => c + 1), 900);
    return () => clearTimeout(t);
  }, [count, onNext]);

  const done = count >= 6;

  return (
    <IPad step={4} animKey={`cap${count}`}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '24px 48px 40px', gap: 16 }}>
        <div>
          <div className="t-eyebrow" style={{ marginBottom: 8 }}>ステップ 4 / 9</div>
          <div className="t-heading" style={{ fontSize: 24 }}>
            {done ? '撮影完了！' : '自動撮影中です'}
          </div>
          <div className="t-body" style={{ fontSize: 13, marginTop: 4 }}>
            {done
              ? '写真を確認してください'
              : '赤ちゃんを見ていてください — 自動で進みます'
            }
          </div>
        </div>

        {/* Large counter */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{
            fontFamily: 'Noto Sans JP', fontWeight: 300, fontSize: 80,
            color: done ? 'var(--color-success)' : 'var(--color-brand-500)',
            lineHeight: 1, transition: 'color 0.3s',
          }}>{done ? '✓' : count}</span>
          {!done && (
            <span style={{ fontFamily: 'Noto Sans JP', fontSize: 22, color: 'var(--color-ink-300)' }}>
              / 6 枚
            </span>
          )}
        </div>

        {/* Pip indicators */}
        <div style={{ display: 'flex', gap: 10 }}>
          {[1, 2, 3, 4, 5, 6].map(n => (
            <div key={n} style={{
              width: 44, height: 44, borderRadius: '50%',
              background: n < count
                ? 'var(--color-brand-300)'
                : n === count
                  ? 'var(--color-brand-500)'
                  : 'var(--color-gray-100)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: n <= count ? '#fff' : 'var(--color-ink-300)',
              fontFamily: 'Noto Sans JP', fontSize: 14, fontWeight: 500,
              transition: 'background 0.3s, color 0.3s',
              boxShadow: n === count && !done ? '0 0 0 4px rgba(90,140,194,0.2)' : 'none',
            }}>
              {n < count ? '✓' : n}
            </div>
          ))}
        </div>

        {/* Camera view */}
        <div style={{
          flex: 1, borderRadius: 16, overflow: 'hidden',
          background: 'var(--color-brand-50)',
          border: '1.5px solid var(--color-brand-100)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          <Baby size={240} color="#C8DCEE" faceColor="#7AAAD4" />
          <div key={count} style={{
            position: 'absolute', inset: 0,
            background: 'rgba(255,255,255,0)',
            animation: 'shutterFlash 0.3s ease-out',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)',
            background: 'rgba(0,0,0,0.4)', borderRadius: 99,
            padding: '4px 14px',
            fontFamily: 'Noto Sans JP', fontSize: 11, color: 'rgba(255,255,255,0.8)',
            letterSpacing: '0.06em',
          }}>真上からのカメラ映像</div>
        </div>
      </div>
    </IPad>
  );
}
