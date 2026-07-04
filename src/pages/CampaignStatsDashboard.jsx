import { useEffect, useRef, useState } from 'react';
import {
  ACTION_STATS,
  CAMPAIGN_ACTIVITIES,
  REPLY_ANALYSIS,
  REPLY_PERFORMANCE,
  STATS_METRICS,
  TEAM_MEMBERS,
} from '../constants/stats';
import {
  ActivityBranchConnector,
  CampaignActivityIcon,
  ChevronDownIcon,
  CrmFlowerIcon,
  EditIcon,
  ExternalLinkIcon,
  InfoSmallIcon,
  LightningIcon,
  MegaphoneIcon,
  PauseIcon,
  SearchMediumIcon,
} from '../icons';
import './CampaignStatsDashboard.css';

function ChannelToggle({ value, onChange }) {
  return (
    <div className="stats-dashboard__channel-toggle">
      <button
        type="button"
        className={value === 'linkedin' ? 'active' : ''}
        onClick={() => onChange('linkedin')}
      >
        LinkedIn
      </button>
      <button
        type="button"
        className={value === 'email' ? 'active' : ''}
        onClick={() => onChange('email')}
      >
        Email
      </button>
    </div>
  );
}

const GAUGE_SEGMENTS = 22;
const GAUGE_CX = 110;
const GAUGE_CY = 102;
const GAUGE_INNER_R = 55;
const GAUGE_OUTER_R = 71;
const GAUGE_DASHED_R = GAUGE_INNER_R - 9;
const GAUGE_STROKE_WIDTH = 4.5;
const GAUGE_GAP_DEG = 6.5;
const GAUGE_SEGMENT_DEG = (180 - GAUGE_GAP_DEG * (GAUGE_SEGMENTS - 1)) / GAUGE_SEGMENTS;

function mixColor(start, end, ratio) {
  const parse = (hex) => [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];

  const [r1, g1, b1] = parse(start);
  const [r2, g2, b2] = parse(end);
  const t = Math.min(1, Math.max(0, ratio));
  const channel = (from, to) => Math.round(from + (to - from) * t);

  return `rgb(${channel(r1, r2)}, ${channel(g1, g2)}, ${channel(b1, b2)})`;
}

function ReplyGauge({ percent = REPLY_ANALYSIS.percent, label = REPLY_ANALYSIS.label }) {
  const filledCount = Math.round((percent / 100) * GAUGE_SEGMENTS);

  const segments = Array.from({ length: GAUGE_SEGMENTS }, (_, index) => {
    const angleDeg = 180 - index * (GAUGE_SEGMENT_DEG + GAUGE_GAP_DEG) - GAUGE_SEGMENT_DEG / 2;
    const angleRad = (angleDeg * Math.PI) / 180;
    const x1 = GAUGE_CX + GAUGE_INNER_R * Math.cos(angleRad);
    const y1 = GAUGE_CY - GAUGE_INNER_R * Math.sin(angleRad);
    const x2 = GAUGE_CX + GAUGE_OUTER_R * Math.cos(angleRad);
    const y2 = GAUGE_CY - GAUGE_OUTER_R * Math.sin(angleRad);
    const isFilled = index < filledCount;
    const color = isFilled
      ? mixColor('#3666EE', '#8BA6FF', filledCount <= 1 ? 0 : index / (filledCount - 1))
      : '#EBE9F1';

    return { x1, y1, x2, y2, color, key: `segment-${index}` };
  });

  const dashedStartX = GAUGE_CX - GAUGE_DASHED_R;
  const dashedEndX = GAUGE_CX + GAUGE_DASHED_R;

  return (
    <div className="stats-dashboard__gauge-wrap">
      <svg className="stats-dashboard__gauge-svg" viewBox="0 0 220 118" aria-hidden="true">
        <path
          d={`M ${dashedStartX} ${GAUGE_CY} A ${GAUGE_DASHED_R} ${GAUGE_DASHED_R} 0 0 1 ${dashedEndX} ${GAUGE_CY}`}
          fill="none"
          stroke="#D8D6DE"
          strokeWidth="1"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
        {segments.map((segment) => (
          <line
            key={segment.key}
            x1={segment.x1}
            y1={segment.y1}
            x2={segment.x2}
            y2={segment.y2}
            stroke={segment.color}
            strokeWidth={GAUGE_STROKE_WIDTH}
            strokeLinecap="round"
          />
        ))}
      </svg>
      <div className="stats-dashboard__gauge-label">
        <strong>{percent}%</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

const METRICS = STATS_METRICS;
const ACTIVITIES = CAMPAIGN_ACTIVITIES;
const TEAM_MEMBERS_LIST = TEAM_MEMBERS;

function ActivityActor({ prefix, name, suffix, link }) {
  return (
    <p className="stats-dashboard__activity-actor">
      {prefix}{' '}
      {link ? (
        <button type="button" className="stats-dashboard__activity-name">
          {name}
        </button>
      ) : (
        name
      )}
      {suffix ? ` ${suffix}` : ''}
    </p>
  );
}

function ActivityTimelineItem({ item }) {
  const isBranch = item.variant === 'branch';

  return (
    <li
      className={`stats-dashboard__activity-item${isBranch ? ' stats-dashboard__activity-item--branch' : ''}`}
    >
      <div className="stats-dashboard__activity-marker" aria-hidden={isBranch ? undefined : true}>
        {isBranch ? (
          <ActivityBranchConnector />
        ) : (
          <span className="stats-dashboard__activity-icon" style={{ background: item.color }}>
            <CampaignActivityIcon type={item.icon} />
          </span>
        )}
      </div>
      <div className="stats-dashboard__activity-body">
        <time>{item.time}</time>
        <p className="stats-dashboard__activity-title">{item.title}</p>
        <ActivityActor
          prefix={item.actorPrefix}
          name={item.actorName}
          suffix={item.actorSuffix}
          link={item.actorLink}
        />
      </div>
    </li>
  );
}

export default function CampaignStatsDashboard({ campaignName = 'Tech Founder', onBack, embedded = false }) {
  const [channel, setChannel] = useState('linkedin');
  const scrollRef = useRef(null);

  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;
    scrollEl.scrollTop = 0;
  }, [campaignName, embedded]);

  return (
    <div className={`stats-dashboard${embedded ? ' stats-dashboard--embedded' : ''}`}>
      <div className="stats-dashboard__scroll" ref={scrollRef}>
        <div className="stats-dashboard__toolbar">
          <button type="button" className="stats-dashboard__filter">
            All
            <ChevronDownIcon />
          </button>
          <div className="stats-dashboard__search">
            <SearchMediumIcon />
            <input type="text" placeholder="Search" aria-label="Search campaigns" />
          </div>
        </div>

        <div className="stats-dashboard__hero stats-dashboard__card">
          <div className="stats-dashboard__hero-top">
            <div className="stats-dashboard__hero-title-wrap">
              <div className="stats-dashboard__title-row">
                <MegaphoneIcon />
                <h1 className="stats-dashboard__title">{campaignName}</h1>
              </div>
              <div className="stats-dashboard__tags">
                <span>LinkedIn</span>
                <span>Email</span>
              </div>
            </div>
            <div className="stats-dashboard__hero-actions">
              <span className="stats-dashboard__running">
                <LightningIcon />
                Running
              </span>
              <button type="button" className="stats-dashboard__icon-btn" aria-label="Pause campaign">
                <PauseIcon />
              </button>
              <button type="button" className="stats-dashboard__icon-btn" aria-label="Edit campaign">
                <EditIcon />
              </button>
            </div>
          </div>

          <div className="stats-dashboard__progress-panel">
            <div className="stats-dashboard__progress">
              <div className="stats-dashboard__progress-bar" style={{ width: '37%' }} />
            </div>
            <div className="stats-dashboard__progress-footer">
              <div className="stats-dashboard__progress-meta">
                <span className="stats-dashboard__created">
                  <strong>Created:</strong> 8 Jan, 2026
                </span>
                <span className="stats-dashboard__meta-divider" aria-hidden="true" />
                <span className="stats-dashboard__crm">
                  <div>
                    <img src="/flower.svg" alt="CRM" />
                  </div>
                  CRM Connected
                </span>
              </div>
              <span className="stats-dashboard__progress-text">74 / 200 prospects processed</span>
            </div>
          </div>
        </div>

        <div className="stats-dashboard__layout">
          <div className="stats-dashboard__main">
            <div className="stats-dashboard__card stats-dashboard__card--overview">
              <div className="stats-dashboard__card-header">
                <h3>Campaign Overview</h3>
                <ChannelToggle value={channel} onChange={setChannel} />
              </div>
              <div className="stats-dashboard__chart">
                {METRICS.map((metric) => (
                  <div key={metric.label} className="stats-dashboard__bar-col">
                <div style={{paddingLeft: '20px'}}>
                <div className="stats-dashboard__bar-label">
                      <small>{metric.label}</small>
                      {metric.showInfo && <InfoSmallIcon />}
                    </div>
                    <div className="stats-dashboard__bar-value-row">
                      <strong className="stats-dashboard__bar-value">{metric.value}</strong>
                      {metric.sub && (
                        <span
                          className={`stats-dashboard__bar-badge stats-dashboard__bar-badge--${metric.subTone ?? 'success'}`}
                        >
                          {metric.sub}
                        </span>
                      )}
                    </div>
                </div>
                    <div className="stats-dashboard__bar-wrap">
                      <div
                        className="stats-dashboard__bar"
                        style={{ height: `${metric.height}%`, background: metric.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="stats-dashboard__pair-row">
              <div className="stats-dashboard__card stats-dashboard__card--actions">
                <div className="stats-dashboard__actions-header">
                  <div>
                    <h3 className="stats-dashboard__actions-title">Campaign Actions</h3>
                    <p className="stats-dashboard__actions-subtitle">
                      Execution stats &amp; engagement signals
                    </p>
                  </div>
                  <ChannelToggle value={channel} onChange={setChannel} />
                </div>

                <div className="stats-dashboard__actions-grid">
                  {ACTION_STATS.map((item) => (
                    <div key={item.label} className="stats-dashboard__action-item">
                      <span className="stats-dashboard__action-label">{item.label}:</span>
                      <span className="stats-dashboard__action-value">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="stats-dashboard__team">
                  <span className="stats-dashboard__team-label">Team:</span>
                  <div className="stats-dashboard__avatars">
                    {TEAM_MEMBERS_LIST.map((member, index) => (
                      <img
                        key={member.src}
                        src={member.src}
                        alt={member.alt}
                        className="stats-dashboard__avatar"
                        style={{ zIndex: TEAM_MEMBERS_LIST.length - index }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="stats-dashboard__card stats-dashboard__card--performance">
                <h3 className="stats-dashboard__performance-title">Reply Performance</h3>
                <p className="stats-dashboard__performance-subtitle">Top reply channel</p>
                <div className="stats-dashboard__perf-list">
                  {REPLY_PERFORMANCE.map((item) => (
                    <div key={item.label} className="stats-dashboard__perf-row">
                      <div className="stats-dashboard__perf-top">
                        <span className="stats-dashboard__perf-label">{item.label}</span>
                        <span className="stats-dashboard__perf-pct" style={{ color: item.color }}>
                          {item.pct}%
                        </span>
                      </div>
                      <div className="stats-dashboard__perf-bar" style={{ background: item.track }}>
                        <div style={{ width: `${item.pct}%`, background: item.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="stats-dashboard__side">
            <div className="stats-dashboard__card stats-dashboard__card--reply-analysis">
              <h3>Reply Analysis</h3>
              <ReplyGauge />
              <div className="stats-dashboard__legend">
                <div className="stats-dashboard__legend-header">
                  <span>Status</span>
                  <span>Results</span>
                </div>
                <ul className="stats-dashboard__legend-list">
                  {REPLY_ANALYSIS.status.map((item) => (
                    <li key={item.label}>
                      <span className="stats-dashboard__legend-status">
                        <span
                          className="stats-dashboard__legend-dot"
                          style={{ background: item.color }}
                          aria-hidden="true"
                        />
                        {item.label}
                      </span>
                      <span className="stats-dashboard__legend-value">{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          <div className="stats-dashboard__card stats-dashboard__card--activity">
            <h3 className="stats-dashboard__activity-heading">Recent Campaign Activity</h3>
            <div className="stats-dashboard__timeline">
              <ul className="stats-dashboard__activity">
                {ACTIVITIES.map((item) => (
                  <ActivityTimelineItem key={`${item.time}-${item.title}`} item={item} />
                ))}
              </ul>
              <div className="stats-dashboard__activity-footer">
                <ActivityBranchConnector variant="footer" />
                <button type="button" className="stats-dashboard__activity-link">
                  <ExternalLinkIcon />
                  Open Activity Log
                </button>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>

      {onBack && (
        <div className="stats-dashboard__back">
          <button type="button" className="sender-step__previous" onClick={onBack}>
            ← Back to Campaigns
          </button>
        </div>
      )}
    </div>
  );
}
