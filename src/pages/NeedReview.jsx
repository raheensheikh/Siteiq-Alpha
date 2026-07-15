import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import NeedReviewWorkspace from "../components/NeedReviewWorkspace";
import FinalizeQAReviewModal from "../components/FinalizeQAReviewModal";
import {
  DEFAULT_NEED_REVIEW_ITEM_ID,
  createNeedReviewItems,
} from "../data/needReviewData";

const NeedReview = () => {
  const navigate = useNavigate();
  const [items] = useState(createNeedReviewItems);
  const [selectedItemId, setSelectedItemId] = useState(
    DEFAULT_NEED_REVIEW_ITEM_ID,
  );
  const [showFinalizeModal, setShowFinalizeModal] = useState(false);

  const selectedItem =
    items.find((item) => item.id === selectedItemId) ?? items[0];

  const handleSubmitReview = () => {
    console.log("Finalize QA review clicked", { selectedItemId, items });
    setShowFinalizeModal(false);
  };

  return (
    <Layout>
      <div className="mainWrapper">
        <div className="pmTableWrapperT1">
          <NeedReviewWorkspace
            mode="view"
            items={items}
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
            onSecondaryAction={() =>
              navigate("/submit-review", {
                state: {
                  selectedItemId,
                  items,
                },
              })
            }
            onPrimaryAction={() => setShowFinalizeModal(true)}
            onCommentChange={() => {}}
          />
        </div>
      </div>
      <FinalizeQAReviewModal
        show={showFinalizeModal}
        onHide={() => setShowFinalizeModal(false)}
        item={selectedItem}
        onFinalize={handleSubmitReview}
      />
    </Layout>
  );
};

export default NeedReview;
