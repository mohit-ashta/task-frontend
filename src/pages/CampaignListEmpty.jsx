import './CampaignListEmpty.css';
import { ChevronDownLargeIcon, SearchIcon } from '../icons';

export default function CampaignListEmpty({ onNewCampaign }) {
  return (
    <div className="campaign-empty">
      <h1 className="visually-hidden">Campaigns</h1>

      <div className="campaign-empty__toolbar">
        <button
          type="button"
          className="campaign-empty__filter-select"
          aria-label="Filter campaigns, currently showing All"
        >
          <span>All</span>
          <ChevronDownLargeIcon />
        </button>
        <label className="campaign-empty__search" htmlFor="campaign-empty-search">
          <SearchIcon />
          <input
            id="campaign-empty-search"
            type="search"
            className="campaign-empty__search-input"
            placeholder="Search"
            autoComplete="off"
          />
        </label>
      </div>

      <div className="campaign-empty__body">
        <img
          className="campaign-empty__illustration"
          src="/empty-campaigns.svg"
          alt=""
          width="354"
          height="280"
          decoding="async"
          fetchPriority="low"
        />
        <button type="button" className="campaign-empty__cta" onClick={onNewCampaign}>
          New Campaign
        </button>
      </div>
    </div>
  );
}
