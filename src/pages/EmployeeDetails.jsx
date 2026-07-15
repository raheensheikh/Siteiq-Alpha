import React, { useState, useEffect, useMemo } from "react";
import Layout from "../components/Layout";
import BackBtn from "../components/BackBtn";
import { images } from "../assets/images";
import { Row, Col, Form, Button } from "react-bootstrap";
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
import { Bar } from "react-chartjs-2";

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

const statsData = [
  { title: "Total Projects", stat: 123 },
  { title: "Completed Projects", stat: 113 },
  { title: "Total Tasks", stat: 175 },
  { title: "Completed Tasks", stat: 145 },
];

const StatCard = ({ title, stat }) => {
  return (
    <div className="statCard">
      <h6 className="statTitle">{title}</h6>
      <h3 className="statNumber">{stat}</h3>
    </div>
  );
};
const generateRandomData = () => {
  return Array.from({ length: 7 }, () => Math.floor(Math.random() * 90) + 20);
};
const EmployeeDetails = () => {
  const [showModal, setShowModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDeadline, setTaskDeadline] = useState("");
  const [taskTime] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editName, setEditName] = useState("John Smith");
  const [editEmail, setEditEmail] = useState("john.smith@email.com");
  const [editDesignation, setEditDesignation] = useState("Software Engineer");
  const [editEmployee, setEditEmployee] = useState("");
  const editEmployeesCategory = {
    contractor: ["Ali Khan", "Sara Ahmed"],
    engineer: ["Bilal Raza", "Nadia Khan"],
    architect: ["Ahmed Malik", "Zara Ali"],
    consultant: ["John Smith", "Emily Davis"],
    manager: ["Robert Brown", "Lisa Wilson"],
  };
  const [editExpiration, setEditExpiration] = useState("2026-01-01");
  const [editExpertise, setEditExpertise] = useState("");
  const [editQualification, setEditQualification] = useState("");
  const [editSelectedImage, setEditSelectedImage] = useState(null);
  const [editProfilePicture, setEditProfilePicture] = useState(null);
  const [editSelectedFiles, setEditSelectedFiles] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const primaryColor = "#1B4471";
  const secondaryColor = "#8FBBE5";
  const mediumBlue = "#317EC6";
  const cardBg = "#FFFFFF";

  const initialChartData = useMemo(
    () => ({
      labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fir", "Sat"],
      datasets: [
        {
          label: "Team A",
          data: generateRandomData(),
          backgroundColor: secondaryColor,
          borderRadius: 20,
          barThickness: 8,
        },
        {
          label: "Team B",
          data: generateRandomData(),
          backgroundColor: primaryColor,
          borderRadius: 20,
          barThickness: 8,
        },
        {
          label: "Team C",
          data: generateRandomData(),
          backgroundColor: mediumBlue,
          borderRadius: 20,
          barThickness: 8,
        },
      ],
    }),
    [],
  );

  const [teamPerfData, setTeamPerfData] = useState(initialChartData);

  useEffect(() => {
    console.log("Updating data for month:", currentDate.getMonth());
    setTeamPerfData({
      ...initialChartData,
      datasets: [
        { ...initialChartData.datasets[0], data: generateRandomData() },
        { ...initialChartData.datasets[1], data: generateRandomData() },
        { ...initialChartData.datasets[2], data: generateRandomData() },
      ],
    });
  }, [currentDate, initialChartData]);

  const teamPerfOptions = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: {
        min: 10,
        max: 120,
        ticks: { stepSize: 10, color: "#191919" },
        grid: { color: "#1B4471", drawBorder: false },
      },
      y: {
        grid: { display: false, drawBorder: false },
        ticks: { color: "#333", font: { weight: "normal", size: 14 } },
      },
    },
    categoryPercentage: 0.6,
    barPercentage: 0.8,
  };

  const handlePreviousMonth = () => {
    setCurrentDate((prevDate) => {
      const newDate = new Date(prevDate);
      newDate.setMonth(newDate.getMonth() - 1);
      return newDate;
    });
  };

  const handleNextMonth = () => {
    setCurrentDate((prevDate) => {
      const newDate = new Date(prevDate);
      newDate.setMonth(newDate.getMonth() + 1);
      return newDate;
    });
  };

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
          <Col md={7} className="border-right mb-3">
            <BackBtn />
            <Row>
              <div className="d_flex actionButtons mb-2">
                <button className="deleteButton">
                  <img src={images.deleteIcon} alt="Delete Employee" />
                </button>
                <button
                  className="deleteButton"
                  onClick={() => setShowEditModal(true)}
                >
                  <img src={images.action2} alt="Edit Employee" />
                </button>
              </div>
              <Col lg={9} md={12}>
                <div className="d_flex employeeDetailsLeft">
                  <div className="text-center employeeImageMain">
                    <div>
                      <img src={images.person1} alt="Employee" />
                    </div>
                    <h6>John Smith</h6>
                  </div>
                  <div className="employeeDetailsInfoMain">
                    <div>
                      <h6>Email Address:</h6>
                      <p>john.smith@email.com</p>
                    </div>
                    <div>
                      <h6>Password:</h6>
                      <p>abcd4524574</p>
                    </div>
                    <div>
                      <h6>Designation:</h6>
                      <p>john.smith@email.com</p>
                    </div>
                    {/* <div>
                      <h6>Exp Date: 01/01/2026</h6>
                      <img src={images.certificate} alt="Certificate" />
                    </div> */}
                  </div>
                </div>
                <div className="d_flex employeeDetailsLeft mt-2">
                  <div className="subDetails">
                    <h6>Expertise:</h6>
                    <span className="expertiseBadge">Structural Engineer</span>
                    <span className="expertiseBadge">Safety Inspection</span>
                    <span className="expertiseBadge">Cement Inspection</span>
                  </div>
                </div>
                <div className=" employeeDetailsLeft mt-2">
                  <div className="d_flexBetween mb-2">
                    <h6>Qualification:</h6>
                    <h6>Exp Date:</h6>
                  </div>
                  <div className="subDetails qualificationDetails">
                    <div>
                      <span className="expDate">01-02-2026</span>
                      <span className="expertiseBadge">
                       CROSQ Commercial Energy Inspector/Plans Examiner w/ASHRAE 90_ 1
                      </span>
                    </div>
                    <div>
                      <span className="expDate">01-02-2026</span>
                      <span className="expertiseBadge">CROSQ Commercial Energy Inspector/Plans Examiner w/ASHRAE 90_ 1</span>
                    </div>
                    <div>
                      <span className="expDate">01-02-2026</span>
                      <span className="expertiseBadge">CROSQ Commercial Energy Inspector/Plans Examiner w/ASHRAE 90_ 1</span>
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: "20px" }}>
                  <div
                    style={{
                      backgroundColor: cardBg,
                      borderRadius: "20px",
                      padding: "25px",
                      height: "380px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                    }}
                  >
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <Button
                        variant="link"
                        onClick={handlePreviousMonth}
                        style={{
                          textDecoration: "none",
                          fontSize: "24px",
                          color: "#333",
                        }}
                      >
                        &lt;
                      </Button>
                      <h5
                        style={{
                          color: "#1B4471",
                          fontWeight: "bold",
                          margin: 0,
                        }}
                      >
                        {currentDate.toLocaleString("default", {
                          month: "long",
                          year: "numeric",
                        })}
                      </h5>
                      <Button
                        variant="link"
                        onClick={handleNextMonth}
                        style={{
                          textDecoration: "none",
                          fontSize: "24px",
                          color: "#333",
                        }}
                      >
                        &gt;
                      </Button>
                    </div>
                    <div style={{ height: "280px" }}>
                      <Bar data={teamPerfData} options={teamPerfOptions} />
                    </div>
                  </div>
                </div>
              </Col>
              <Col xs={12} lg={3} className="text-center">
                <div className="employeeDetailsRight">
                  <div className="statsMain mt-4">
                    {statsData.map((data, index) => (
                      <StatCard
                        key={index}
                        title={data.title}
                        stat={data.stat}
                      />
                    ))}
                  </div>
                </div>
              </Col>
            </Row>
          </Col>
          <Col md={5} className="pl-4 border-left mb-3">
            <div className="d_flexBetween">
              <h3 className="heading2 my-2">Projects</h3>
            </div>
            <TaskCard
              isCompleted={true}
              isProject={true}
              title="Project 1"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/project-details"
            />
            <TaskCard
              isCompleted={false}
              isProject={true}
              title="Project 2"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              progress={40}
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/project-details"
            />
            <TaskCard
              isCompleted={false}
              isProject={true}
              title="Project 3"
              time="9:00am"
              progress={60}
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/project-details"
            />
            <TaskCard
              isCompleted={false}
              isProject={true}
              title="Project 4"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/project-details"
              progress={50}
            />
          </Col>
        </Row>
        <GlobalModal
          show={showModal}
          onHide={() => setShowModal(false)}
          showHeader={true}
          heading="Assign Project"
        >
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="projectCheck"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person1} alt="Project" />
              <p className="name">Project Alpha</p>
            </label>

            <Form.Check
              type="checkbox"
              id="projectCheck"
              className="checkInput"
            />
          </div>
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="projectCheck2"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person2} alt="Project" />
              <p className="name">Project Beta</p>
            </label>

            <Form.Check
              type="checkbox"
              id="projectCheck2"
              className="checkInput"
            />
          </div>
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="projectCheck3"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person3} alt="Project" />
              <p className="name">Project Gamma</p>
            </label>

            <Form.Check
              type="checkbox"
              id="projectCheck3"
              className="checkInput"
            />
          </div>
          <div className="employeeSelect d_flexBetween mb-3">
            <label
              htmlFor="projectCheck4"
              className="employeeImage d_flex alignItemsCenter"
            >
              <img src={images.person4} alt="Project" />
              <p className="name">Project Delta</p>
            </label>

            <Form.Check
              type="checkbox"
              id="projectCheck4"
              className="checkInput"
            />
          </div>
          <GlobalBtn
            text="Assign"
            route="/employee-details"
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
          heading="Edit Employee"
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
                        : images.person1)
                    }
                    alt="Profile"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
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
                      );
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
                    <Form.Label>Full Name:</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter full name"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="editEmailAddress"
                  >
                    <Form.Label>Email Address:</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter email address"
                      value={editEmail}
                      onChange={(e) => setEditEmail(e.target.value)}
                    />
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="editDesignation"
                  >
                    <Form.Label>Designation:</Form.Label>
                    <Form.Select
                      value={editDesignation}
                      onChange={(e) => {
                        setEditDesignation(e.target.value);
                        setEditEmployee("");
                      }}
                      style={{
                        backgroundImage: `url(${images.arrow_drop_down})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 10px center",
                        backgroundSize: "16px",
                        paddingRight: "40px",
                      }}
                    >
                      <option value="">Select Designation</option>
                      <option value="contractor">Contractor</option>
                      <option value="engineer">Engineer</option>
                      <option value="architect">Architect</option>
                      <option value="consultant">Consultant</option>
                    </Form.Select>
                    {editDesignation &&
                      editEmployeesCategory[editDesignation] && (
                        <Form.Select
                          value={editEmployee}
                          onChange={(e) => setEditEmployee(e.target.value)}
                          style={{
                            backgroundImage: `url(${images.arrow_drop_down})`,
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "right 10px center",
                            backgroundSize: "16px",
                            paddingRight: "40px",
                            marginTop: "10px",
                          }}
                        >
                          <option value="">Select Employee</option>
                          {editEmployeesCategory[editDesignation]?.map(
                            (emp) => (
                              <option key={emp} value={emp}>
                                {emp}
                              </option>
                            ),
                          )}
                        </Form.Select>
                      )}
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="editExpertise"
                  >
                    <Form.Label>Expertise:</Form.Label>
                    <Form.Select
                      value={editExpertise}
                      onChange={(e) => setEditExpertise(e.target.value)}
                      style={{
                        backgroundImage: `url(${images.arrow_drop_down})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 10px center",
                        backgroundSize: "16px",
                        paddingRight: "40px",
                      }}
                    >
                      <option value="">Select Expertise</option>
                      <option value="structural-engineering">
                        Structural Engineering
                      </option>
                      <option value="electrical-engineering">
                        Electrical Engineering
                      </option>
                      <option value="mechanical-engineering">
                        Mechanical Engineering
                      </option>
                      <option value="civil-engineering">
                        Civil Engineering
                      </option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={12}>
                  <Form.Group
                    className="loginField mb-3"
                    controlId="editQualification"
                  >
                    <Form.Label>Qualification:</Form.Label>
                    <Form.Select
                      value={editQualification}
                      onChange={(e) => setEditQualification(e.target.value)}
                      style={{
                        backgroundImage: `url(${images.arrow_drop_down})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 10px center",
                        backgroundSize: "16px",
                        paddingRight: "40px",
                      }}
                    >
                      <option value="">Select Qualifications</option>
                      <option value="structural-engineering">
                        Structural Engineering
                      </option>
                      <option value="electrical-engineering">
                        Electrical Engineering
                      </option>
                      <option value="mechanical-engineering">
                        Mechanical Engineering
                      </option>
                      <option value="civil-engineering">
                        Civil Engineering
                      </option>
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
                  <Form.Group
                    className="loginField mb-3"
                    controlId="editExpirationDate"
                  >
                    <Form.Label>Expiration:</Form.Label>
                    <Form.Control
                      type="date"
                      value={editExpiration}
                      onChange={(e) => setEditExpiration(e.target.value)}
                    />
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

export default EmployeeDetails;
