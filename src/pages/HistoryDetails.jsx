import React, { useState, useEffect, useMemo } from "react";
import Layout from "../components/Layout";
import BackBtn from "../components/BackBtn";
import { images } from "../assets/images";
import { Link } from "react-router-dom";
import { Row, Col, Form } from "react-bootstrap";
import TaskCard from "../components/TaskCard";
import GlobalModal from "../components/GlobalModal";
import GlobalBtn from "../components/GlobalBtn";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";
import PersonCard from "../components/PersonCard";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
);

const generateRandomData = () => {
  return Array.from({ length: 7 }, () => Math.floor(Math.random() * 90) + 20);
};
const HistoryDetails = () => {
  const [showModal, setShowModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDeadline, setTaskDeadline] = useState("");
  const [taskTime] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editName, setEditName] = useState("Project 1");
  const [editDescription, setEditDescription] = useState("Total 4 Tasks");
  const [editDate, setEditDate] = useState("2024-11-12");
  const [editStatus, setEditStatus] = useState("Completed");
  const [editSelectedImage, setEditSelectedImage] = useState(null);
  const [editProfilePicture, setEditProfilePicture] = useState(null);
  const [editSelectedFiles, setEditSelectedFiles] = useState([]);
  const [currentDate] = useState(new Date());

  const primaryColor = "#1B4471";
  const secondaryColor = "#8FBBE5";
  const mediumBlue = "#317EC6";

  const initialChartData = useMemo(
    () => ({
      labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      datasets: [
        {
          label: "Task A",
          data: generateRandomData(),
          backgroundColor: secondaryColor,
          borderRadius: 20,
          barThickness: 8,
        },
        {
          label: "Task B",
          data: generateRandomData(),
          backgroundColor: primaryColor,
          borderRadius: 20,
          barThickness: 8,
        },
        {
          label: "Task C",
          data: generateRandomData(),
          backgroundColor: mediumBlue,
          borderRadius: 20,
          barThickness: 8,
        },
      ],
    }),
    [],
  );

  useEffect(() => {
    console.log("Updating data for month:", currentDate.getMonth());
  }, [currentDate, initialChartData]);

  const handleDocumentChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
  };

  const handleRemoveFile = (index) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  const handleEditImageUpload = (file) => {
    setEditProfilePicture(file);
  };

  const handleEditDocumentChange = (event) => {
    const files = Array.from(event.target.files);
    setEditSelectedFiles((prevFiles) => [...prevFiles, ...files]);
  };

  const handleEditRemoveFile = (index) => {
    setEditSelectedFiles((prevFiles) =>
      prevFiles.filter((_, i) => i !== index),
    );
  };

  return (
    <Layout>
      <div className="mainWrapper">
        <Row>
          <Col md={7} className="border-right">
            <BackBtn />
            <div className="projectActions d_flex ">
              <Link to="/project-management" className="actionBtn mr-3">
                <img src={images.action2} alt="Edit Project" />
              </Link>
              <Link to="/messages" className="actionBtn">
                <img src={images.action3} alt="Messages" />
              </Link>
            </div>
            <h3 className="heading2">Project 1</h3>
            <p className="para">
              Fermentum hendrerit odio magnis consequat eleifend diam, vel
              pharetra primis varius, dignissim sagittis vehicula id laoreet.
              Lectus pulvinar et bibendum habitasse odio nulla conubia posuere.
            </p>
            <h3 className="heading2 my-2">Client</h3>
            <div className="d_flex allClients mb-4">
              <PersonCard
                image={images.person4}
                name="Sarah Khan"
                designation="UI/UX Designer"
                showButton={true}
                buttonText="Create Invoice"
                showDelete={false}
                buttonRoute="/create-invoice"
              />
            </div>
            <h3 className="heading2 my-2">Employee</h3>
            <div className="d_flex allClients">
              <PersonCard
                image={images.person2}
                name="Sarah Khan"
                designation="UI/UX Designer"
                showButton={false}
                buttonText="Contact"
              />
              <PersonCard
                image={images.person3}
                name="Sarah Khan"
                designation="UI/UX Designer"
                showButton={false}
                buttonText="Contact"
              />
              <PersonCard
                image={images.person3}
                name="Sarah Khan"
                designation="UI/UX Designer"
                showButton={false}
                buttonText="Contact"
              />
            </div>
            <h3 className="heading2 my-3">Reports & Evidence</h3>
            <div className="d_flex allClients">
              <button
                type="button"
                className="evidenceCard d_flex flex-column alignItemsCenter justifyContentCenter"
                onClick={() => setShowEditModal(true)}
              >
                Engineer Approved Reports
              </button>
              <button
                type="button"
                className="evidenceCard d_flex flex-column alignItemsCenter justifyContentCenter"
                onClick={() => setShowEditModal(true)}
              >
                Field Inspector Reports
              </button>
              <button
                type="button"
                className="evidenceCard d_flex flex-column alignItemsCenter justifyContentCenter"
                onClick={() => setShowEditModal(true)}
              >
                QA Reviewed Reports
              </button>
              <button
                type="button"
                className="evidenceCard d_flex flex-column alignItemsCenter justifyContentCenter"
                onClick={() => setShowEditModal(true)}
              >
                Evidence Library
              </button>
            </div>
          </Col>
          <Col md={5} className="pl-4 border-left">
            <div className="d_flexBetween">
              <h3 className="heading2 my-2">Tasks</h3>
            </div>
            <TaskCard
              isCompleted={true}
              isProject={true}
              title="Inspection 1"
              description="Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis.."
              route="/history-task-details"
            />
            <TaskCard
              isCompleted={true}
              isProject={true}
              title="Inspection 2"
              description="Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis.."
              route="/history-task-details"
            />
            <TaskCard
              isCompleted={true}
              isProject={true}
              title="Inspection 3"
              description="Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis.."
              route="/history-task-details"
            />
          </Col>
        </Row>
        <GlobalModal
          show={showModal}
          onHide={() => setShowModal(false)}
          showHeader={true}
          heading="Assign Task"
        >
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="taskCheck"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person1} alt="Task" />
              <p className="name">Task Alpha</p>
            </label>

            <Form.Check type="checkbox" id="taskCheck" className="checkInput" />
          </div>
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="taskCheck2"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person2} alt="Task" />
              <p className="name">Task Beta</p>
            </label>

            <Form.Check
              type="checkbox"
              id="taskCheck2"
              className="checkInput"
            />
          </div>
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="taskCheck3"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person3} alt="Task" />
              <p className="name">Task Gamma</p>
            </label>

            <Form.Check
              type="checkbox"
              id="taskCheck3"
              className="checkInput"
            />
          </div>
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="taskCheck4"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person4} alt="Task" />
              <p className="name">Task Delta</p>
            </label>

            <Form.Check
              type="checkbox"
              id="taskCheck4"
              className="checkInput"
            />
          </div>
          <GlobalBtn
            text="Assign"
            route="/history-details"
            onClick={() => {
              setShowModal(false);
            }}
          />
        </GlobalModal>
        <GlobalModal
          show={showTaskModal}
          onHide={() => setShowTaskModal(false)}
          showHeader={true}
          heading={"Create New Task"}
        >
          <div>
            <Form>
              <Row>
                <Col md={12}>
                  <Form.Group className="loginField mb-3" controlId="taskTitle">
                    <Form.Label>Task Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter task name"
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="taskDescription"
                  >
                    <Form.Label>Time</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter task time"
                      value={taskTime}
                      onChange={(e) => setTaskDeadline(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="taskDeadline"
                  >
                    <Form.Label>Deadline</Form.Label>
                    <Form.Control
                      type="date"
                      value={taskDeadline}
                      onChange={(e) => setTaskDeadline(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group className="loginField mb-3" controlId="priority">
                    <Form.Label>Priority</Form.Label>
                    <Form.Select
                      style={{
                        backgroundImage: `url(${images.arrow_drop_down})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 10px center",
                        backgroundSize: "12px",
                        paddingRight: "40px",
                      }}
                    >
                      <option value="">Select Priority</option>
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="assignProject"
                  >
                    <Form.Label>Assign to Project</Form.Label>
                    <Form.Select
                      style={{
                        backgroundImage: `url(${images.arrow_drop_down})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 10px center",
                        backgroundSize: "12px",
                        paddingRight: "40px",
                      }}
                    >
                      <option value="">Select Project</option>
                      <option value="project-alpha">Project Alpha</option>
                      <option value="project-beta">Project Beta</option>
                      <option value="project-gamma">Project Gamma</option>
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="taskDescription"
                  >
                    <Form.Label>Description</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      placeholder="Enter task description"
                      value={taskDescription}
                      onChange={(e) => setTaskDescription(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group className="inputField mb-3">
                    <div className="mediaUpload upload-box">
                      <label htmlFor="document-upload" className="upload-icon">
                        <svg
                          width="40"
                          height="60"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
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
                </Col>
                <Col md={12}>
                  <button
                    type="button"
                    className="cta"
                    onClick={() => setShowTaskModal(false)}
                  >
                    Create Task
                  </button>
                </Col>
              </Row>
            </Form>
          </div>
        </GlobalModal>
        <GlobalModal
          show={showEditModal}
          onHide={() => setShowEditModal(false)}
          showHeader={true}
          heading="Edit History Entry"
        >
          <div>
            <div className="profile-container">
              <div className="profile-img-main">
                <button
                  type="button"
                  className="imageUpload"
                  onClick={() =>
                    document.getElementById("editFileInput")?.click()
                  }
                >
                  <img src={images.upload} alt="Upload Icon" />
                </button>

                <div className="profileUploaded">
                  <img
                    src={
                      editSelectedImage ||
                      (editProfilePicture
                        ? URL.createObjectURL(editProfilePicture)
                        : images.certificate)
                    }
                    alt="Profile"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                {/* Hidden file input */}
                <input
                  type="file"
                  id="editFileInput"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleEditImageUpload(e.target.files[0]);
                      setEditSelectedImage(
                        URL.createObjectURL(e.target.files[0]),
                      ); // Show preview
                    }
                  }}
                />
              </div>
            </div>
            <Form>
              <Row>
                <Col md={6}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="editFullName"
                  >
                    <Form.Label>Name:</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter name"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="loginField mb-3" controlId="editDate">
                    <Form.Label>Date:</Form.Label>
                    <Form.Control
                      type="date"
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                    />
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="editDescription"
                  >
                    <Form.Label>Description:</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      placeholder="Enter description"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                    />
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="editStatus"
                  >
                    <Form.Label>Status:</Form.Label>
                    <Form.Select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      style={{
                        backgroundImage: `url(${images.arrow_drop_down})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 10px center",
                        backgroundSize: "16px",
                        paddingRight: "40px",
                      }}
                    >
                      <option value="Completed">Completed</option>
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group className="inputField mb-3">
                    <div className="mediaUpload upload-box">
                      <label
                        htmlFor="editDocument-upload"
                        className="upload-icon"
                      >
                        <svg
                          width="40"
                          height="60"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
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
                        onChange={handleEditDocumentChange}
                        className="d-none"
                        id="editDocument-upload"
                      />
                    </div>
                    <div className="preview-wrapper">
                      {editSelectedFiles.map((file, index) => (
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
                            onClick={() => handleEditRemoveFile(index)}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <button
                    type="button"
                    className="cta"
                    onClick={() => setShowEditModal(false)}
                  >
                    Save Updates
                  </button>
                </Col>
              </Row>
            </Form>
          </div>
        </GlobalModal>
      </div>
    </Layout>
  );
};

export default HistoryDetails;
