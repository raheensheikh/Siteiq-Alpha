import { images } from "../assets/images";

const sidebarLines = [
  "Fermentum hendrerit odio magnis consequat eleifend",
  "diam, vel pharetra primis varius, dignissim sagittis.",
  "Fermentum hendrerit odio magnis consequat eleifend",
  "diam, vel pharetra primis varius.",
];

const summaryText =
  "Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis.";

const commentsText =
  "Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis. Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis. Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis.";

const evidenceSet = (itemId) => [
  {
    id: `${itemId}-evidence-image-1`,
    type: "image",
    src: images.reportImg1,
    alt: "Evidence photo 1",
  },
  {
    id: `${itemId}-evidence-image-2`,
    type: "image",
    src: images.reportImg2,
    alt: "Evidence photo 2",
  },
  {
    id: `${itemId}-evidence-voice-1`,
    type: "voice",
    src: images.voice,
    alt: "Voice evidence",
  },
];

export const RESPONSIBLE_PARTY_OPTIONS = [
  "Select",
  "General Contractor",
  "Site Supervisor",
  "Steel Installer",
];

export const URGENCY_OPTIONS = ["High", "Medium", "Low"];

export const DEFAULT_PENDING_REPORT_ITEM_ID = "1.1";

export const createPendingReportItems = () => [
  {
    id: "1.1",
    status: "failed",
    referenceCode: "BC 1704.3.4",
    title: "Lorem ipsum",
    sidebarLines,
    summary: summaryText,
    inspectorComments: commentsText,
    priority: "High Priority",
    marker: {
      imageKey: "loc2",
      left: "66%",
      top: "63%",
    },
    reviewFields: {
      responsibleParty: "Select",
      dueDate: "",
      issueSummary: "",
    },
    editFields: {
      urgency: "High",
      responsibleParty: "Select",
      dueDate: "",
      issueDescription: "",
      resolution: "",
    },
    evidence: evidenceSet("1.1"),
  },
  {
    id: "1.2",
    status: "na",
    referenceCode: "BC 1704.3.4",
    title: "Lorem ipsum",
    sidebarLines,
    summary: summaryText,
    inspectorComments: commentsText,
    priority: "High Priority",
    marker: {
      imageKey: "loc3",
      left: "78.5%",
      top: "41%",
    },
    reviewFields: {
      responsibleParty: "Select",
      dueDate: "",
      issueSummary: "",
    },
    editFields: {
      urgency: "Medium",
      responsibleParty: "Select",
      dueDate: "",
      issueDescription: "",
      resolution: "",
    },
    evidence: evidenceSet("1.2"),
  },
  {
    id: "1.3",
    status: "pass",
    referenceCode: "BC 1704.3.4",
    title: "Lorem ipsum",
    sidebarLines,
    summary: summaryText,
    inspectorComments: commentsText,
    priority: "High Priority",
    marker: {
      imageKey: "loc1",
      left: "42.5%",
      top: "33%",
    },
    reviewFields: {
      responsibleParty: "Select",
      dueDate: "",
      issueSummary: "",
    },
    editFields: {
      urgency: "Low",
      responsibleParty: "Select",
      dueDate: "",
      issueDescription: "",
      resolution: "",
    },
    evidence: evidenceSet("1.3"),
  },
];
