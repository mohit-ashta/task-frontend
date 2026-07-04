import { useCampaignAudienceStore } from '../../stores/useCampaignAudienceStore';
import {
  CsvColumnIcon,
  FieldListIcon,
  FieldListIconGray,
  SearchSmallIcon,
  TrashIcon,
  UserCircleIcon,
} from '../../icons';

export default function MapPropertiesSection({ onClearCsv }) {
  const importMethod = useCampaignAudienceStore((state) => state.importMethod);
  const csvUploaded = useCampaignAudienceStore((state) => state.csvUploaded);
  const csvMappings = useCampaignAudienceStore((state) => state.csvMappings);
  const csvUnmapped = useCampaignAudienceStore((state) => state.csvUnmapped);
  const unmappedSearch = useCampaignAudienceStore((state) => state.unmappedSearch);
  const setUnmappedSearch = useCampaignAudienceStore((state) => state.setUnmappedSearch);
  const clearAllMatched = useCampaignAudienceStore((state) => state.clearAllMatched);

  if (importMethod !== 'csv' || !csvUploaded) return null;

  const filteredUnmapped = csvUnmapped.filter((column) =>
    column.name.toLowerCase().includes(unmappedSearch.toLowerCase()),
  );

  return (
    <div className="wizard-panel">
      <div className="wizard-panel__timeline">
        <span className="wizard-panel__dot wizard-panel__dot--complete" />
      </div>

      <div className="wizard-panel__content">
        <div className="wizard-panel__header wizard-panel__header--map">
          <div className="wizard-panel__header-left">
            <span className="wizard-panel__check wizard-panel__check--green" aria-hidden="true">✓</span>
            <h3 className="wizard-panel__title">Upload CSV File</h3>
            <span className="wizard-panel__step-badge">Step 1 of 2</span>
          </div>
        </div>

        <div className="map-properties">
          <div className="map-properties__header">
            <div>
              <h4 className="map-properties__title">Map Properties</h4>
              <p className="map-properties__subtitle">
                <span className="map-properties__subtitle-check">✓</span>
                Make sure file includes contact name and phone number
              </p>
            </div>
            <button
              type="button"
              className="map-properties__delete"
              onClick={onClearCsv}
              aria-label="Remove uploaded file"
            >
              <TrashIcon />
            </button>
          </div>

          <div className="map-properties__body">
            <div className="map-properties__mapping">
              <div className="map-properties__columns-header">
                <span>Contact Field</span>
                <span>CSV Column</span>
              </div>

              <div className="map-properties__rows">
                {csvMappings.map((mapping) => (
                  <div key={mapping.fieldId} className="map-properties__row">
                    <div className="map-properties__field-pill">
                      <FieldListIcon />
                      <span>{mapping.fieldLabel}</span>
                    </div>
                    <div
                      className={`map-properties__csv-pill${mapping.csvColumn ? '' : ' map-properties__csv-pill--empty'}`}
                    >
                      {!mapping.csvColumn ? (
                        <>
                          <UserCircleIcon />
                          <span className="map-properties__csv-name">Full name</span>
                          <span className="map-properties__csv-count">(22)</span>
                        </>
                      ) : (
                        <span className="map-properties__csv-placeholder">Not mapped</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="map-properties__unmapped">
              <h5 className="map-properties__unmapped-title">Unmapped Works</h5>

             <div className="map-properties__unmapped-content">
             <div className="map-properties__search">
                <SearchSmallIcon />
                <input
                  type="text"
                  placeholder="Search"
                  value={unmappedSearch}
                  onChange={(event) => setUnmappedSearch(event.target.value)}
                />
              </div>

              <ul className="map-properties__unmapped-list">
                {filteredUnmapped.map((column) => (
                  <li key={column.name} className="map-properties__unmapped-item">
                    <FieldListIconGray />
                    <span className="map-properties__unmapped-name">{column.name}</span>
                    <span className="map-properties__unmapped-count">({column.count})</span>
                  </li>
                ))}
              </ul>

              <button type="button" className="map-properties__clear" onClick={clearAllMatched}>
                Clear All Matched
              </button>
             </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
