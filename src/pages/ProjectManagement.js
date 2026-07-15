import React, { useState, useEffect } from "react";
import { Table, Button, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Doughnut } from "react-chartjs-2";
import Layout from "../components/Layout";
import GlobalModal from "../components/GlobalModal";
import { Chart as ChartJS, Tooltip, Legend, ArcElement } from "chart.js";
import GlobalBtn from "../components/GlobalBtn";
import { images } from "../assets/images";
ChartJS.register(ArcElement, Tooltip, Legend);

const ProjectManagement = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [profilePicture, setProfilePicture] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showAddPlanModal, setShowAddPlanModal] = useState(false);
  const handleImageUpload = (file) => {
    setProfilePicture(file);
  };
  const handleDocumentChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
  };
  const handleRemoveFile = (index) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  const projects = Array(6).fill({
    name: "Project 1",
    tasks: "Total 4 Tasks",
    date: "12 | Nov | 2024",
    progress: 65,
  });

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
    cutout: "85%",
    plugins: { legend: { display: false }, tooltip: { enabled: false } },
    animation: { animateScale: true },
  };

  return (
    <Layout>
      <div className="mainWrapper">
        <div className="pm-container">
          {/* Header Section */}
          <div className="d_flexBetween">
            <h3 className="heading">Project Management</h3>
            <button
              type="button"
              className="cta"
              style={{ width: "fit-content" }}
              onClick={() => setShowModal(true)}
            >
              Create New Project
            </button>
          </div>

          {/* Table Section */}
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
                      <div
                        className="d_flex"
                        style={{ justifyContent: "center" }}
                      >
                        <div className="chart-wrapper">
                          <Doughnut
                            data={projectsData}
                            options={{ ...ringOptions, cutout: "0%" }}
                          />
                        </div>
                        <span className="status-text fw-bold">
                          {project.progress}%
                        </span>
                      </div>
                    </td>
                    <td className="td-action">
                      <Link to="/project-details" className="view-details-link">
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
        heading="Create New Project"
      >
        <Form>
          <Form.Group className="loginField mb-3" controlId="basicInput">
            <Form.Label>Project Name</Form.Label>
            <Form.Control type="text" placeholder="Enter project name" />
          </Form.Group>
          <Form.Group className="loginField mb-3" controlId="basicInput2">
            <Form.Label>Client Email</Form.Label>
            <Form.Control type="email" placeholder="Enter client email" />
          </Form.Group>
          <Form.Group className="loginField mb-3" controlId="designation">
            <Form.Label>Add Employee</Form.Label>
            <Form.Select
              style={{
                backgroundImage: `url(${images.arrow_drop_down})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 10px center",
                backgroundSize: "10px",
                paddingRight: "40px",
              }}
            >
              <option value="">Select Employee</option>
              <option value="software-engineer">Software Engineer</option>
              <option value="senior-software-engineer">
                Senior Software Engineer
              </option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="loginField mb-3" controlId="basicInput2">
            <Form.Label>Add Plan</Form.Label>
            <div style={{ position: "relative" }}>
              <Form.Control type="text" placeholder="Add New Plan" />
              <img
                src={images.arrow_drop_down}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                }}
                onClick={() => {
                  setShowModal(false);
                  setShowAddPlanModal(true);
                }}
              />
            </div>
          </Form.Group>
          <Form.Group className="loginField mb-3" controlId="aboutOrganization">
            <Form.Label>Descriptions </Form.Label>

            <Form.Control
              as="textarea"
              rows={3}
              type="text"
              placeholder="Enter description"
            />
          </Form.Group>
          <Form.Group className="inputField mb-3">
            <div className="mediaUpload upload-box">
              <label htmlFor="document-upload" className="upload-icon">
                <svg width="40" height="60" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"
                    stroke="#1B4471"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </label>
              <Form.Control
                type="file"
                multiple
                onChange={handleDocumentChange}
                className="d-none"
                id="document-upload"
              />
            </div>
            <div className="preview-wrapper">
              {selectedFiles.map((file, index) => (
                <div key={index} className="file-preview">
                  {file.type.startsWith("image/") ? (
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  ) : (
                    <div className="file-icon">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M4 4h16v16H4z M4 15l4-4 3 3 5-5 4 4"
                          stroke="#0a3d62"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  )}
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => handleRemoveFile(index)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </Form.Group>
          <GlobalBtn
            text="Create Project"
            onClick={() => {
              setShowModal(false);
            }}
          />
        </Form>
      </GlobalModal>
      <GlobalModal
        show={showAddPlanModal}
        onHide={() => setShowAddPlanModal(false)}
        heading="Add New Plan"
      >
        <Form>
          <Form.Group className="loginField mb-3" controlId="layerName">
            <Form.Label>Layer Name</Form.Label>
            <Form.Control type="text" placeholder="Enter layer name" />
          </Form.Group>
          <Form.Group className="loginField mb-3" controlId="parentName">
            <Form.Label>Parent Name</Form.Label>
            <Form.Control type="text" placeholder="Enter parent name" />
          </Form.Group>
          <Form.Group className="inputField mb-3">
            <div className="mediaUpload upload-box">
              <label htmlFor="document-upload" className="upload-icon">
                <svg width="40" height="60" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"
                    stroke="#1B4471"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </label>
              <Form.Control
                type="file"
                multiple
                onChange={handleDocumentChange}
                className="d-none"
                id="document-upload"
              />
            </div>
            <div className="preview-wrapper">
              {selectedFiles.map((file, index) => (
                <div key={index} className="file-preview">
                  {file.type.startsWith("image/") ? (
                    <img
                      src={URL.createObjectURL(file)}
                      alt={file.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  ) : (
                    <div className="file-icon">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M4 4h16v16H4z M4 15l4-4 3 3 5-5 4 4"
                          stroke="#0a3d62"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  )}
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => handleRemoveFile(index)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </Form.Group>
          <GlobalBtn
            text="Add Plan"
            onClick={() => { setShowAddPlanModal(false); setShowModal(true); }}
          />
        </Form>
      </GlobalModal>
    </Layout>
  );
};

export default ProjectManagement;
