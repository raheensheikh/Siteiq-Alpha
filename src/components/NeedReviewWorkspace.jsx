import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays } from "@fortawesome/free-solid-svg-icons";
import { images } from "../assets/images";

const STATUS_LABELS = {
  failed: "Failed",
  pass: "Pass",
  na: "N/A",
};

const MARKER_IMAGE_MAP = {
  loc1: images.loc1,
  loc2: images.loc2,
  loc3: images.loc3,
};

const StatusBadge = ({ status }) => {
  if (status === "na") {
    return <span className="pending-report-status-badge is-na">NA</span>;
  }

  return (
    <span className={`pending-report-status-badge is-${status}`}>
      <img
        src={status === "failed" ? images.cross : images.tick}
        alt={STATUS_LABELS[status]}
      />
    </span>
  );
};

const NeedReviewWorkspace = ({
  mode,
  items,
  selectedItemId,
  onSelectItem,
  onSecondaryAction,
  onPrimaryAction,
  onCommentChange,
}) => {
  const selectedItem =
    items.find((item) => item.id === selectedItemId) ?? items[0];

  if (!selectedItem) {
    return null;
  }

  const isSubmitMode = mode === "submit";

  return (
    <div className="pending-report-shell need-review-shell">
      <div className="pending-report-grid">
        <aside className="pending-report-sidebar">
          <h1>Structural Steel Details</h1>

          <div className="pending-report-meta">
            <span className="pending-report-meta-item">
              <img src={images.person1} alt="John Doe" />
              <span>Approved by: John Doe</span>
            </span>
            <span className="pending-report-meta-item">
              <FontAwesomeIcon icon={faCalendarDays} />
              <span>Oct 24, 2025</span>
            </span>
          </div>

          <h2>Steel Frame Erection Details</h2>

          <div className="pending-report-item-list">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`pending-report-item ${
                  item.id === selectedItem.id ? "is-active" : ""
                }`}
                onClick={() => onSelectItem(item.id)}
              >
                <StatusBadge status={item.status} />
                <div className="pending-report-item-copy">
                  <p>
                    <strong>{item.id}</strong> {item.sidebarLines[0]}
                  </p>
                  {item.sidebarLines.slice(1).map((line) => (
                    <p key={`${item.id}-${line}`}>{line}</p>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </aside>

        <section className="pending-report-main">
          <div className="pending-report-actions">
            <button
              type="button"
              className="pending-report-top-button is-secondary"
              onClick={onSecondaryAction}
            >
              {isSubmitMode ? "Save Draft" : "Review"}
            </button>
            <button
              type="button"
              className="pending-report-top-button is-primary"
              onClick={onPrimaryAction}
            >
              Submit Review
            </button>
          </div>

          <div className="pending-report-map">
            <img
              src={images.map}
              alt="Structural steel map"
              className="pending-report-map-image"
            />

            {items.map((item) => (
              <span
                key={`review-marker-${item.id}`}
                className={`pending-report-marker is-${item.status} ${
                  item.id === selectedItem.id ? "is-active" : ""
                }`}
                style={{
                  left: item.marker.left,
                  top: item.marker.top,
                }}
              >
                <img
                  src={MARKER_IMAGE_MAP[item.marker.imageKey]}
                  alt={`${item.id} location`}
                />
              </span>
            ))}
          </div>

          <div
            className={`need-review-panels ${
              isSubmitMode ? "is-submit-mode" : "is-view-mode"
            }`}
          >
            <div className="need-review-card need-review-card--details">
              <div className="need-review-card-top">
                <h3>{selectedItem.complianceCopy}</h3>
                <span className={`need-review-status-chip is-${selectedItem.status}`}>
                  {STATUS_LABELS[selectedItem.status]}
                </span>
              </div>

              <div className="need-review-reference">
                {selectedItem.referenceCode}
              </div>

              <div className="need-review-card-heading">
                <h4>Deficiency Log</h4>
                <span>{selectedItem.dueDateLabel}</span>
              </div>

              <span className="need-review-responsible-pill">
                {selectedItem.responsiblePartyLabel}
              </span>

              <p className="need-review-urgency">{selectedItem.urgencyLabel}</p>
              <p className="need-review-description">
                {selectedItem.deficiencyDescription}
              </p>

              <div className="need-review-evidence">
                <h5>Evidence Gallery</h5>
                <div className="need-review-evidence-grid">
                  {selectedItem.evidence.map((item) => (
                    <div
                      key={item.id}
                      className={`need-review-evidence-tile ${
                        item.type === "voice" ? "is-voice" : ""
                      }`}
                    >
                      {item.type === "voice" ? (
                        <img
                          src={item.src}
                          alt={item.alt}
                          className="need-review-voice"
                        />
                      ) : (
                        <img
                          src={item.src}
                          alt={item.alt}
                          className="need-review-photo"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {isSubmitMode ? (
              <div className="need-review-card need-review-card--comments">
                <h4>Comments</h4>
                <textarea
                  value={selectedItem.reviewerComments}
                  onChange={(event) =>
                    onCommentChange(selectedItem.id, event.target.value)
                  }
                  placeholder="Add specific comments for this item here......................"
                />
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
};

export default NeedReviewWorkspace;
