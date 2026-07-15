import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import BackBtn from "../components/BackBtn";
import { Col, Form, Row } from "react-bootstrap";
import GlobalBtn from "../components/GlobalBtn";
import GlobalModal from "../components/GlobalModal";
import { images } from "../assets/images";
import PersonCard from "../components/PersonCard";

const TaskDetails = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDeadline, setTaskDeadline] = useState("");
  const [taskTime, setTaskTime] = useState("");
  const [showTaskModal, setShowTaskModal] = useState(false);

  const handleDocumentChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
  };
  const handleRemoveFile = (index) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  return (
    <Layout>
      <Row>
        <Col md={10} lg={8}>
          <div className="mainWrapper taskDetailsWrapper">
            <BackBtn />
            <h3 className="heading2 my-3">Task 1</h3>
            <p className="para">
              Fermentum hendrerit odio magnis consequat eleifend diam, vel
              pharetra primis varius, dignissim sagittis vehicula id laoreet.
              Lectus pulvinar et bibendum habitasse odio nulla conubia posuere.
            </p>
            <div className="taskDetailsInfo my-2">
              <div className="d_flex">
                <h5 className="heading2">Priority :</h5>
                <span className="heading2">High</span>
              </div>
              <div className="d_flex">
                <h5 className="heading2">Deadline :</h5>
                <span className="heading2">Monday Oct 05, 2023</span>
              </div>
              <div className="d_flex">
                <h5 className="heading2">Time :</h5>
                <span className="heading2">9 PM</span>
              </div>
            </div>
            <div className="d_flexBetween mt-3">
              <h3 className="heading2 my-3">Employee</h3>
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
            <div className="d_flex mt-3">
              <GlobalBtn
                text="Edit Task"
                onClick={() => setShowEditModal(true)}
              />
              <GlobalBtn
                text="Delete Task"
                onClick={() => navigate("/project-details")}
              />
            </div>
          </div>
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
        show={showEditModal}
        onHide={() => setShowEditModal(false)}
        showHeader={true}
        heading="Edit Task"
      >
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
              <Form.Group className="loginField mb-3" controlId="taskDeadline">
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
                  <option value="software-engineer">Software Engineer</option>
                  <option value="senior-software-engineer">
                    Senior Software Engineer
                  </option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group className="loginField mb-3" controlId="addEmployee">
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
                  <option value="software-engineer">Software Engineer</option>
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
              <GlobalBtn
                text="Save Updates"
                onClick={() => {
                  setShowEditModal(false);
                }}
              />
            </Col>
          </Row>
        </Form>
      </GlobalModal>
    </Layout>
  );
};

export default TaskDetails;
