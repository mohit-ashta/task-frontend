export default function StatsEmptyStep({ onPrevious, onLaunch }) {
  return (
    <div className="stats-empty">
      <div className="stats-empty__card">
        <div className="stats-empty__illustration" aria-hidden="true">
          <svg width="120" height="90" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="10" y="10" width="100" height="70" rx="6" fill="#D0DCFF" fillOpacity="0.5" />
            <rect x="22" y="50" width="12" height="22" rx="2" fill="#3666EE" fillOpacity="0.6" />
            <rect x="40" y="40" width="12" height="32" rx="2" fill="#3666EE" />
            <rect x="58" y="48" width="12" height="24" rx="2" fill="#3666EE" fillOpacity="0.7" />
            <circle cx="88" cy="35" r="14" stroke="#3666EE" strokeWidth="3" fill="none" />
          </svg>
        </div>
        <h2 className="stats-empty__title">No Stats Yet</h2>
        <p className="stats-empty__desc">Once Campaign is launched, Statistics will be shown here.</p>
        <button type="button" className="stats-empty__launch-btn" onClick={onLaunch}>
          <span aria-hidden="true">🚀</span>
          Launch Campaign
        </button>
      </div>

      <div className="stats-empty__footer">
        <button type="button" className="sender-step__previous" onClick={onPrevious}>
          ← Previous
        </button>
      </div>
    </div>
  );
}
