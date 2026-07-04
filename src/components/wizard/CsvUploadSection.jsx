import { useRef } from 'react';
import { useCampaignAudienceStore } from '../../stores/useCampaignAudienceStore';
import { DownloadIcon, UploadTrayIcon } from '../../icons';

export default function CsvUploadSection({ onFileSelect }) {
  const fileInputRef = useRef(null);
  const importMethod = useCampaignAudienceStore((state) => state.importMethod);
  const csvUploaded = useCampaignAudienceStore((state) => state.csvUploaded);
  const csvFileName = useCampaignAudienceStore((state) => state.csvFileName);

  if (importMethod !== 'csv' || csvUploaded) return null;

  const handleFile = (file) => {
    if (file) onFileSelect?.(file);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    handleFile(file);
  };

  return (
    <div className="wizard-panel">
      <div className="wizard-panel__timeline">
        <span className="wizard-panel__dot wizard-panel__dot--active" />
      </div>

      <div className="wizard-panel__content">
        <div className="wizard-panel__header">
          <div className="wizard-panel__header-left">
            <h3 className="wizard-panel__title">Upload CSV File</h3>
            <span className="wizard-panel__step-badge">Step 1 of 2</span>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,text/csv"
          className="campaign-wizard__file-input"
          onChange={(event) => {
            handleFile(event.target.files?.[0]);
            event.target.value = '';
          }}
        />

        <div
          className="csv-upload__dropzone"
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          role="button"
          tabIndex={0}
        >
          <div className="csv-upload__dropzone-icon">
          <UploadTrayIcon />
          </div>
          <p className="csv-upload__primary">
          <span className="csv-upload__browse">    Drag a File or click a browse</span>
          </p>
          <p className="csv-upload__secondary">File with up to 100 rows works best</p>
          {csvFileName && <p className="csv-upload__filename">{csvFileName}</p>}
        </div>

        <button type="button" className="csv-upload__sample">
          <DownloadIcon />
          Download a sample file
        </button>
      </div>
    </div>
  );
}
