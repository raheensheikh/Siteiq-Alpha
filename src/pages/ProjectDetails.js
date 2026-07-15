import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import BackBtn from "../components/BackBtn";
import { images } from "../assets/images";
import { Link, useNavigate } from "react-router-dom";
import { Row, Col, Form } from "react-bootstrap";
import PersonCard from "../components/PersonCard";
import TaskCard from "../components/TaskCard";
import GlobalModal from "../components/GlobalModal";
import GlobalBtn from "../components/GlobalBtn";

const ProjectDetails = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDeadline, setTaskDeadline] = useState("");
  const [taskTime, setTaskTime] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);

  // const handleImageUpload = (file) => {
  //   setProfilePicture(file);
  // };

  const handleDocumentChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
  };

  const handleRemoveFile = (index) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  return (
    <Layout>
      <div className="mainWrapper">
        <Row>
          <Col md={7} className="border-right">
            <BackBtn />
            <div className="projectActions d_flex ">
              <Link to="/documents" className="actionBtn mr-3">
                <img src={images.action1} alt="Edit Project" />
              </Link>
              <Link to="" className="actionBtn mr-3">
                <img src={images.action2} alt="Edit Project" />
              </Link>
              <Link to="/messages" className="actionBtn">
                <img src={images.action3} alt="Edit Project" />
              </Link>
            </div>
            <h3 className="heading2">Project Details</h3>
            <p className="para">
              Fermentum hendrerit odio magnis consequat eleifend diam, vel
              pharetra primis varius, dignissim sagittis vehicula id laoreet.
              Lectus pulvinar et bibendum habitasse odio nulla conubia posuere.
            </p>
            <h3 className="heading2 my-2">Client</h3>
            <div className="d_flex allClients mb-4">
              <PersonCard
                image={images.person1}
                name="Sarah Khan"
                designation="UI/UX Designer"
                showButton={true}
                buttonText="Create Invoice"
                showDelete={true}
                buttonRoute="/create-invoice"
              />
            </div>
            <div className="d_flexBetween">
              <h3 className="heading2 my-2">Employee</h3>
              <button
                className="link"
                onClick={() => setShowModal(true)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                + Add Employee
              </button>
            </div>
            <div className="d_flex allClients">
              <PersonCard
                image={images.person2}
                name="Sarah Khan"
                designation="UI/UX Designer"
                showButton={false}
                buttonText="Contact"
                showDelete={true}
              />
              <PersonCard
                image={images.person3}
                name="Sarah Khan"
                designation="UI/UX Designer"
                showButton={false}
                buttonText="Contact"
                showDelete={true}
              />
              <PersonCard
                image={images.person3}
                name="Sarah Khan"
                designation="UI/UX Designer"
                showButton={false}
                buttonText="Contact"
                showDelete={true}
              />
            </div>
          </Col>
          <Col md={5} className="pl-4 border-left">
            <div className="d_flexBetween">
              <h3 className="heading2 my-2">Tasks</h3>
              <button
                className="link"
                onClick={() => setShowTaskModal(true)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Create New Task
              </button>
            </div>
            <TaskCard
              isCompleted={true}
              taskNumber={1}
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details"
            />
            <TaskCard
              isCompleted={false}
              taskNumber={2}
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details"
            />
            <TaskCard
              isCompleted={false}
              taskNumber={3}
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details"
            />
            <TaskCard
              isCompleted={false}
              taskNumber={4}
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details"
            />
          </Col>
        </Row>
        <GlobalModal
          show={showModal}
          onHide={() => setShowModal(false)}
          showHeader={true}
          heading="Add New Employee"
        >
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="employeeCheck"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person1} alt="Person" />
              <p className="name">Jhon</p>
            </label>

            <Form.Check
              type="checkbox"
              id="employeeCheck"
              className="checkInput"
            />
          </div>
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="employeeCheck2"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person2} alt="Person" />
              <p className="name">Jhon</p>
            </label>

            <Form.Check
              type="checkbox"
              id="employeeCheck2"
              className="checkInput"
            />
          </div>
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="employeeCheck3"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person3} alt="Person" />
              <p className="name">Jhon</p>
            </label>

            <Form.Check
              type="checkbox"
              id="employeeCheck3"
              className="checkInput"
            />
          </div>
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="employeeCheck4"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person4} alt="Person" />
              <p className="name">Jhon</p>
            </label>

            <Form.Check
              type="checkbox"
              id="employeeCheck4"
              className="checkInput"
            />
          </div>
          <GlobalBtn
            text="Add"
            route="/project-details"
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
                      <option value="">Select Designation</option>
                      <option value="software-engineer">
                        Software Engineer
                      </option>
                      <option value="senior-software-engineer">
                        Senior Software Engineer
                      </option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="addEmployee"
                  >
                    <Form.Label>Add Employee</Form.Label>
                    <Form.Select
                      style={{
                        backgroundImage: `url(${images.arrow_drop_down})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 10px center",
                        backgroundSize: "12px",
                        paddingRight: "40px",
                      }}
                    >
                      <option value="">Select Designation</option>
                      <option value="software-engineer">
                        Software Engineer
                      </option>
                      <option value="senior-software-engineer">
                        Senior Software Engineer
                      </option>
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
                    {/* <Form.Label>
                                        Upload Documents
                                      </Form.Label> */}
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
      </div>
    </Layout>
  );
};

export default ProjectDetails;
