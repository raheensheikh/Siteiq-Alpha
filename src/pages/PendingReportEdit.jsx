import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Layout from "../components/Layout";
import PendingReportWorkspace from "../components/PendingReportWorkspace";
import {
  DEFAULT_PENDING_REPORT_ITEM_ID,
  createPendingReportItems,
} from "../data/pendingReportData";

const updateItemState = (items, itemId, update) =>
  items.map((item) => (item.id === itemId ? update(item) : item));

const createEvidenceId = (itemId, index) => {
  if (globalThis.crypto?.randomUUID) {
    return `${itemId}-${globalThis.crypto.randomUUID()}`;
  }

  return `${itemId}-${Date.now()}-${index}`;
};

const PendingReportEdit = () => {
  const location = useLocation();
  const objectUrlsRef = useRef([]);
  const [items, setItems] = useState(
    () => location.state?.items ?? createPendingReportItems(),
  );
  const [selectedItemId, setSelectedItemId] = useState(
    location.state?.selectedItemId ?? DEFAULT_PENDING_REPORT_ITEM_ID,
  );

  useEffect(() => {
    if (location.state?.selectedItemId) {
      setSelectedItemId(location.state.selectedItemId);
    }
  }, [location.state]);

  useEffect(
    () => () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    },
    [],
  );

  const handleStatusChange = (itemId, status) => {
    setItems((currentItems) =>
      updateItemState(currentItems, itemId, (item) => ({
        ...item,
        status,
      })),
    );
  };

  const handleEditFieldChange = (itemId, field, value) => {
    setItems((currentItems) =>
      updateItemState(currentItems, itemId, (item) => ({
        ...item,
        editFields: {
          ...item.editFields,
          [field]: value,
        },
      })),
    );
  };

  const handleEvidenceUpload = (itemId, fileList) => {
    const files = Array.from(fileList ?? []);

    if (!files.length) {
      return;
    }

    const uploadedEvidence = files.map((file, index) => {
      const objectUrl = URL.createObjectURL(file);
      objectUrlsRef.current.push(objectUrl);

      return {
        id: createEvidenceId(itemId, index),
        type: "image",
        src: objectUrl,
        alt: file.name || "Uploaded evidence",
        objectUrl,
      };
    });

    setItems((currentItems) =>
      updateItemState(currentItems, itemId, (item) => ({
        ...item,
        evidence: [...item.evidence, ...uploadedEvidence],
      })),
    );
  };

  const handleEvidenceRemove = (itemId, evidenceId) => {
    setItems((currentItems) =>
      updateItemState(currentItems, itemId, (item) => {
        const removedEvidence = item.evidence.find(
          (evidence) => evidence.id === evidenceId,
        );

        if (removedEvidence?.objectUrl) {
          URL.revokeObjectURL(removedEvidence.objectUrl);
          objectUrlsRef.current = objectUrlsRef.current.filter(
            (url) => url !== removedEvidence.objectUrl,
          );
        }

        return {
          ...item,
          evidence: item.evidence.filter((evidence) => evidence.id !== evidenceId),
        };
      }),
    );
  };

  const handleSaveDraft = () => {
    console.log("Save Draft clicked", { selectedItemId, items });
  };

  const handleApprove = () => {
    console.log("Approve clicked", { selectedItemId, items });
  };

  return (
    <Layout>
      <div className="mainWrapper">
        <div className="pmTableWrapperT1">
          <PendingReportWorkspace
            mode="edit"
            items={items}
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
            onSecondaryAction={handleSaveDraft}
            onPrimaryAction={handleApprove}
            onStatusChange={handleStatusChange}
            onReviewFieldChange={() => {}}
            onEditFieldChange={handleEditFieldChange}
            onEvidenceUpload={handleEvidenceUpload}
            onEvidenceRemove={handleEvidenceRemove}
          />
        </div>
      </div>
    </Layout>
  );
};

export default PendingReportEdit;
