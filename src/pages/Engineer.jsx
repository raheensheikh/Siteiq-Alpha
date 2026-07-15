import React, { useState } from "react";
import { Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, Tooltip, Legend, ArcElement } from "chart.js";
import Layout from "../components/Layout";
import { images } from "../assets/images";

ChartJS.register(ArcElement, Tooltip, Legend);

// Data for charts
const projectsData = {
  datasets: [
    {
      data: [65, 35],
      backgroundColor: ["#1B4471", "#317EC6"],
      borderWidth: 0,
    },
  ],
};

const ringOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "0%",
  plugins: { legend: { display: false }, tooltip: { enabled: false } },
};

const AssignedProjectsTab = () => {
  const projects = Array(9).fill({
    name: "Project 1",
    tasks: "Total 4 Tasks",
    date: "12 | Nov | 2024",
    progress: 65,
  });

  return (
    <div className="table-responsive">
      <Table className="custom-pm-table" borderless hover>
        <thead>
          <tr>
            <th className="th-name">Name</th>
            <th className="th-tasks">Tasks</th>
            <th className="th-date">Date</th>
            <th className="th-status">Status</th>
            <th className="th-action">Action</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project, index) => (
            <tr key={index} className="pm-row">
              <td className="td-name fw-bold">{project.name}</td>
              <td className="td-tasks">{project.tasks}</td>
              <td className="td-date">{project.date}</td>
              <td className="td-status">
                <div className="d_flex" style={{ justifyContent: "center" }}>
                  <div className="chart-wrapper">
                    <Doughnut data={projectsData} options={ringOptions} />
                  </div>
                  <span className="status-text fw-bold">{project.progress}%</span>
                </div>
              </td>
              <td className="td-action">
                <Link to="/task-details" className="view-details-link">
                  View Details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

// Tab 2: Reports Pending Review
const ReportsPendingTab = () => {
  const reports = Array(9).fill({
    report: "Foundation Check",
    project: "North Wing Reno",
    submittedBy: "Sarah Connor",
    time: "2h ago",
  });

  return (
    <div className="table-responsive">
      <Table className="custom-pm-table" borderless hover>
        <thead>
          <tr>
            <th className="th-name">Inspection Report</th>
            <th className="th-tasks">Project</th>
            <th className="th-date">Submitted By</th>
            <th className="th-status">Time</th>
            <th className="th-action">Action</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report, index) => (
            <tr key={index} className="pm-row">
              <td className="td-name fw-bold">{report.report}</td>
              <td className="td-tasks">{report.project}</td>
              <td className="td-date">{report.submittedBy}</td>
              <td className="td-status">
                <span className="sub-heading">{report.time}</span>
              </td>
              <td className="td-action">
                <Link to="/pending-report" className="view-details-link">
                  Review
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

const DeficiencyTrackerTab = () => {
  const deficiencies = [
    {
      project: "Main St. Complex",
      issue: "Spacing exceeds 12 inches in North corner grid. Needs adjustment before pour.",
      opened: "2025-10-24",
      responsible: "Steel Contractor",
      status: "Open",
    },
    {
      project: "Main St. Complex",
      issue: "Spacing exceeds 12 inches in North corner grid. Needs adjustment before pour.",
      opened: "2025-10-24",
      responsible: "Steel Contractor",
      status: "Open",
    },
    {
      project: "Main St. Complex",
      issue: "Spacing exceeds 12 inches in North corner grid. Needs adjustment before pour.",
      opened: "2025-10-24",
      responsible: "Steel Contractor",
      status: "Open",
    },
    {
      project: "Main St. Complex",
      issue: "Spacing exceeds 12 inches in North corner grid. Needs adjustment before pour.",
      opened: "2025-10-24",
      responsible: "Steel Contractor",
      status: "Open",
    },
    {
      project: "Main St. Complex",
      issue: "Spacing exceeds 12 inches in North corner grid. Needs adjustment before pour.",
      opened: "2025-10-24",
      responsible: "Steel Contractor",
      status: "Open",
    },
    {
      project: "Main St. Complex",
      issue: "Spacing exceeds 12 inches in North corner grid. Needs adjustment before pour.",
      opened: "2025-10-24",
      responsible: "Steel Contractor",
      status: "Open",
    },
    {
      project: "Main St. Complex",
      issue: "Spacing exceeds 12 inches in North corner grid. Needs adjustment before pour.",
      opened: "2025-10-24",
      responsible: "Steel Contractor",
      status: "Open",
    },
    {
      project: "Main St. Complex",
      issue: "Spacing exceeds 12 inches in North corner grid. Needs adjustment before pour.",
      opened: "2025-10-24",
      responsible: "Steel Contractor",
      status: "Open",
    },
    {
      project: "Main St. Complex",
      issue: "Spacing exceeds 12 inches in North corner grid. Needs adjustment before pour.",
      opened: "2025-10-24",
      responsible: "Steel Contractor",
      status: "Closed",
      isClosed: true,
    },
  ];

  return (
    <div className="table-responsive">
      <Table className="custom-pm-table" borderless hover>
        <thead>
          <tr>
            <th className="th-name">Project / Task</th>
            <th className="th-tasks">Issue Description</th>
            <th className="th-date">Responsible Party</th>
            <th className="th-status">Status</th>
            <th className="th-action">Action</th>
          </tr>
        </thead>
        <tbody>
          {deficiencies.map((deficiency, index) => (
            <tr key={index} className="pm-row">
              <td className="td-name fw-bold">{deficiency.project}</td>
              <td className="td-tasks spac-text text-start">
                {deficiency.issue}
                <br />
                Opened: {deficiency.opened}
              </td>
              <td className="td-date">{deficiency.responsible}</td>
              <td className="td-status">
                {deficiency.isClosed ? (
                  <span className="btn-cta-closed">Closed</span>
                ) : (
                  <span className="btn-cta-open">Open</span>
                )}
              </td>
              <td className="td-action">
                {!deficiency.isClosed && (
                  <Link to="/task-details" className="cta">
                    Resolve
                  </Link>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

// Main Engineer Component
const Engineer = () => {
  const [activeTab, setActiveTab] = useState("pending");

  const tabs = [
    { id: "pending", label: "Assigned Projects" },
    { id: "progress", label: "Reports Pending Review" },
    { id: "completed", label: "Deficiency Tracker" },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "pending":
        return <AssignedProjectsTab />;
      case "progress":
        return <ReportsPendingTab />;
      case "completed":
        return <DeficiencyTrackerTab />;
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="mainWrapper engineer-page">
        <div className="pm-container">
          <div className="order-tabs-sec engineer-tabs-sec">
            <div className="tabs">
              {tabs.map((tab) => (
                <div
                  key={tab.id}
                  className={`tab ${activeTab === tab.id ? "active" : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </div>
              ))}
            </div>
            <div className="tab-content active">{renderTabContent()}</div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Engineer;
