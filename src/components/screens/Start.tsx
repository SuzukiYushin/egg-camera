import { IPad } from '../IPad';
import { Baby } from '../Baby';
import { FrameOverlay } from '../FrameOverlay';

interface StartProps {
  onNext: () => void;
}

export function Start({ onNext }: StartProps) {
  return (
    <IPad animKey="start">
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        background: 'linear-gradient(160deg, #EDF4FA 0%, #ffffff 60%)',
      }}>
        <div style={{ padding: '56px 48px 0', textAlign: 'center' }}>
          <div style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 11, fontWeight: 300,
            letterSpacing: '0.32em', color: 'var(--color-ink-300)',
            textTransform: 'uppercase', marginBottom: 10,
          }}>familiar</div>
          <div style={{
            fontFamily: 'Noto Sans JP', fontWeight: 300, fontSize: 46,
            color: 'var(--color-ink-900)', letterSpacing: '0.04em', lineHeight: 1,
          }}>Egg Camera</div>
          <div style={{
            fontFamily: 'Noto Sans JP', fontSize: 13,
            color: 'var(--color-ink-300)', marginTop: 12, letterSpacing: '0.1em',
          }}>大切な瞬間を、ていねいに。</div>
        </div>

        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute',
            width: 320, height: 320, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(184,210,232,0.35) 0%, transparent 70%)',
          }} />
          <div style={{ position: 'relative', width: 280, height: 280 }}>
            <div style={{
              position: 'absolute', inset: 0, borderRadius: 24,
              background: 'rgba(237,244,250,0.8)',
              border: '1.5px solid rgba(184,210,232,0.6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Baby size={200} color="#C8DCEE" faceColor="#7AAAD4" />
            </div>
            <FrameOverlay type="flower" size={280} />
          </div>
        </div>

        <div style={{ padding: '0 48px 60px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
          <button
            className="btn-primary"
            style={{ fontSize: 20, height: 72, borderRadius: 18 }}
            onClick={onNext}
          >
            はじめる
          </button>
          <span className="t-caption">タップしてスタート</span>
        </div>
      </div>
    </IPad>
  );
}
