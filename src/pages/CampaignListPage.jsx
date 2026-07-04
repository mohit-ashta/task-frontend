import { useEffect, useRef, useState } from 'react';
import { useCampaignAudienceStore } from '../stores/useCampaignAudienceStore';
import { DEFAULT_CAMPAIGNS, DEFAULT_SENDER_AVATARS } from '../constants/campaign';
import {
  ChevronDownIcon,
  DuplicateMenuIcon,
  EditSequenceMenuIcon,
  ExportListIcon,
  MoreVerticalIcon,
  RunningStatusIcon,
  ViewAnalyticsMenuIcon,
} from '../icons';
import './CampaignListPage.css';

const CAMPAIGN_MENU_ACTIONS = [
  { id: 'analytics', label: 'View Analytics', Icon: ViewAnalyticsMenuIcon },
  { id: 'sequence', label: 'Edit Sequence', Icon: EditSequenceMenuIcon },
  { id: 'duplicate', label: 'Duplicate', Icon: DuplicateMenuIcon },
];

function CampaignActionsMenu({ campaign, isOpen, onToggle, onClose, onViewAnalytics }) {
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const [menuStyle, setMenuStyle] = useState(null);

  useEffect(() => {
    if (!isOpen || !buttonRef.current) {
      setMenuStyle(null);
      return undefined;
    }

    const updatePosition = () => {
      const rect = buttonRef.current.getBoundingClientRect();
      setMenuStyle({
        top: rect.bottom + 6,
        left: rect.right - 196,
      });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleAction = (actionId) => {
    if (actionId === 'analytics') {
      onViewAnalytics?.(campaign);
    }
    onClose();
  };

  return (
    <div className="campaign-list__actions-cell" ref={menuRef}>
      <button
        ref={buttonRef}
        type="button"
        className={`campaign-list__menu-btn${isOpen ? ' campaign-list__menu-btn--open' : ''}`}
        onClick={onToggle}
        aria-label="Open actions menu"
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        <MoreVerticalIcon />
      </button>
      {isOpen && menuStyle && (
        <div
          className="campaign-list__menu campaign-list__menu--floating"
          role="menu"
          style={{ top: menuStyle.top, left: menuStyle.left }}
        >
          {CAMPAIGN_MENU_ACTIONS.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className="campaign-list__menu-item"
              role="menuitem"
              onClick={() => handleAction(id)}
            >
              <span className="campaign-list__menu-icon" aria-hidden="true">
                <Icon />
              </span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CampaignListPage({ onNewCampaign, onViewAnalytics }) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const launchedCampaigns = useCampaignAudienceStore((state) => state.launchedCampaigns);

  const campaigns = [
    ...launchedCampaigns,
    ...DEFAULT_CAMPAIGNS.filter(
      (campaign) => !launchedCampaigns.some((launched) => launched.name === campaign.name),
    ),
  ];

  return (
    <div className="campaign-list">
      <div className="campaign-list__header">
        <div>
          <h1 className="campaign-list__title">All Campaigns List</h1>
          <p className="campaign-list__subtitle">A quick look at all of your outreach initiatives.</p>
        </div>
        <button type="button" className="campaign-list__new-btn" onClick={onNewCampaign}>
          New Campaign
        </button>
      </div>

      <div className="campaign-list__filters">
        <div className="campaign-list__filters-left">
          <button type="button" className="campaign-list__filter">
            Channel
            <ChevronDownIcon />
          </button>
          <button type="button" className="campaign-list__filter">
            Status
            <ChevronDownIcon />
          </button>
          <button type="button" className="campaign-list__clear">
            Clear All
          </button>
        </div>
        <button type="button" className="campaign-list__export">
          <ExportListIcon />
          Export List
        </button>
      </div>

      <div className="campaign-list__table-wrap" role="region" aria-label="Campaign list table">
        <table className="campaign-list__table">
          <caption className="visually-hidden">
            All campaigns with CRM sync status, invite metrics, reply rates, and daily limits
          </caption>
          <thead>
            <tr>
              <th scope="col" className="campaign-list__th-check" aria-label="Select all">
                <input type="checkbox" className="campaign-list__checkbox" aria-label="Select all campaigns" />
              </th>
              <th scope="col">ALL CAMPAIGNS</th>
              <th scope="col">CRM</th>
              <th scope="col">INVITES SENT</th>
              <th scope="col">REPLY RATE</th>
              <th scope="col">EMAIL SENT</th>
              <th scope="col">SENDER</th>
              <th scope="col">STATUS</th>
              <th scope="col">DAILY LIMIT</th>
              <th scope="col" className="campaign-list__th-actions" aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => (
              <tr key={campaign.id}>
                <td className="campaign-list__td-check">
                  <input
                    type="checkbox"
                    className="campaign-list__checkbox"
                    aria-label={`Select ${campaign.name}`}
                  />
                </td>
                <td>
                  <div className="campaign-list__name-cell">
                    <div className="campaign-list__name-row">
                      <strong className="campaign-list__name">{campaign.name}</strong>
                      <div className="campaign-list__tags">
                        <span>LinkedIn</span>
                        <span>Email</span>
                      </div>
                    </div>
                    <span className="campaign-list__created">Created On: {campaign.createdOn}</span>
                  </div>
                </td>
                <td>
                  {campaign.crm.synced ? (
                    <div className="campaign-list__crm-synced">
                      <img src="/flower.svg" alt="" className="campaign-list__crm-icon" width={20} height={12} />
                      <div className="campaign-list__crm-copy">
                        <strong>Synced</strong>
                        <span>{campaign.crm.time}</span>
                      </div>
                    </div>
                  ) : (
                    <button type="button" className="campaign-list__crm-btn">
                      Sync to CRM
                    </button>
                  )}
                </td>
                <td className="campaign-list__metric">
                  <strong>{campaign.invites.count}</strong>
                  <span>{campaign.invites.percent}</span>
                </td>
                <td className="campaign-list__metric">
                  <strong>{campaign.reply.count}</strong>
                  <span>{campaign.reply.percent}</span>
                </td>
                <td className="campaign-list__metric">
                  <strong>{campaign.email.count}</strong>
                  <span>{campaign.email.percent}</span>
                </td>
                <td>
                  <div className="campaign-list__senders" aria-label="Campaign senders">
                    {(campaign.senders ?? DEFAULT_SENDER_AVATARS).map((src, index) => (
                      <img
                        key={`${campaign.id}-${src}`}
                        src={src}
                        alt={`Sender ${index + 1}`}
                        className="campaign-list__sender-avatar"
                        style={{ zIndex: (campaign.senders ?? DEFAULT_SENDER_AVATARS).length - index }}
                      />
                    ))}
                  </div>
                </td>
                <td>
                  <span className="campaign-list__status">
                    <RunningStatusIcon />
                    {campaign.status}
                  </span>
                </td>
                <td>
                  <span className="campaign-list__limit">{campaign.dailyLimit}</span>
                </td>
                <td>
                  <CampaignActionsMenu
                    campaign={campaign}
                    isOpen={openMenuId === campaign.id}
                    onToggle={() => setOpenMenuId(openMenuId === campaign.id ? null : campaign.id)}
                    onClose={() => setOpenMenuId(null)}
                    onViewAnalytics={onViewAnalytics}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
