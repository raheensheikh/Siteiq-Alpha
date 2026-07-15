import React, { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import GlobalBtn from "../components/GlobalBtn";
import { images } from "../assets/images";

const ReferenceCodeField = ({ value, onChange }) => {
  const [draftValue, setDraftValue] = useState(value);
  const [isEditing, setIsEditing] = useState(!value);

  useEffect(() => {
    setDraftValue(value);
    if (!value) {
      setIsEditing(true);
    }
  }, [value]);

  const commitValue = () => {
    const trimmedValue = draftValue.trim();
    onChange(trimmedValue);
    setDraftValue(trimmedValue);
    setIsEditing(!trimmedValue);
  };

  const handleClear = (event) => {
    event.stopPropagation();
    setDraftValue("");
    onChange("");
    setIsEditing(true);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      commitValue();
      event.currentTarget.blur();
    }

    if (event.key === "Escape") {
      setDraftValue(value);
      setIsEditing(!value);
      event.currentTarget.blur();
    }
  };

  if (!isEditing && value) {
    return (
      <div
        className="refWrapperX9 refWrapperX9--reference"
        data-field-label="Reference Code"
        role="button"
        tabIndex={0}
        onClick={() => setIsEditing(true)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsEditing(true);
          }
        }}
      >
        <div className="refTagX9">
          <span className="refTagLabelX9">{value}</span>
          <button
            type="button"
            className="refTagRemoveX9"
            onClick={handleClear}
            aria-label={`Remove reference code ${value}`}
          >
            x
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="refWrapperX9 refWrapperX9--reference refWrapperX9--editing"
      data-field-label="Reference Code"
    >
      <Form.Control
        type="text"
        placeholder="Enter reference code"
        value={draftValue}
        onChange={(event) => setDraftValue(event.target.value)}
        onBlur={commitValue}
        onKeyDown={handleKeyDown}
        className="refInput_B2 refInput_B2--reference"
        autoFocus={Boolean(value)}
      />
    </div>
  );
};
const LineItem = ({
  id,
  sectionNumber,
  sectionId,
  item,
  onChange,
  onRemove,
}) => {
  return (
    <div className="lineRowX9">
      <div className="lineNumberX9">{`${sectionNumber}.${id}`}</div>
      <div
        className="refWrapperX9--reference"
        data-field-label="Inspection Item Description"
      >
        <Form.Control
          type="text"
          placeholder="Enter inspection item description"
          value={item.description}
          onChange={(e) =>
            onChange(sectionId, id - 1, "description", e.target.value)
          }
          className="refInput_B2"
        />
      </div>
      <div className="referenceFieldCellX9">
        <ReferenceCodeField
          value={item.referenceCode}
          onChange={(value) =>
            onChange(sectionId, id - 1, "referenceCode", value)
          }
        />
      </div>
      <div className="structural-sec-icon">
        <a
          // href=""
          className="delete-line-btn"
          onClick={() => onRemove(sectionId, id - 1)}
        >
          <img src={images.deleteIcon} alt="delete" />
        </a>
      </div>
    </div>
  );
};

const Section = ({
  sectionNumber,
  section,
  onTitleChange,
  onAddLineItem,
  onRemoveLineItem,
  onLineItemChange,
  onRemoveSection,
}) => {
  return (
    <div className="sectionCardX9 mb-3">
      <h5>Section {sectionNumber} Title</h5>
      <Form.Control
        type="text"
        id={`sectionTitle_${sectionNumber}`}
        className="sectionTitleInputX9"
        placeholder="Enter Section Name.............."
        value={section.title}
        onChange={(e) => onTitleChange(section.id, e.target.value)}
      />

      <div className="tableHeaderX9">
        <span>No:</span>
        <span>Inspection Item Description</span>
        <span>Reference Code</span>
        <span>Actions</span>
      </div>

      <div className="lineItemsContainer">
        {section.lineItems.map((item, index) => (
          <LineItem
            key={index}
            id={index + 1}
            sectionNumber={sectionNumber}
            sectionId={section.id}
            item={item}
            onChange={onLineItemChange}
            onRemove={onRemoveLineItem}
          />
        ))}
      </div>

      <div className="addLineX9" onClick={() => onAddLineItem(section.id)}>
        + Add Line Item
      </div>
    </div>
  );
};

const NewTemplate = () => {
  const navigate = useNavigate();
  const [templateTitle, setTemplateTitle] = useState("");
  const [sections, setSections] = useState([
    {
      id: 1,
      title: "",
      lineItems: [
        { description: "", referenceCode: "" },
        { description: "", referenceCode: "" },
      ],
    },
  ]);

  const handleAddSection = () => {
    const newSection = {
      id: sections.length + 1,
      title: "",
      lineItems: [
        { description: "", referenceCode: "" },
        { description: "", referenceCode: "" },
      ],
    };
    setSections([...sections, newSection]);
  };

  const handleSectionTitleChange = (sectionId, title) => {
    setSections(
      sections.map((section) =>
        section.id === sectionId ? { ...section, title } : section,
      ),
    );
  };

  const handleRemoveSection = (sectionId) => {
    setSections(sections.filter((section) => section.id !== sectionId));
  };

  const handleAddLineItem = (sectionId) => {
    setSections(
      sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              lineItems: [
                ...section.lineItems,
                { description: "", referenceCode: "" },
              ],
            }
          : section,
      ),
    );
  };

  const handleRemoveLineItem = (sectionId, lineItemIndex) => {
    setSections(
      sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              lineItems: section.lineItems.filter(
                (_, i) => i !== lineItemIndex,
              ),
            }
          : section,
      ),
    );
  };

  const handleLineItemChange = (sectionId, lineItemIndex, field, value) => {
    setSections(
      sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              lineItems: section.lineItems.map((item, i) =>
                i === lineItemIndex ? { ...item, [field]: value } : item,
              ),
            }
          : section,
      ),
    );
  };

  const handleSave = () => {
    console.log({ templateTitle, sections });
    navigate("/inspection-categories");
  };

  return (
    <Layout>
      <div className="mainWrapper new-template-page">
        <div className="templateWrapX9">
        
          <div className="d_flexBetween mb-3">
            <h4 className="heading">New Templates</h4>
            <button
              type="button"
              className="cta"
              style={{ width: "fit-content" }}
              onClick={handleSave}
            >
              Save Update
            </button>
          </div>
          <Form.Control
            type="text"
            id="templateTitleX9"
            className="templateTitleInputX9"
            placeholder="Templates Title"
            value={templateTitle}
            onChange={(e) => setTemplateTitle(e.target.value)}
          />

          <div className="sectionsWrapperX9">
            {sections.map((section, index) => (
              <Section
                key={section.id}
                sectionNumber={index + 1}
                section={section}
                onTitleChange={handleSectionTitleChange}
                onAddLineItem={handleAddLineItem}
                onRemoveLineItem={handleRemoveLineItem}
                onLineItemChange={handleLineItemChange}
                onRemoveSection={handleRemoveSection}
              />
            ))}
          </div>

          <div className="add-new-sec-box" onClick={handleAddSection}>
            <a href="javascript:void(0)">
              <img src={images.upload1} alt="upload" />
              <p className="link">Add New Section</p>
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NewTemplate;
