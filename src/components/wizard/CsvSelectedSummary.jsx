import { useCampaignAudienceStore } from '../../stores/useCampaignAudienceStore';

export default function CsvSelectedSummary() {
  const importMethod = useCampaignAudienceStore((state) => state.importMethod);
  const csvUploaded = useCampaignAudienceStore((state) => state.csvUploaded);

  if (importMethod !== 'csv' || !csvUploaded) return null;

  return (
    <div className="wizard-panel wizard-panel--collapsed">
      <div className="wizard-panel__timeline">
        <span className="wizard-panel__dot wizard-panel__dot--complete" />
        <span className="wizard-panel__line" />
      </div>

      <div className="wizard-panel__content wizard-panel__content--collapsed">
        <div className="wizard-panel__header">
          <div className="wizard-panel__header-left">
            <span className="wizard-panel__check" aria-hidden="true">✓</span>
            <h3 className="wizard-panel__title">Upload CSV file Selected</h3>
            <span className="wizard-panel__step-badge">Step 1 of 2</span>
          </div>
        </div>
      </div>
    </div>
  );
}
