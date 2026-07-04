import { useState } from 'react';
import { LinkedFillIcon, LinkedInIcon, LinkedPremiumIcon, SearchMediumIcon } from '../../icons';

function HealthGauge() {
  return (
    <div className="sender-step__health">
      <svg width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="18" stroke="#EBE9F1" strokeWidth="4" fill="none" />
        <circle
          cx="22"
          cy="22"
          r="18"
          stroke="#FF9F43"
          strokeWidth="4"
          fill="none"
          strokeDasharray="75 113"
          strokeLinecap="round"
          transform="rotate(-90 22 22)"
        />
      </svg>
      <span className="sender-step__health-value">72</span>
    </div>
  );
}

const ACCOUNTS = [
  {
    id: 'edgar',
    name: 'Edgar Jones',
    connections: '1,250 connections',
    dailyLimit: 'Invites: 40 / day',
    accountType: 'Premium',
    status: 'Connected',
  },
];

export default function SenderProfilesStep({ onPrevious, onNext }) {
  const [activeTab, setActiveTab] = useState('linkedin');
  const [selectedAccounts, setSelectedAccounts] = useState(['edgar']);

  const toggleAccount = (id) => {
    setSelectedAccounts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="sender-step">
      <div className="sender-step__tabs">
        <button
          type="button"
          className={`sender-step__tab${activeTab === 'linkedin' ? ' sender-step__tab--active' : ''}`}
          onClick={() => setActiveTab('linkedin')}
        >
          LinkedIn Profile
        </button>
        <button
          type="button"
          className={`sender-step__tab${activeTab === 'email' ? ' sender-step__tab--active' : ''}`}
          onClick={() => setActiveTab('email')}
        >
          Email Accounts
        </button>
      </div>

      {activeTab === 'linkedin' ? (
        <div className="sender-step__card">
          <div className="sender-step__card-header">
            <div className="sender-step__card-title-row">
              <LinkedFillIcon />
              <div>
                <h3 className="sender-step__card-title">LinkedIn Profile</h3>
                <p className="sender-step__card-desc">
                  Pick which LinkedIn profiles you want to use for this campaign
                </p>
              </div>
            </div>
            <button type="button" className="sender-step__add-btn">
              + Add Account
            </button>
          </div>

          <div className="sender-step__toolbar">
            <label className="sender-step__show">
              Show
              <select defaultValue="10">
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
            </label>
            <div className="sender-step__search">
              <SearchMediumIcon />
              <input type="text" placeholder="Search" />
            </div>
          </div>

          <div className="sender-step__table-wrap">
            <table className="sender-step__table">
              <thead>
                <tr>
                  <th><input type="checkbox" aria-label="Select" /></th>
                  <th>NAME</th>

                  <th>HEALTH</th>
                  <th>DAILY LIMITS</th>
                  <th>ACCOUNT TYPE</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {ACCOUNTS.map((account) => (
                  <tr key={account.id}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedAccounts.includes(account.id)}
                        onChange={() => toggleAccount(account.id)}
                        aria-label={`Select ${account.name}`}
                      />
                    </td>
                    <td>
                      <div className="sender-step__profile">
                        <span className="sender-step__avatar" />
                        <span>
                          <span className="sender-step__name">{account.name}</span>
                          <span className="sender-step__connections">{account.connections}</span>
                        </span>
                      </div>
                    </td>
                    <td>
                      <HealthGauge />
                    </td>
                    <td>
                      <span className="sender-step__limit-pill">{account.dailyLimit}</span>
                    </td>
                    <td>
                      <span className="sender-step__type">
                        <div style={{ width: '30px', height: '30px' }}> <img
                          src="/preiumLinked.svg"
                          alt=""
                        /></div>

                        {account.accountType}
                      </span>
                    </td>
                    <td>
                      <span className="sender-step__status">{account.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="sender-step__card sender-step__card--empty">
          <p>No email accounts configured yet.</p>
        </div>
      )}

      <div className="sender-step__footer">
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
