import { DEFAULT_USER } from '../constants';
import { ArrowForward, HomeIcon } from '../icons';

import './Navbar.css';

export default function Navbar({ breadcrumbs = ['Campaign'] }) {
  return (
    <header className="navbar">
      <nav className="navbar__breadcrumbs" aria-label="Breadcrumb">
        <HomeIcon aria-hidden="true" />
        <ArrowForward aria-hidden="true" />
        <ol className="navbar__breadcrumb-list">
          {breadcrumbs.map((crumb, index) => (
            <li key={`${crumb}-${index}`} className="navbar__breadcrumb-item">
              {index > 0 && (
                <span className="navbar__breadcrumb-sep" aria-hidden="true">
                 <ArrowForward aria-hidden="true" />
                </span>
              )}
              <span
                className={
                  index === breadcrumbs.length - 1
                    ? 'navbar__breadcrumb-current'
                    : 'navbar__breadcrumb-link'
                }
                aria-current={index === breadcrumbs.length - 1 ? 'page' : undefined}
              >
                {crumb}
              </span>
            </li>
          ))}
        </ol>
      </nav>

      <div className="navbar__user" aria-label="Signed in user">
      
        <div className="navbar__user-info">
          <span className="navbar__user-name">{DEFAULT_USER.name}</span>
          <span className="navbar__user-role">{DEFAULT_USER.role}</span>
        </div>
        <div className="navbar__avatar" role="img" aria-label={`${DEFAULT_USER.name} profile photo`}>
          <span className="navbar__avatar-status" aria-hidden="true" />
        </div>
      </div>
    </header>
  );
}
