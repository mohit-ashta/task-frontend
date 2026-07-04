import { useCampaignAudienceStore } from '../../stores/useCampaignAudienceStore';
import CampaignStatsDashboard from '../../pages/CampaignStatsDashboard';

function getLookalikeDisplayName(lookalikeLists, selectedLookalikeId) {
  const list = lookalikeLists.find((item) => item.id === selectedLookalikeId);
  return list?.name ?? null;
}

export function useDisplayCampaignName() {
  const importMethod = useCampaignAudienceStore((state) => state.importMethod);
  const lookalikeComplete = useCampaignAudienceStore((state) => state.lookalikeComplete);
  const selectedLookalikeId = useCampaignAudienceStore((state) => state.selectedLookalikeId);
  const lookalikeLists = useCampaignAudienceStore((state) => state.lookalikeLists);
  const campaignName = useCampaignAudienceStore((state) => state.campaignName);

  if (importMethod === 'lookalike' && lookalikeComplete && selectedLookalikeId) {
    return getLookalikeDisplayName(lookalikeLists, selectedLookalikeId) ?? campaignName;
  }

  return campaignName;
}

export default function StatsStep({ onPrevious, onNext }) {
  const displayName = useDisplayCampaignName();

  return (
    <div className="stats-step">
      <CampaignStatsDashboard campaignName={displayName} embedded />

      <div className="stats-step__footer">
        <button type="button" className="sender-step__previous" onClick={onPrevious}>
          ← Previous
        </button>
        <button type="button" className="campaign-wizard__next-btn" onClick={onNext}>
          Next
        </button>
      </div>
    </div>
  );
}
