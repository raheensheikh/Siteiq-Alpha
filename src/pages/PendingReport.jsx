import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import PendingReportWorkspace from "../components/PendingReportWorkspace";
import GlobalModal from "../components/GlobalModal";
import {
  DEFAULT_PENDING_REPORT_ITEM_ID,
  createPendingReportItems,
} from "../data/pendingReportData";
import GlobalBtn from "../components/GlobalBtn";
import { Form } from "react-bootstrap";
import { images } from "../assets/images";

const updateItemState = (items, itemId, update) =>
  items.map((item) => (item.id === itemId ? update(item) : item));

const PendingReport = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState(createPendingReportItems);
  const [selectedItemId, setSelectedItemId] = useState(
    DEFAULT_PENDING_REPORT_ITEM_ID,
  );
  const [showModal, setShowModal] = useState(false);

  const handleReviewFieldChange = (itemId, field, value) => {
    setItems((currentItems) =>
      updateItemState(currentItems, itemId, (item) => ({
        ...item,
        reviewFields: {
          ...item.reviewFields,
          [field]: value,
        },
      })),
    );
  };

  const handleApprove = () => {
    setShowModal(true);
  };

  return (
    <Layout>
      <div className="mainWrapper">
        <div className="pmTableWrapperT1">
          <PendingReportWorkspace
            mode="review"
            items={items}
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
            onSecondaryAction={() =>
              navigate("/pending-report/edit", {
                state: {
                  selectedItemId,
                  items,
                },
              })
            }
            onPrimaryAction={handleApprove}
            onStatusChange={() => {}}
            onReviewFieldChange={handleReviewFieldChange}
            onEditFieldChange={() => {}}
            onEvidenceUpload={() => {}}
            onEvidenceRemove={() => {}}
          />
        </div>
      </div>
      <GlobalModal
        show={showModal}
        onHide={() => setShowModal(false)}
        heading="Stakeholder Selection"
      >
        <p className="para">
          Select which stakeholders should receive the report and get notified
        </p>
        <Form>
          <div className="loginField my-3">
            <Form.Select
              style={{
                backgroundImage: `url(${images.arrow_drop_down})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 10px center",
                backgroundSize: "10px",
                paddingRight: "40px",
              }}
            >
              <option value="">Stakeholders</option>
              <option value="software-engineer">Software Engineer</option>
              <option value="senior-software-engineer">
                Senior Software Engineer
              </option>
            </Form.Select>
          </div>
          <GlobalBtn
            text="Sent Report"
            onClick={() => {
              setShowModal(false);
            }}
          />
        </Form>
      </GlobalModal>
    </Layout>
  );
};

export default PendingReport;
