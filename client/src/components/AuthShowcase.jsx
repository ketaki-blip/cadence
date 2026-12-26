import { CadenceMark } from './Icons';

export default function AuthShowcase() {
  return (
    <aside className="auth-showcase" aria-hidden="true">
      <div className="auth-brand">
        <CadenceMark size={28} dark />
        <span>Cadence</span>
      </div>

      <div className="auth-hero">
        <h2>Your job search, in rhythm.</h2>
        <p>
          Track every role, follow-up date, and interview stage in one calm workspace—with CSV
          export whenever you need it.
        </p>

        <div className="auth-preview">
          <div className="preview-row">
            <div>
              <div className="preview-company">Stripe</div>
              <div className="preview-role">Frontend Engineer · Remote</div>
            </div>
            <span className="preview-pill pill-teal">Offer</span>
          </div>
          <div className="preview-row">
            <div>
              <div className="preview-company">Linear</div>
              <div className="preview-role">Product Engineer · EU</div>
            </div>
            <span className="preview-pill pill-amber">Interview</span>
          </div>
          <div className="preview-row">
            <div>
              <div className="preview-company">Vercel</div>
              <div className="preview-role">Full-Stack Developer</div>
            </div>
            <span className="preview-pill pill-blue">Applied</span>
          </div>
        </div>
      </div>

      <div className="auth-footnote">Private to your account · Built with MERN</div>
    </aside>
  );
}
