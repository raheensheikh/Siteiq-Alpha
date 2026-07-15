import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowUpFromBracket,
  faCalendarDays,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import { images } from "../assets/images";
import {
  RESPONSIBLE_PARTY_OPTIONS,
  URGENCY_OPTIONS,
} from "../data/pendingReportData";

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

const StatusPill = ({ status }) => (
  <span className={`pending-report-status-pill is-${status}`}>
    {STATUS_LABELS[status]}
  </span>
);

const StatusSelector = ({ selectedStatus, onChange }) => (
  <div className="pending-report-status-actions">
    {["pass", "failed", "na"].map((status) => (
      <button
        key={status}
        type="button"
        className={`pending-report-status-option is-${status} ${
          selectedStatus === status ? "is-selected" : ""
        }`}
        onClick={() => onChange(status)}
      >
        {STATUS_LABELS[status]}
      </button>
    ))}
  </div>
);

const FieldLabel = ({ children }) => (
  <label className="pending-report-field-label">{children}</label>
);

const SelectField = ({
  label,
  value,
  onChange,
  options,
  placeholder = "Select",
}) => (
  <div className="pending-report-field">
    <FieldLabel>{label}</FieldLabel>
    <div className="pending-report-input-shell">
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <FontAwesomeIcon icon={faChevronDown} />
    </div>
  </div>
);

const TextField = ({
  label,
  value,
  onChange,
  placeholder,
  icon,
}) => (
  <div className="pending-report-field">
    <FieldLabel>{label}</FieldLabel>
    <div className={`pending-report-input-shell ${icon ? "has-icon" : ""}`}>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
      {icon ? <FontAwesomeIcon icon={icon} /> : null}
    </div>
  </div>
);

const TextAreaField = ({
  label,
  value,
  onChange,
  placeholder,
  rows = 4,
}) => (
  <div className="pending-report-field pending-report-field--full">
    {label ? <FieldLabel>{label}</FieldLabel> : null}
    <textarea
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      rows={rows}
    />
  </div>
);

const EvidenceGallery = ({
  evidence,
  editable,
  onUpload,
  onRemove,
}) => (
  <div className="pending-report-card pending-report-card--gallery">
    <div className="pending-report-card-header">
      <h3>Evidence Gallery</h3>
      <span>{String(evidence.length).padStart(2, "0")}</span>
    </div>

    <div className="pending-report-evidence-grid">
      {evidence.map((item) => (
        <div
          key={item.id}
          className={`pending-report-evidence-tile ${
            item.type === "voice" ? "is-voice" : ""
          }`}
        >
          {editable ? (
            <button
              type="button"
              className="pending-report-evidence-remove"
              onClick={() => onRemove(item.id)}
              aria-label={`Remove ${item.alt}`}
            >
              <img src={images.cross} alt="" />
            </button>
          ) : null}

          {item.type === "voice" ? (
            <img src={item.src} alt={item.alt} className="pending-report-voice" />
          ) : (
            <img src={item.src} alt={item.alt} className="pending-report-photo" />
          )}
        </div>
      ))}

      {editable ? (
        <label className="pending-report-upload-tile">
          <FontAwesomeIcon icon={faArrowUpFromBracket} />
          <span>Upload</span>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(event) => {
              onUpload(event.target.files);
              event.target.value = "";
            }}
          />
        </label>
      ) : null}
    </div>
  </div>
);

const PendingReportWorkspace = ({
  mode,
  items,
  selectedItemId,
  onSelectItem,
  onSecondaryAction,
  onPrimaryAction,
  onStatusChange,
  onReviewFieldChange,
  onEditFieldChange,
  onEvidenceUpload,
  onEvidenceRemove,
}) => {
  const selectedItem =
    items.find((item) => item.id === selectedItemId) ?? items[0];

  if (!selectedItem) {
    return null;
  }

  const isEditMode = mode === "edit";

  return (
    <div className="pending-report-shell">
      <div className="pending-report-grid">
        <aside className="pending-report-sidebar">
          <h1>Structural Steel Details</h1>

          <div className="pending-report-meta">
            <span className="pending-report-meta-item">
              <img src={images.person1} alt="John Doe" />
              <span>John Doe</span>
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
              {isEditMode ? "Save Draft" : "Edit"}
            </button>
            <button
              type="button"
              className="pending-report-top-button is-primary"
              onClick={onPrimaryAction}
            >
              Approve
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
                key={`marker-${item.id}`}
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

          <div className="pending-report-panels">
            <div className="pending-report-card pending-report-card--summary">
              <div className="pending-report-summary-copy">
                <h3>{selectedItem.referenceCode}</h3>
                <h4>{selectedItem.title}</h4>
                <p>{selectedItem.summary}</p>
              </div>

              <div className="pending-report-status-block">
                <span>Status</span>
                {isEditMode ? (
                  <StatusSelector
                    selectedStatus={selectedItem.status}
                    onChange={(status) => onStatusChange(selectedItem.id, status)}
                  />
                ) : (
                  <StatusPill status={selectedItem.status} />
                )}
              </div>
            </div>

            {isEditMode ? (
              <div className="pending-report-card pending-report-card--form">
                <div className="pending-report-card-header">
                  <div>
                    <h3>Deficiency Log</h3>
                    <p>{selectedItem.referenceCode}</p>
                  </div>
                  <span className="pending-report-priority-pill">
                    {selectedItem.priority}
                  </span>
                </div>

                <div className="pending-report-divider" />

                <div className="pending-report-fields-grid">
                  <SelectField
                    label="Urgency"
                    value={selectedItem.editFields.urgency}
                    onChange={(value) =>
                      onEditFieldChange(selectedItem.id, "urgency", value)
                    }
                    options={URGENCY_OPTIONS}
                    placeholder="Select urgency"
                  />

                  <div className="pending-report-fields-row">
                    <SelectField
                      label="Responsible Party"
                      value={selectedItem.editFields.responsibleParty}
                      onChange={(value) =>
                        onEditFieldChange(
                          selectedItem.id,
                          "responsibleParty",
                          value,
                        )
                      }
                      options={RESPONSIBLE_PARTY_OPTIONS}
                    />

                    <TextField
                      label="Due Date"
                      value={selectedItem.editFields.dueDate}
                      onChange={(value) =>
                        onEditFieldChange(selectedItem.id, "dueDate", value)
                      }
                      placeholder="mm/dd/yyyy"
                      icon={faCalendarDays}
                    />
                  </div>

                  <TextAreaField
                    label=""
                    value={selectedItem.editFields.issueDescription}
                    onChange={(value) =>
                      onEditFieldChange(
                        selectedItem.id,
                        "issueDescription",
                        value,
                      )
                    }
                    placeholder="Issue Description"
                    rows={3}
                  />

                  <TextAreaField
                    label=""
                    value={selectedItem.editFields.resolution}
                    onChange={(value) =>
                      onEditFieldChange(selectedItem.id, "resolution", value)
                    }
                    placeholder="Resolution"
                    rows={3}
                  />
                </div>
              </div>
            ) : selectedItem.status === "failed" ? (
              <div className="pending-report-card pending-report-card--form">
                <div className="pending-report-card-header">
                  <div>
                    <h3>Deficiency Log</h3>
                    <p>{selectedItem.referenceCode}</p>
                  </div>
                  <span className="pending-report-priority-pill">
                    {selectedItem.priority}
                  </span>
                </div>

                <div className="pending-report-divider" />

                <div className="pending-report-fields-row">
                  <SelectField
                    label="Responsible Party"
                    value={selectedItem.reviewFields.responsibleParty}
                    onChange={(value) =>
                      onReviewFieldChange(
                        selectedItem.id,
                        "responsibleParty",
                        value,
                      )
                    }
                    options={RESPONSIBLE_PARTY_OPTIONS}
                  />

                  <TextField
                    label="Due Date"
                    value={selectedItem.reviewFields.dueDate}
                    onChange={(value) =>
                      onReviewFieldChange(selectedItem.id, "dueDate", value)
                    }
                    placeholder="mm/dd/yyyy"
                    icon={faCalendarDays}
                  />
                </div>

                <TextAreaField
                  label=""
                  value={selectedItem.reviewFields.issueSummary}
                  onChange={(value) =>
                    onReviewFieldChange(selectedItem.id, "issueSummary", value)
                  }
                  placeholder="Select"
                  rows={6}
                />
              </div>
            ) : (
              <div className="pending-report-card pending-report-card--comments">
                <div className="pending-report-card-header">
                  <div>
                    <h3>Inspector&apos;s Comments</h3>
                  </div>
                </div>
                <p className="pending-report-comments-copy">
                  {selectedItem.inspectorComments}
                </p>
              </div>
            )}

            <EvidenceGallery
              evidence={selectedItem.evidence}
              editable={isEditMode}
              onUpload={(files) => onEvidenceUpload(selectedItem.id, files)}
              onRemove={(evidenceId) =>
                onEvidenceRemove(selectedItem.id, evidenceId)
              }
            />
          </div>
        </section>
      </div>
    </div>
  );
};

export default PendingReportWorkspace;
