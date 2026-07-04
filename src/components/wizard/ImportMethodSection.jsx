import { useCampaignAudienceStore } from '../../stores/useCampaignAudienceStore';
import { IMPORT_METHODS } from '../../constants/importMethods';
import { CardCheckIcon } from '../../icons';

export default function ImportMethodSection() {
  const importMethod = useCampaignAudienceStore((state) => state.importMethod);
  const setImportMethod = useCampaignAudienceStore((state) => state.setImportMethod);
  const csvUploaded = useCampaignAudienceStore((state) => state.csvUploaded);
  const linkedinValidation = useCampaignAudienceStore((state) => state.linkedinValidation);
  const lookalikeComplete = useCampaignAudienceStore((state) => state.lookalikeComplete);
  const webhookValidation = useCampaignAudienceStore((state) => state.webhookValidation);

  const isComplete =
    (importMethod === 'linkedin' && linkedinValidation === 'valid') ||
    (importMethod === 'csv' && csvUploaded) ||
    (importMethod === 'lookalike' && lookalikeComplete) ||
    (importMethod === 'webhook' && webhookValidation === 'valid');

  const handleMethodClick = (methodId) => {
    setImportMethod(methodId);
  };

  return (
    <div className="wizard-panel">
      <div className="wizard-panel__timeline">
        <span className={`wizard-panel__dot${isComplete ? ' wizard-panel__dot--complete' : ' wizard-panel__dot--active'}`} />
        <span className="wizard-panel__line" />
      </div>

      <div className="wizard-panel__content">
        <div className="wizard-panel__header">
          <div className="wizard-panel__header-left">
            {/* {isComplete && <span className="wizard-panel__check" aria-hidden="true">✓</span>} */}
            <h3 className="wizard-panel__title">Choose Import Method</h3>
            <span className="wizard-panel__step-badge">Step 1 of 2</span>
          </div>
        </div>

        <div className="campaign-wizard__import-grid">
          {IMPORT_METHODS.map((method) => {
            const isSelected = importMethod === method.id;
            const { Icon } = method;

            return (
              <button
                key={method.id}
                type="button"
                className={`campaign-wizard__import-card${isSelected ? ' campaign-wizard__import-card--selected' : ''}`}
                onClick={() => handleMethodClick(method.id)}
              >
                {isSelected && (
                  <span className="campaign-wizard__import-check">
                    <CardCheckIcon />
                  </span>
                )}
                <span className="campaign-wizard__import-icon">
                  <Icon />
                </span>
                <span className="campaign-wizard__import-title">{method.title}</span>
                <span className="campaign-wizard__import-desc">
                  {method.description}
                  {method.linkText && (
                    <>
                      {' '}
                      <span
                        className="campaign-wizard__import-link"
                        onClick={(event) => event.stopPropagation()}
                        onKeyDown={(event) => event.stopPropagation()}
                        role="presentation"
                      >
                        {method.linkText}
                      </span>
                    </>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
