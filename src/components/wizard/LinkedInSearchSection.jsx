import { useCampaignAudienceStore } from '../../stores/useCampaignAudienceStore';
import { ExclaimIcon, InfoIcon, LinkedInIcon, SearchGuideIcon } from '../../icons';

export default function LinkedInSearchSection() {
  const importMethod = useCampaignAudienceStore((state) => state.importMethod);
  const linkedinUrl = useCampaignAudienceStore((state) => state.linkedinUrl);
  const linkedinValidation = useCampaignAudienceStore((state) => state.linkedinValidation);
  const linkedinError = useCampaignAudienceStore((state) => state.linkedinError);
  const setLinkedinUrl = useCampaignAudienceStore((state) => state.setLinkedinUrl);
  const validateLinkedinUrl = useCampaignAudienceStore((state) => state.validateLinkedinUrl);

  if (importMethod !== 'linkedin') return null;

  const isValid = linkedinValidation === 'valid';
  const isInvalid = linkedinValidation === 'invalid';

  return (
    <div className="wizard-panel">
      <div className="wizard-panel__timeline">
        <span className={`wizard-panel__dot${isValid ? ' wizard-panel__dot--complete' : ' wizard-panel__dot--active'}`} />
      </div>

      <div className="wizard-panel__content">
        <div className="wizard-panel__header">
          <div className="wizard-panel__header-left">
            <h3 className="wizard-panel__title">Paste LinkedIn Search URL</h3>
            <span className="wizard-panel__step-badge">Step 1 of 2</span>
          </div>
        </div>

       <div className="linkedin-section__form">
       <div className="linkedin-section__info">
          <LinkedInIcon />
          <p className="linkedin-section__info-text">
            Find your target audience with{' '}
            <span className="linkedin-section__link">LinkedIn Search</span> or{' '}
            <span className="linkedin-section__link">Sales Navigator</span> or{' '}
            <span className="linkedin-section__link">Post URL</span>, or{' '}
            <span className="linkedin-section__link">Group URL</span>
          </p>
          <button type="button" className="linkedin-section__guide">
            <ExclaimIcon />
            Search Guide
          </button>
        </div>

        <div className="linkedin-section__form-input">
          <div
            className={`linkedin-section__input-wrap${isInvalid ? ' linkedin-section__input-wrap--error' : ''}${isValid ? ' linkedin-section__input-wrap--success' : ''}`}
          >
            <input
              type="url"
              className="linkedin-section__input"
              placeholder="https://www.linkedin.com/search/results/people/?keywords="
              value={linkedinUrl}
              onChange={(event) => setLinkedinUrl(event.target.value)}
            />
            <button
              type="button"
              className="linkedin-section__validate-btn"
              onClick={validateLinkedinUrl}
              disabled={!linkedinUrl.trim()}
            >
              Validate
            </button>
          </div>
        </div>
        {isInvalid && linkedinError && (
          <p className="linkedin-section__error" role="alert">
            {linkedinError}
          </p>
        )}

        <p className="linkedin-section__helper"><span className="linkedin-section__helper-iconBall"></span> Paste the search URL directly from LinkedIn</p>
       </div>

        
      </div>
    </div>
  );
}
