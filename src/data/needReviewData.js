import {
  DEFAULT_PENDING_REPORT_ITEM_ID,
  createPendingReportItems,
} from "./pendingReportData";

const complianceCopy =
  "Comply with the details on the approved documents such as bracing";

const deficiencyDescription =
  "Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis. Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius.";

export const DEFAULT_NEED_REVIEW_ITEM_ID = DEFAULT_PENDING_REPORT_ITEM_ID;

export const createNeedReviewItems = () =>
  createPendingReportItems().map((item) => ({
    ...item,
    complianceCopy,
    dueDateLabel: "Due: Oct 24, 2025",
    responsiblePartyLabel: "Responsible Party: John Doe (Contractor)",
    urgencyLabel: "Urgency: High",
    deficiencyDescription,
    reviewerComments: "",
  }));
