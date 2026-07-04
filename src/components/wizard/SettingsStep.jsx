import { useEffect, useRef } from 'react';
import { useCampaignAudienceStore } from '../../stores/useCampaignAudienceStore';
import { SENDING_DAYS, ZAPIER_EVENTS } from '../../constants/settings';
import { LightTrashIcon } from '../../icons';

export default function SettingsStep({ onPrevious, onNext }) {
  const scrollRef = useRef(null);
  const campaignName = useCampaignAudienceStore((state) => state.campaignName);
  const sendingWindow = useCampaignAudienceStore((state) => state.sendingWindow);
  const activeDays = useCampaignAudienceStore((state) => state.activeDays);
  const timeRange = useCampaignAudienceStore((state) => state.timeRange);
  const timezone = useCampaignAudienceStore((state) => state.timezone);
  const aiAutoMessage = useCampaignAudienceStore((state) => state.aiAutoMessage);
  const aiAutoHandle = useCampaignAudienceStore((state) => state.aiAutoHandle);
  const aiFollowups = useCampaignAudienceStore((state) => state.aiFollowups);
  const zapierEnabled = useCampaignAudienceStore((state) => state.zapierEnabled);
  const zapierEvents = useCampaignAudienceStore((state) => state.zapierEvents);

  const setCampaignName = useCampaignAudienceStore((state) => state.setCampaignName);
  const setSendingWindow = useCampaignAudienceStore((state) => state.setSendingWindow);
  const toggleDay = useCampaignAudienceStore((state) => state.toggleDay);
  const setAiAutoMessage = useCampaignAudienceStore((state) => state.setAiAutoMessage);
  const setAiAutoHandle = useCampaignAudienceStore((state) => state.setAiAutoHandle);
  const setAiFollowups = useCampaignAudienceStore((state) => state.setAiFollowups);
  const setZapierEnabled = useCampaignAudienceStore((state) => state.setZapierEnabled);
  const toggleZapierEvent = useCampaignAudienceStore((state) => state.toggleZapierEvent);

  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;
    scrollEl.scrollTop = 0;
  }, []);

  return (
    <div className="settings-step">
      <div className="settings-step__scroll" ref={scrollRef}>
        <div className="settings-step__card">
          <label className="settings-step__field">
            <span className="settings-step__label">Campaign name</span>
            <input
              type="text"
              className="settings-step__input"
              value={campaignName}
              onChange={(event) => setCampaignName(event.target.value)}
            />
          </label>

          <div className="settings-step__grid">
            <div className="settings-step__panel">
              <h3 className="settings-step__panel-title">Sending Window</h3>
              <p className="settings-step__panel-desc">Define when the campaign runs</p>

              <select
                className="settings-step__select"
                value={sendingWindow}
                onChange={(event) => setSendingWindow(event.target.value)}
              >
                <option value="USA Outreach Time">USA Outreach Time</option>
                <option value="EU Outreach Time">EU Outreach Time</option>
              </select>

              <div className="settings-step__days">
                {SENDING_DAYS.map((day) => (
                  <button
                    key={day}
                    type="button"
                    className={`settings-step__day${activeDays.includes(day) ? ' settings-step__day--active' : ''}`}
                    onClick={() => toggleDay(day)}
                  >
                    {day}
                  </button>
                ))}
                <button type="button" className="settings-step__day-delete" aria-label="Delete window">
                  <LightTrashIcon />
                </button>
              </div>

              <div className="settings-step__time-row">
                <input type="text" className="settings-step__input" value={timeRange} readOnly />
                <input type="text" className="settings-step__input" value={timezone} readOnly />
              </div>

              <button type="button" className="settings-step__link-btn">
                + Add New Window
              </button>
            </div>

            <div className="settings-step__panel settings-step__panel--ai">
              <div className="settings-step__ai-header">
                <span className="settings-step__ai-title" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><img src="/ai-pic.svg" alt="AI Assist" /> AI Assist Optional</span>
                <button type="button" className="settings-step__train-btn">
                  Train AI
                </button>
              </div>

              <div className="settings-step__toggle-row">
                <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center',
                    marginTop: '4px'
                   }}><img src="/message-01.svg" alt="AI Assist" /> </div>
                  <div>
                    <strong>Auto message after reply detected</strong>
                    <p>AI auto-replies to leads who message you back</p>
                  </div>
                </div>
                <button
                  type="button"
                  className={`settings-step__toggle${aiAutoMessage ? ' settings-step__toggle--on' : ''}`}
                  onClick={() => setAiAutoMessage(!aiAutoMessage)}
                  aria-pressed={aiAutoMessage}
                >
                  <span />
                </button>
              </div>

              <div className="settings-step__toggle-row">
               <div style={{display: 'flex', alignItems: 'start', gap: '10px'}}>
                <div style={{display: 'flex', alignItems: 'center',
                  marginTop: '4px'
                 }}><img src="/link-forward.svg" alt="AI Assist" /> </div>
                <div>
                  <strong>
                    Auto handle leads after{' '}
                    <input
                      type="text"
                      className="settings-step__inline-num"
                      value={aiFollowups}
                      min={1}
                      onChange={(event) => setAiFollowups(Number(event.target.value))}
                    />{' '}
                    Follow-ups
                  </strong>
                  <p>AI takes over after two follow-ups.</p>
                </div>
               </div>
                <button
                  type="button"
                  className={`settings-step__toggle${aiAutoHandle ? ' settings-step__toggle--on' : ''}`}
                  onClick={() => setAiAutoHandle(!aiAutoHandle)}
                  aria-pressed={aiAutoHandle}
                >
                  <span />
                </button>
              </div>
            </div>
          </div>
<div className='settings-step__zapier2-container'>

</div>
        
        </div>
          <div className="settings-step__zapier">
            <label className="settings-step__zapier-main">
              <input
                type="checkbox"
                checked={zapierEnabled}
                onChange={(event) => setZapierEnabled(event.target.checked)}
              />
              <span>Select events to trigger zapier</span>
              <span className="settings-step__info">ⓘ</span>
            </label>

            <div className="settings-step__zapier-events">
              {ZAPIER_EVENTS.map((event) => (
                <label key={event.key} className="settings-step__zapier-event">
                  <input
                    type="checkbox"
                    checked={zapierEvents[event.key]}
                    disabled={!zapierEnabled}
                    onChange={() => toggleZapierEvent(event.key)}
                  />
                  <span>{event.label}</span>
                </label>
              ))}
            </div>

           <div className='settings-step__zapier-works-container'>
           <p className="settings-step__zapier-works">
              Works With  <div style={{display: 'flex', alignItems: 'center', gap: '10px',border: '1px solid var(--color-border-light)',borderRadius: '5px' , padding: '2px 25px'}}>
                <img src="/image 413.svg" alt="Zapier"  style={{borderRight: '1px solid var(--color-border-light)',paddingRight: '10px'}}/>
                <img src="/image 414.svg" alt="n8n" style={{borderRight: '1px solid var(--color-border-light)',paddingRight: '10px'}} />
                <img src="/image 412.png" alt="webhooks"/>
              </div>
            </p>
           
           </div>
           
          </div>
          <p className="settings-step__zapier-note">
              If a lead answers your invite, message, or InMail, we stop sending further steps automatically.{' '}
              <span className="settings-step__link">Learn more</span>
            </p>
      </div>

    

      <div className="settings-step__footer">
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
