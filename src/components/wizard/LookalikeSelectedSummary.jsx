import { useCampaignAudienceStore } from '../../stores/useCampaignAudienceStore';

export default function LookalikeSelectedSummary() {
  const importMethod = useCampaignAudienceStore((state) => state.importMethod);
  const lookalikeComplete = useCampaignAudienceStore((state) => state.lookalikeComplete);
  const lookalikeLists = useCampaignAudienceStore((state) => state.lookalikeLists);
  const selectedLookalikeId = useCampaignAudienceStore((state) => state.selectedLookalikeId);
  const openLookalikeModal = useCampaignAudienceStore((state) => state.openLookalikeModal);

  if (importMethod !== 'lookalike' || !lookalikeComplete) return null;

  const selectedList = lookalikeLists.find((list) => list.id === selectedLookalikeId);

  return (
    <div className="wizard-panel">
      <div className="wizard-panel__timeline">
        <span className="wizard-panel__dot wizard-panel__dot--complete" />
      </div>

      <div className="wizard-panel__content">
        <div className="wizard-panel__header">
          <div className="wizard-panel__header-left">
            <span className="wizard-panel__check" aria-hidden="true">✓</span>
            <h3 className="wizard-panel__title">Lookalike Audience Selected</h3>
            <span className="wizard-panel__step-badge">Step 1 of 2</span>
          </div>
        </div>

        <div className="lookalike-summary">
          <p className="lookalike-summary__text">
            <strong>{selectedList?.name ?? 'Selected List'}</strong>
            <span className="lookalike-summary__count">
              {' '}
              ({selectedList?.userCount ?? '1000+'} Users in the List)
            </span>
          </p>
          <button type="button" className="lookalike-summary__change" onClick={openLookalikeModal}>
            Change List
          </button>
        </div>
      </div>
    </div>
  );
}
