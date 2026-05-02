import { IPad } from '../IPad';
import { Page } from '../Page';
import { Baby } from '../Baby';
import { FrameOverlay } from '../FrameOverlay';

interface FinalPreviewProps {
  onNext: () => void;
  onBack: () => void;
}

export function FinalPreview({ onNext, onBack }: FinalPreviewProps) {
  return (
    <IPad step={6} animKey="preview">
      <Page style={{ paddingTop: 24, paddingBottom: 32 }}>
        <div className="t-eyebrow" style={{ marginBottom: 10 }}>ステップ 6 / 9</div>
        <div className="t-heading" style={{ fontSize: 24, marginBottom: 4 }}>完成イメージ</div>
        <div className="t-body" style={{ fontSize: 13, marginBottom: 16 }}>
          写真とフレームの合成プレビュー
        </div>

        {/* Composited preview */}
        <div style={{
          flex: 1, borderRadius: 20, overflow: 'hidden',
          background: 'linear-gradient(135deg, #EDF4FA 0%, #F8FAFC 100%)',
          border: '1.5px solid var(--color-brand-100)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          <Baby size={300} color="#C8DCEE" faceColor="#7AAAD4" />
          <FrameOverlay type="flower" size={500} />
          <div style={{
            position: 'absolute', top: 16, left: 0, right: 0,
            display: 'flex', justifyContent: 'center',
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.88)',
              borderRadius: 99, padding: '6px 24px',
              border: '1px solid rgba(184,210,232,0.6)',
              backdropFilter: 'blur(6px)',
              fontFamily: 'Noto Sans JP', fontSize: 13,
              color: 'var(--color-brand-500)', fontWeight: 500,
            }}>ゆうちゃん — 生後 8ヶ月</div>
          </div>
          <div style={{
            position: 'absolute', bottom: 14, right: 16,
            fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic',
            fontSize: 12, color: 'rgba(122,170,212,0.7)', letterSpacing: '0.1em',
          }}>Egg Camera</div>
        </div>

        <div style={{
          fontFamily: 'Noto Sans JP', fontSize: 13,
          color: 'var(--color-ink-300)', textAlign: 'center', marginTop: 10,
        }}>
          フレーム：春のお花
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
          <button className="btn-primary" onClick={onNext}>この写真を保存する</button>
          <button className="btn-ghost" onClick={onBack}>フレームを変える</button>
        </div>
      </Page>
    </IPad>
  );
}
