import React from "react";
import GlobalModal from "./GlobalModal";
import { Form } from "react-bootstrap";

const statusLabelMap = {
  failed: "Failed",
  pass: "Pass",
  na: "N/A",
};

const FinalizeQAReviewModal = ({ show, onHide, item, onFinalize }) => {
  if (!item) {
    return null;
  }

  return (
    <GlobalModal show={show} onHide={onHide} heading="Finalize QA Review">
      <div className="finalize-review-modal text-start">
        <p className="title">QA Summary / General Notes</p>
        <div className="loginField mb-3" controlId="taskDescription">
          <Form.Control
            as="textarea"
            rows={5}
            placeholder="Type here............"
            // value={taskDescription}
            // onChange={(e) => setTaskDescription(e.target.value)}
          />
        </div>
        {item.reviewerComments ? (
          <div className="finalize-review-comments">
            <p>Review Comments</p>
            <span>{item.reviewerComments}</span>
          </div>
        ) : null}
        <div className="finalize-review-actions d_flex">
          <button
            type="button"
            className="cta finalize-review-primary"
            onClick={onFinalize}
          >
            Complete Review
          </button>
          <button type="button" className="cta cta2" onClick={onHide}>
            Cancel
          </button>
        </div>
      </div>
    </GlobalModal>
  );
};

export default FinalizeQAReviewModal;
