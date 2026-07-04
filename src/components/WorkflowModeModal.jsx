import { useEffect } from 'react';
import { WORKFLOW_OPTIONS } from '../constants/workflow';
import { CloseIcon, Eclipse } from '../icons';
import './WorkflowModeModal.css';

export default function WorkflowModeModal({ isOpen, selected, onSelect, onClose, onNext }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="workflow-modal" role="presentation" onClick={onClose}>
      <div
        className="workflow-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="workflow-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
       <div className="workflow-modal__header-container">
     

        <div className="workflow-modal__header">
          <h2 id="workflow-modal-title" className="workflow-modal__title">
            Select Workflow Mode
          </h2>
          <p className="workflow-modal__subtitle">Choose how you want your campaign to behave</p>
        </div>
        <button type="button" className="workflow-modal__close" onClick={onClose} aria-label="Close">
          <CloseIcon />
        </button>
       </div>

        <div className="workflow-modal__body">
          <div className="workflow-modal__options">
            {WORKFLOW_OPTIONS.map((option) => {
            const isSelected = selected === option.id;
            const { Illustration } = option;

            return (
              <button
                key={option.id}
                type="button"
                className={`workflow-modal__option${isSelected ? ' workflow-modal__option--selected' : ''}`}
                onClick={() => onSelect(option.id)}
                aria-pressed={isSelected}
              >
                <span className={`workflow-modal__radio${isSelected ? ' workflow-modal__radio--selected' : ''}`}>
                  {isSelected && <span className="workflow-modal__radio-dot" />}
                </span>

                <span className="workflow-modal__option-content">
                  <span className="workflow-modal__option-top">
                    <span className="workflow-modal__option-title">{option.title}</span>
                    {option.recommended && (
                      <span className="workflow-modal__badge">Recommended</span>
                    )}
                  </span>
                  <span className="workflow-modal__option-desc">{option.description}</span>
                  <span className="workflow-modal__features">
                    {option.features.map((feature, index) => (
                      <span key={feature} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', lineHeight: '1.5' }}>
                      <Eclipse /> {" "}
                        {feature}
                      </span>
                    ))}
                  </span>
                </span>

                <span className="workflow-modal__illustration">
                  <Illustration />
                </span>
              </button>
            );
          })}
          </div>
        </div>

        <div className="workflow-modal__footer">
          <button type="button" className="workflow-modal__btn workflow-modal__btn--secondary" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="workflow-modal__btn workflow-modal__btn--primary"
            onClick={() => onNext(selected)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
