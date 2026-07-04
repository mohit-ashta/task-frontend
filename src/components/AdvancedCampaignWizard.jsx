import { useCallback, useEffect, useState } from 'react';
import { useCampaignAudienceStore } from '../stores/useCampaignAudienceStore';
import LookalikesModal from './LookalikesModal';
import CsvSelectedSummary from './wizard/CsvSelectedSummary';
import CsvUploadSection from './wizard/CsvUploadSection';
import ImportMethodSection from './wizard/ImportMethodSection';
import LinkedInSearchSection from './wizard/LinkedInSearchSection';
import LookalikeSelectedSummary from './wizard/LookalikeSelectedSummary';
import MapPropertiesSection from './wizard/MapPropertiesSection';
import SenderProfilesStep from './wizard/SenderProfilesStep';
import SettingsStep from './wizard/SettingsStep';
import StatsStep from './wizard/StatsStep';
import WebhookSection from './wizard/WebhookSection';
import { WIZARD_STEPS, WIZARD_STEP_ORDER } from '../constants/wizard';
import { ChevronDownIcon, ChevronRightIcon } from '../icons';
import './AdvancedCampaignWizard.css';

function WizardStepper({ activeStepIndex, onStepSelect }) {
  const [expanded, setExpanded] = useState(false);
  const activeStep = WIZARD_STEPS[activeStepIndex];
  const ActiveIcon = activeStep.Icon;

  useEffect(() => {
    setExpanded(false);
  }, [activeStepIndex]);

  const renderStep = (step, index, variant) => {
    const isActive = index === activeStepIndex;
    const isCompleted = index < activeStepIndex;
    const isClickable = isCompleted;
    const { Icon } = step;

    const stepContent = (
      <>
        <div
          className={`campaign-wizard__step-icon${isActive ? ' campaign-wizard__step-icon--active' : ''}${isCompleted ? ' campaign-wizard__step-icon--completed' : ''}`}
        >
          <Icon active={isActive} completed={isCompleted} />
        </div>
        <span>{step.label}</span>
      </>
    );

    if (variant === 'accordion') {
      return (
        <button
          key={step.id}
          type="button"
          className={`campaign-wizard__step campaign-wizard__step--accordion${isActive ? ' campaign-wizard__step--active' : ''}${isCompleted ? ' campaign-wizard__step--completed' : ''}${!isClickable ? ' campaign-wizard__step--disabled' : ''}`}
          onClick={() => isClickable && onStepSelect(step.id)}
          disabled={!isClickable}
          aria-current={isActive ? 'step' : undefined}
        >
          {stepContent}
        </button>
      );
    }

    return (
      <div
        key={step.id}
        className={`campaign-wizard__step${isActive ? ' campaign-wizard__step--active' : ''}${isCompleted ? ' campaign-wizard__step--completed' : ''}`}
      >
        {stepContent}
      </div>
    );
  };

  return (
    <>
      <div className="campaign-wizard__stepper campaign-wizard__stepper--desktop">
        {WIZARD_STEPS.map((step, index) => (
          <div key={step.id} className="campaign-wizard__step-group">
            {index > 0 && <ChevronRightIcon />}
            {renderStep(step, index, 'desktop')}
          </div>
        ))}
      </div>

      <div className="campaign-wizard__stepper-acc">
        <button
          type="button"
          className={`campaign-wizard__stepper-acc-toggle${expanded ? ' campaign-wizard__stepper-acc-toggle--open' : ''}`}
          onClick={() => setExpanded((open) => !open)}
          aria-expanded={expanded}
          aria-controls="wizard-stepper-panel"
        >
          <div className="campaign-wizard__stepper-acc-summary">
            <div className="campaign-wizard__step-icon campaign-wizard__step-icon--active">
              <ActiveIcon active />
            </div>
            <div className="campaign-wizard__stepper-acc-copy">
              <span className="campaign-wizard__stepper-acc-label">{activeStep.label}</span>
              <span className="campaign-wizard__stepper-acc-meta">
                Step {activeStepIndex + 1} of {WIZARD_STEPS.length}
              </span>
            </div>
          </div>
          <ChevronDownIcon />
        </button>

        {expanded && (
          <div id="wizard-stepper-panel" className="campaign-wizard__stepper-acc-panel" role="list">
            {WIZARD_STEPS.map((step, index) => (
              <div key={step.id} className="campaign-wizard__stepper-acc-item" role="listitem">
                {renderStep(step, index, 'accordion')}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default function AdvancedCampaignWizard({ onLaunch, onStepChange }) {
  const [csvError, setCsvError] = useState('');

  const importMethod = useCampaignAudienceStore((state) => state.importMethod);
  const linkedinValidation = useCampaignAudienceStore((state) => state.linkedinValidation);
  const csvUploaded = useCampaignAudienceStore((state) => state.csvUploaded);
  const lookalikeComplete = useCampaignAudienceStore((state) => state.lookalikeComplete);
  const webhookValidation = useCampaignAudienceStore((state) => state.webhookValidation);
  const currentWizardStep = useCampaignAudienceStore((state) => state.currentWizardStep);
  const processCsvFile = useCampaignAudienceStore((state) => state.processCsvFile);
  const clearCsvData = useCampaignAudienceStore((state) => state.clearCsvData);
  const setWizardStep = useCampaignAudienceStore((state) => state.setWizardStep);
  const launchCampaign = useCampaignAudienceStore((state) => state.launchCampaign);

  useEffect(() => {
    setCsvError('');
  }, [importMethod]);

  useEffect(() => {
    onStepChange?.(currentWizardStep);
  }, [currentWizardStep, onStepChange]);

  const handleCsvFile = useCallback(
    async (file) => {
      if (!file) return;

      try {
        setCsvError('');
        await processCsvFile(file);
      } catch (error) {
        setCsvError(error instanceof Error ? error.message : 'Failed to upload CSV file');
      }
    },
    [processCsvFile],
  );

  const canProceedAudience =
    (importMethod === 'linkedin' && linkedinValidation === 'valid') ||
    (importMethod === 'csv' && csvUploaded) ||
    (importMethod === 'lookalike' && lookalikeComplete) ||
    (importMethod === 'webhook' && webhookValidation === 'valid');

  const activeStepIndex = WIZARD_STEP_ORDER.indexOf(currentWizardStep);

  const goToStep = (step) => setWizardStep(step);

  const handleLaunch = () => {
    launchCampaign();
    onLaunch?.();
  };

  const renderStepContent = () => {
    switch (currentWizardStep) {
      case 'sender':
        return (
          <SenderProfilesStep
            onPrevious={() => goToStep('audience')}
            onNext={() => goToStep('settings')}
          />
        );
      case 'settings':
        return (
          <SettingsStep
            onPrevious={() => goToStep('sender')}
            onNext={() => goToStep('stats')}
          />
        );
      case 'stats':
        return (
          <StatsStep
            onPrevious={() => goToStep('settings')}
            onNext={handleLaunch}
          />
        );
      default:
        return (
          <>
            <div className="campaign-wizard__workflow">
              <ImportMethodSection />
              <LinkedInSearchSection />
              <CsvUploadSection onFileSelect={handleCsvFile} />
              <CsvSelectedSummary />
              <MapPropertiesSection onClearCsv={clearCsvData} />
              <LookalikeSelectedSummary />
              <WebhookSection />

              {csvError && importMethod === 'csv' && !csvUploaded && (
                <p className="campaign-wizard__error" role="alert">
                  {csvError}
                </p>
              )}
            </div>

            <div className="campaign-wizard__footer">
              <button
                type="button"
                className="campaign-wizard__next-btn"
                disabled={!canProceedAudience}
                onClick={() => goToStep('sender')}
              >
                Next
              </button>
            </div>
          </>
        );
    }
  };

  return (
    <div className="campaign-wizard">
      <WizardStepper activeStepIndex={activeStepIndex} onStepSelect={goToStep} />

      {renderStepContent()}
      <LookalikesModal />
    </div>
  );
}
