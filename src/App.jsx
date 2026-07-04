import { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import AppLayout from './layout/AppLayout';
import CampaignListEmpty from './pages/CampaignListEmpty';
import WorkflowModeModal from './components/WorkflowModeModal';
import { useDisplayCampaignName } from './components/wizard/StatsStep';
import { useCampaignAudienceStore } from './stores/useCampaignAudienceStore';
import { PAGE_SEO } from './constants/seo';
import { useDocumentMeta } from './hooks/useDocumentMeta';

const AdvancedCampaignWizard = lazy(() => import('./components/AdvancedCampaignWizard'));
const CampaignListPage = lazy(() => import('./pages/CampaignListPage'));
const CampaignStatsDashboard = lazy(() => import('./pages/CampaignStatsDashboard'));

import { WORKFLOW_BREADCRUMBS } from './constants';

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite" aria-label="Loading page">
      <span className="page-loader__spinner" aria-hidden="true" />
    </div>
  );
}

function App() {
  const [view, setView] = useState('empty');
  const [isWorkflowModalOpen, setIsWorkflowModalOpen] = useState(false);
  const [selectedWorkflow, setSelectedWorkflow] = useState('advanced');
  const [statsViewName, setStatsViewName] = useState(null);

  const displayCampaignName = useDisplayCampaignName();
  const importMethod = useCampaignAudienceStore((state) => state.importMethod);
  const lookalikeComplete = useCampaignAudienceStore((state) => state.lookalikeComplete);
  const campaignName = useCampaignAudienceStore((state) => state.campaignName);
  const resetWizard = useCampaignAudienceStore((state) => state.resetWizard);

  const statsCampaignName = statsViewName ?? displayCampaignName;

  const wizardBreadcrumbLabel = useMemo(() => {
    if (importMethod === 'lookalike' && lookalikeComplete) {
      return displayCampaignName;
    }

    if (campaignName && campaignName !== 'Tech Founder') {
      return campaignName;
    }

    return WORKFLOW_BREADCRUMBS.advanced;
  }, [importMethod, lookalikeComplete, displayCampaignName, campaignName]);

  const breadcrumbs = useMemo(() => {
    if (view === 'campaignStats') {
      return ['Campaign', statsCampaignName];
    }

    if (view === 'campaignList') {
      return ['Campaign'];
    }

    if (isWorkflowModalOpen || view !== 'empty') {
      if (view === 'advancedWizard') {
        return ['Campaign', wizardBreadcrumbLabel];
      }

      const workflow = selectedWorkflow;
      return ['Campaign', WORKFLOW_BREADCRUMBS[workflow]];
    }

    return ['Campaign'];
  }, [isWorkflowModalOpen, view, selectedWorkflow, statsCampaignName, wizardBreadcrumbLabel]);

  const handleNewCampaign = useCallback(() => {
    setSelectedWorkflow('advanced');
    setIsWorkflowModalOpen(true);
  }, []);

  const handleWorkflowSelect = useCallback((workflow) => {
    setSelectedWorkflow(workflow);
  }, []);

  const handleWorkflowModalClose = useCallback(() => {
    setIsWorkflowModalOpen(false);
    setSelectedWorkflow('advanced');
  }, []);

  const handleWorkflowModalNext = useCallback((workflow) => {
    setIsWorkflowModalOpen(false);

    if (workflow === 'advanced') {
      resetWizard();
      setView('advancedWizard');
      return;
    }

    setView('empty');
    setSelectedWorkflow('advanced');
  }, [resetWizard]);

  const handleLaunchCampaign = useCallback(() => {
    setView('campaignList');
  }, []);

  const handleViewAnalytics = useCallback((campaign) => {
    setStatsViewName(campaign.name);
    setView('campaignStats');
  }, []);

  const handleBackToList = useCallback(() => {
    setView('campaignList');
  }, []);

  const documentMeta = useMemo(() => {
    if (view === 'campaignList') {
      return PAGE_SEO.campaignList;
    }

    if (view === 'campaignStats') {
      return {
        title: `${statsCampaignName} ${PAGE_SEO.campaignStats.titleSuffix}`,
        description: PAGE_SEO.campaignStats.description,
        path: PAGE_SEO.campaignStats.path,
      };
    }

    if (view === 'advancedWizard') {
      return PAGE_SEO.advancedWizard;
    }

    return PAGE_SEO.empty;
  }, [view, statsCampaignName]);

  useDocumentMeta(documentMeta);

  const renderContent = () => {
    if (view === 'advancedWizard') {
      return (
        <Suspense fallback={<PageLoader />}>
          <AdvancedCampaignWizard onLaunch={handleLaunchCampaign} />
        </Suspense>
      );
    }

    if (view === 'campaignList') {
      return (
        <Suspense fallback={<PageLoader />}>
          <CampaignListPage
            onNewCampaign={handleNewCampaign}
            onViewAnalytics={handleViewAnalytics}
          />
        </Suspense>
      );
    }

    if (view === 'campaignStats') {
      return (
        <Suspense fallback={<PageLoader />}>
          <CampaignStatsDashboard
            campaignName={statsCampaignName}
            onBack={handleBackToList}
          />
        </Suspense>
      );
    }

    return <CampaignListEmpty onNewCampaign={handleNewCampaign} />;
  };

  return (
    <AppLayout
      breadcrumbs={breadcrumbs}
      contentFlush={view === 'advancedWizard' || view === 'campaignStats'}
    >
      {renderContent()}
      <WorkflowModeModal
        isOpen={isWorkflowModalOpen}
        selected={selectedWorkflow}
        onSelect={handleWorkflowSelect}
        onClose={handleWorkflowModalClose}
        onNext={handleWorkflowModalNext}
      />
    </AppLayout>
  );
}

export default App;
