import { useCampaignAudienceStore } from '../../stores/useCampaignAudienceStore';
import { InfoIcon } from '../../icons';

export default function WebhookSection() {
  const importMethod = useCampaignAudienceStore((state) => state.importMethod);
  const webhookUrl = useCampaignAudienceStore((state) => state.webhookUrl);
  const webhookValidation = useCampaignAudienceStore((state) => state.webhookValidation);
  const setWebhookUrl = useCampaignAudienceStore((state) => state.setWebhookUrl);
  const validateWebhookUrl = useCampaignAudienceStore((state) => state.validateWebhookUrl);

  if (importMethod !== 'webhook') return null;

  const isValid = webhookValidation === 'valid';
  const isInvalid = webhookValidation === 'invalid';

  return (
    <div className="wizard-panel">
      <div className="wizard-panel__timeline">
        <span className={`wizard-panel__dot${isValid ? ' wizard-panel__dot--complete' : ' wizard-panel__dot--active'}`} />
      </div>

      <div className="wizard-panel__content">
        <div className="wizard-panel__header">
          <div className="wizard-panel__header-left">
            <h3 className="wizard-panel__title">Inbound Webhook URL</h3>
            <span className="wizard-panel__step-badge">Step 1 of 2</span>
          </div>
        </div>

        <div className="linkedin-section__info">
          <InfoIcon />
          <p className="linkedin-section__info-text">
            Sync leads from <span className="linkedin-section__link">Zapier</span>,{' '}
            <span className="linkedin-section__link">Make.com</span> or other tools in real time
          </p>
        </div>

        <div className="linkedin-section__input-row">
          <div
            className={`linkedin-section__input-wrap${isInvalid ? ' linkedin-section__input-wrap--error' : ''}${isValid ? ' linkedin-section__input-wrap--success' : ''}`}
          >
            <input
              type="url"
              className="linkedin-section__input"
              placeholder="https://hooks.zapier.com/hooks/catch/..."
              value={webhookUrl}
              onChange={(event) => setWebhookUrl(event.target.value)}
            />
            <button
              type="button"
              className="linkedin-section__validate-btn"
              onClick={validateWebhookUrl}
              disabled={!webhookUrl.trim()}
            >
              Validate
            </button>
          </div>
        </div>

        {isInvalid && (
          <p className="linkedin-section__error" role="alert">
            Please paste a webhook URL
          </p>
        )}

        <p className="linkedin-section__helper">* Paste your inbound webhook URL to receive leads</p>
      </div>
    </div>
  );
}
