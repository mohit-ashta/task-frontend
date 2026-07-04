import { useEffect } from 'react';
import { useCampaignAudienceStore } from '../stores/useCampaignAudienceStore';
import { CardCheckIcon, CloseIcon, FieldListIconGray, ListIcon } from '../icons';
import './LookalikesModal.css';

export default function LookalikesModal() {
  const isOpen = useCampaignAudienceStore((state) => state.lookalikeModalOpen);
  const lookalikeLists = useCampaignAudienceStore((state) => state.lookalikeLists);
  const lookalikeModalSelection = useCampaignAudienceStore((state) => state.lookalikeModalSelection);
  const closeLookalikeModal = useCampaignAudienceStore((state) => state.closeLookalikeModal);
  const createLookalikeLists = useCampaignAudienceStore((state) => state.createLookalikeLists);
  const setLookalikeModalSelection = useCampaignAudienceStore((state) => state.setLookalikeModalSelection);
  const confirmLookalikeSelection = useCampaignAudienceStore((state) => state.confirmLookalikeSelection);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeLookalikeModal();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeLookalikeModal]);

  if (!isOpen) return null;

  const hasLists = lookalikeLists.length > 0;

  return (
    <div className="lookalikes-modal" role="presentation" onClick={closeLookalikeModal}>
      <div
        className="lookalikes-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lookalikes-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="lookalikes-modal__header">
          <div>
            <h2 id="lookalikes-modal-title" className="lookalikes-modal__title">
              Lookalikes
            </h2>
            <p className="lookalikes-modal__subtitle">Select a lookalike list for this campaign</p>
          </div>
          <button type="button" className="lookalikes-modal__close" onClick={closeLookalikeModal} aria-label="Close">
            <CloseIcon />
          </button>
        </div>

        <div className="lookalikes-modal__body">
        {!hasLists ? (
          <div className="lookalikes-modal__empty">
            <h3 className="lookalikes-modal__empty-title">You don&apos;t have any leads</h3>
            <p className="lookalikes-modal__empty-desc">Create a lead list to start running campaigns</p>
            <button type="button" className="lookalikes-modal__create-btn" onClick={createLookalikeLists}>
              Create a List
            </button>
          </div>
        ) : (
          <>
            <div className="lookalikes-modal__lists">
              {lookalikeLists.map((list) => {
                const isSelected = lookalikeModalSelection === list.id;

                return (
                  <button
                    key={list.id}
                    type="button"
                    className={`lookalikes-modal__list-item${isSelected ? ' lookalikes-modal__list-item--selected' : ''}`}
                    onClick={() => setLookalikeModalSelection(list.id)}
                  >
                    <FieldListIconGray />
                    <span className="lookalikes-modal__list-text">
                      <strong>{list.name}</strong>
                      <span className="lookalikes-modal__list-count"> ({list.userCount} Users in the List)</span>
                    </span>
                    {isSelected && (
                      <span className="lookalikes-modal__list-check">
                        <CardCheckIcon />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <button type="button" className="lookalikes-modal__add-new" onClick={createLookalikeLists}>
              Add New
            </button>
          </>
        )}
        </div>

        {hasLists && (
            <div className="lookalikes-modal__footer">
              <button type="button" className="lookalikes-modal__btn lookalikes-modal__btn--secondary" onClick={closeLookalikeModal}>
                Cancel
              </button>
              <button
                type="button"
                className="lookalikes-modal__btn lookalikes-modal__btn--primary"
                onClick={confirmLookalikeSelection}
                disabled={!lookalikeModalSelection}
              >
                Select List
              </button>
            </div>
        )}
      </div>
    </div>
  );
}
