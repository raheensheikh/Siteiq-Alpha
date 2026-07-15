import React, { useState } from "react";
import { Table, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import GlobalModal from "../components/GlobalModal";
import GlobalBtn from "../components/GlobalBtn";

const HistoryManagement = () => {
  const [showModal, setShowModal] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const history = Array(6).fill({
    name: "Project 1",
    description: "Total 4 Tasks",
    date: "12 | Nov | 2024",
    status: "Completed",
  });

  return (
    <Layout>
      <div className="mainWrapper">
        <div className="pm-container">
          <div className="historyManagement_wrapper d_flexBetween headingSec">
            <h3 className="heading">History Management</h3>
            <div className="d-flex align-items-center">
              <Form.Group controlId="startDate">
                <Form.Control
                  type="text"
                  placeholder="mm/dd/yyyy"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  onFocus={(e) => (e.target.type = "date")}
                  onBlur={(e) => (e.target.type = "text")}
                  className="date-filter-input"
                />
              </Form.Group>
              <span className="mx-2">To</span>
              <Form.Group controlId="endDate">
                <Form.Control
                  type="text"
                  placeholder="mm/dd/yyyy"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  onFocus={(e) => (e.target.type = "date")}
                  onBlur={(e) => (e.target.type = "text")}
                  className="date-filter-input"
                />
              </Form.Group>
            </div>
          </div>

          {/* Table Section */}
          <div className="table-responsive mt-3">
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
                {history.map((item, index) => (
                  <tr key={index} className="pm-row">
                    <td className="td-name fw-bold">{item.name}</td>
                    <td className="td-tasks">{item.description}</td>
                    <td className="td-date">{item.date}</td>
                    <td className="td-status">{item.status}</td>
                    <td className="td-action">
                      <Link to="/history-details" className="view-details-link">
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </div>
      </div>
      <GlobalModal
        show={showModal}
        onHide={() => setShowModal(false)}
        heading="Add History Entry"
      >
        <Form>
          <Form.Group className="loginField mb-3" controlId="basicInput">
            <Form.Label>Event Name</Form.Label>
            <Form.Control type="text" placeholder="Enter event name" />
          </Form.Group>
          <Form.Group className="loginField mb-3" controlId="basicInput2">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              type="text"
              placeholder="Enter description"
            />
          </Form.Group>
          <Form.Group className="loginField mb-3" controlId="basicInput3">
            <Form.Label>Date</Form.Label>
            <Form.Control type="date" />
          </Form.Group>
          <Form.Group className="loginField mb-3" controlId="status">
            <Form.Label>Status</Form.Label>
            <Form.Select>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
            </Form.Select>
          </Form.Group>
          <GlobalBtn
            text="Add Entry"
            onClick={() => {
              setShowModal(false);
            }}
          />
        </Form>
      </GlobalModal>
    </Layout>
  );
};

export default HistoryManagement;