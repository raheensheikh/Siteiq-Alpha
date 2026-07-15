import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Layout from "../components/Layout";
import NeedReviewWorkspace from "../components/NeedReviewWorkspace";
import FinalizeQAReviewModal from "../components/FinalizeQAReviewModal";
import {
  DEFAULT_NEED_REVIEW_ITEM_ID,
  createNeedReviewItems,
} from "../data/needReviewData";

const updateItemState = (items, itemId, update) =>
  items.map((item) => (item.id === itemId ? update(item) : item));

const SubmitReview = () => {
  const location = useLocation();
  const [items, setItems] = useState(
    () => location.state?.items ?? createNeedReviewItems(),
  );
  const [selectedItemId, setSelectedItemId] = useState(
    location.state?.selectedItemId ?? DEFAULT_NEED_REVIEW_ITEM_ID,
  );
  const [showFinalizeModal, setShowFinalizeModal] = useState(false);

  const selectedItem =
    items.find((item) => item.id === selectedItemId) ?? items[0];

  const handleCommentChange = (itemId, reviewerComments) => {
    setItems((currentItems) =>
      updateItemState(currentItems, itemId, (item) => ({
        ...item,
        reviewerComments,
      })),
    );
  };

  const handleSaveDraft = () => {
    console.log("Save draft clicked", { selectedItemId, items });
  };

  const handleSubmitReview = () => {
    console.log("Finalize QA review clicked", { selectedItemId, items });
    setShowFinalizeModal(false);
  };

  return (
    <Layout>
      <div className="mainWrapper">
        <div className="pmTableWrapperT1">
          <NeedReviewWorkspace
            mode="submit"
            items={items}
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
            onSecondaryAction={handleSaveDraft}
            onPrimaryAction={() => setShowFinalizeModal(true)}
            onCommentChange={handleCommentChange}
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

export default SubmitReview;
