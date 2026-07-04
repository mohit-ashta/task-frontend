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
import { ChevronRightIcon } from '../icons';
import './AdvancedCampaignWizard.css';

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
      <div className="campaign-wizard__stepper">
        {WIZARD_STEPS.map((step, index) => {
          const isActive = index === activeStepIndex;
          const isCompleted = index < activeStepIndex;
          const { Icon } = step;

          return (
            <div key={step.id} className="campaign-wizard__step-group">
              {index > 0 && <ChevronRightIcon />}
              <div
                className={`campaign-wizard__step${isActive ? ' campaign-wizard__step--active' : ''}${isCompleted ? ' campaign-wizard__step--completed' : ''}`}
              >
                <div className={`campaign-wizard__step-icon${isActive ? ' campaign-wizard__step-icon--active' : ''}${isCompleted ? ' campaign-wizard__step-icon--completed' : ''}`}>
                  <Icon active={isActive}/>
                </div>
                <span>{step.label}</span>
              </div>
            </div>
          );
        })}
      </div>

      {renderStepContent()}
      <LookalikesModal />
    </div>
  );
}
