import React, { useState } from "react";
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
  const roleEmployeeOptions = [
    {
      id: "field-inspector",
      label: "Field Inspector",
      employees: [
        { id: "william", name: "William", image: images.person1 },
        { id: "john-smith", name: "John Smith", image: images.person2 },
        { id: "daniel-jones", name: "Daniel Jones", image: images.person3 },
      ],
    },
    {
      id: "engineer",
      label: "Engineer",
      employees: [
        { id: "emma-johnson", name: "Emma Johnson", image: images.person4 },
        { id: "bilal-raza", name: "Bilal Raza", image: images.person2 },
      ],
    },
    {
      id: "quality-assurance",
      label: "Quality Assurance",
      employees: [
        { id: "nadia-khan", name: "Nadia Khan", image: images.person3 },
        { id: "sarah-ahmed", name: "Sarah Ahmed", image: images.person1 },
      ],
    },
  ];

  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showStakeholderModal, setShowStakeholderModal] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDeadline, setTaskDeadline] = useState("");
  const [taskTime] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);

  const [openRoleId, setOpenRoleId] = useState("field-inspector");
  const [selectedRoleEmployees, setSelectedRoleEmployees] = useState({
    "field-inspector": [],
    engineer: [],
    "quality-assurance": [],
  });


  const handleEmployeeSelect = (roleId, employeeId) => {
    setSelectedRoleEmployees((currentSelections) => {
      const roleSelections = currentSelections[roleId] || [];
      const alreadySelected = roleSelections.includes(employeeId);

      return {
        ...currentSelections,
        [roleId]: alreadySelected
          ? roleSelections.filter((id) => id !== employeeId)
          : [...roleSelections, employeeId],
      };
    });
  };
  const handleDocumentChange = (event) => {
    const files = Array.from(event.target.files);
    setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
  };

  const handleRemoveFile = (index) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };
  const [category, setCategory] = useState("");
  const [employee, setEmployee] = useState("");

  const employeesCategory = {
    contractor: ["Ali Khan", "Sara Ahmed"],
    engineer: ["Bilal Raza", "Nadia Khan"],
    architect: ["Ahmed Malik", "Zara Ali"],
    other: ["Employee 1", "Employee 2"],
  };
  const employees = [
    {
      image: images.person2,
      name: "Sarah Khan",
      designation: "UI/UX Designer",
    },
    {
      image: images.person3,
      name: "Sarah Khan",
      designation: "UI/UX Designer",
    },
    {
      image: images.person3,
      name: "Sarah Khan",
      designation: "UI/UX Designer",
    },
  ];

  const stakeholders = [
    {
      id: 1,
      title: "Contractor",
      initials: "UI",
    },
  ];

  const appointments = [
    {
      id: 1,
      title: "Client",
      name: "John Smith",
      role: "Owner",
      request: "Requested Inspection: Structural Steel - High Strength Bolting",
      details: "Fermentum hendrerit odio magnis consequat eleifend diam.",
      date: "Oct 05, 2023",
    },
  ];

  return (
    <Layout>
      <div className="mainWrapper project-details-page">
        <Row>
          <Col md={7} className="border-right mb-3 project-details-main-col">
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
                onClick={() => navigate("/create-invoice")}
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
              {employees.map((employee, index) => (
                <PersonCard
                  key={`${employee.name}-${index}`}
                  image={employee.image}
                  name={employee.name}
                  designation={employee.designation}
                  showButton={false}
                  buttonText="Contact"
                  showDelete={true}
                />
              ))}
            </div>

            <div className="project-details-section-head mb-2">
              <h3 className="heading2 my-2">Stakeholder</h3>
              <button
                type="button"
                className="link project-inline-link"
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
                onClick={() => setShowStakeholderModal(true)}
              >
                +Add Stakeholder
              </button>
            </div>
            <Row>
              <Col md={6} sm={6} xs={12}>
                <div className=" mb-3">
                  {stakeholders.map((stakeholder) => (
                    <div key={stakeholder.id} className="stakeholderCard">
                      <div className="stakeholderCard-header">
                        <h4>{stakeholder.title}</h4>
                        <div className="stakeholderCard-actions">
                          <button
                            type="button"
                            className="stakeholderCard-icon"
                          >
                            <img
                              src={images.deleteIcon}
                              alt="Delete stakeholder"
                            />
                          </button>
                          <button
                            type="button"
                            className="stakeholderCard-icon"
                          >
                            <img src={images.action2} alt="Edit stakeholder" />
                          </button>
                        </div>
                      </div>

                      <div className="stakeholderAvatar">
                        <span>{stakeholder.initials}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Col>
            </Row>

            <h3 className="heading2 my-2">Appointments</h3>
            <Row>
              <Col md={6} sm={6} xs={12}>
                <div className="">
                  {appointments.map((appointment) => (
                    <div key={appointment.id} className="appointmentCard">
                      <div className="appointmentCard-header">
                        <h4>{appointment.title}</h4>
                      </div>

                      <div className="appointmentCard-top">
                        <div className="appointmentProfile">
                          <img src={images.person2} alt={appointment.name} />
                          <div>
                            <h5>{appointment.name}</h5>
                            <span>{appointment.role}</span>
                          </div>
                        </div>

                        <div className="appointmentActions">
                          <button
                            type="button"
                            className="appointmentBtn is-accept"
                          >
                            Accept
                          </button>
                          <button
                            type="button"
                            className="appointmentBtn is-reject"
                          >
                            Reject
                          </button>
                        </div>
                      </div>

                      <div className="appointmentBody">
                        <div className="appointmentMetaBlock">
                          <p>{appointment.request}</p>
                        </div>
                        <div className="appointmentMetaBlock">
                          <h6>Details</h6>
                          <p>{appointment.details}</p>
                        </div>
                        <div className="appointmentMetaBlock">
                          <h6>Date</h6>
                          <p>{appointment.date}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Col>
            </Row>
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
              title="Task 1"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details-2"
            />
            <TaskCard
              isCompleted={false}
              title="Task 2"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details-2"
            />
            <TaskCard
              isCompleted={false}
              title="Task 3"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details-2"
            />
            <TaskCard
              isCompleted={false}
              title="Task 4"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details-2"
            />
          </Col>
        </Row>
        <GlobalModal
          show={showModal}
          onHide={() => setShowModal(false)}
          showHeader={true}
          heading="Add New Employee"
        >
          <div className="taskEmployeeModal">
            {roleEmployeeOptions.map((role) => {
              const isOpen = openRoleId === role.id;

              return (
                <div
                  key={role.id}
                  className={`taskEmployeeDropdown ${isOpen ? "is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="taskEmployeeDropdownTrigger"
                    onClick={() =>
                      setOpenRoleId((currentRoleId) =>
                        currentRoleId === role.id ? "" : role.id,
                      )
                    }
                  >
                    <span>{role.label}</span>
                    <img src={images.arrow_drop_down} alt="Toggle employees" />
                  </button>

                  {isOpen ? (
                    <div className="taskEmployeeDropdownBody">
                      {role.employees.map((employeeOption) => {
                        const inputId = `${role.id}-${employeeOption.id}`;

                        return (
                          <div
                            key={employeeOption.id}
                            className="employeeSelect taskEmployeeSelect"
                          >
                            <label
                              htmlFor={inputId}
                              className="employeeImage d_flex alignItemsCenter"
                            >
                              <img
                                src={employeeOption.image}
                                alt={employeeOption.name}
                              />
                              <p className="name">{employeeOption.name}</p>
                            </label>

                            <Form.Check
                              type="checkbox"
                              id={inputId}
                              className="checkInput taskEmployeeCheck"
                              checked={selectedRoleEmployees[role.id]?.includes(
                                employeeOption.id,
                              )}
                              onChange={() =>
                                handleEmployeeSelect(role.id, employeeOption.id)
                              }
                            />
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
          <GlobalBtn
            text="Add"
            onClick={() => {
              console.log("Selected employees", selectedRoleEmployees);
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
                    <Form.Label>Assign Field Inspector</Form.Label>

                    {/* Category Dropdown */}
                    <Form.Select
                      value={category}
                      onChange={(e) => {
                        setCategory(e.target.value);
                        setEmployee("");
                      }}
                      style={{
                        backgroundImage: `url(${images.arrow_drop_down})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "right 10px center",
                        backgroundSize: "12px",
                        paddingRight: "40px",
                        marginBottom: "15px",
                      }}
                    >
                      <option value="">Select Category</option>
                      <option value="contractor">Contractor</option>
                      <option value="engineer">Engineers</option>
                      <option value="architect">Architect</option>
                      <option value="other">Other</option>
                    </Form.Select>

                    {category && (
                      <Form.Select
                        value={employeesCategory}
                        onChange={(e) => setEmployee(e.target.value)}
                        style={{
                          backgroundImage: `url(${images.arrow_drop_down})`,
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 10px center",
                          backgroundSize: "12px",
                          paddingRight: "40px",
                        }}
                      >
                        <option value="">Select Employee</option>
                        {employeesCategory[category].map((emp) => (
                          <option key={emp} value={emp}>
                            {emp}
                          </option>
                        ))}
                      </Form.Select>
                    )}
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
          show={showStakeholderModal}
          onHide={() => setShowStakeholderModal(false)}
          heading="Add Stakeholder"
        >
          <Form>
            <Form.Group className="loginField mb-3" controlId="stakeholderName">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter name" />
            </Form.Group>
            <Form.Group
              className="loginField mb-3"
              controlId="stakeholderEmail"
            >
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="Enter email" />
            </Form.Group>
            <Form.Group
              className="loginField mb-3"
              controlId="stakeholderCategory"
            >
              <Form.Label>Designation</Form.Label>
              <Form.Select
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setEmployee("");
                }}
                style={{
                  backgroundImage: `url(${images.arrow_drop_down})`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 10px center",
                  backgroundSize: "12px",
                  paddingRight: "40px",
                  marginBottom: "15px",
                }}
              >
                <option value="">Select Designation</option>
                <option value="contractor">Contractor</option>
                <option value="engineer">Engineer</option>
                <option value="architect">Architect</option>
                <option value="consultant">Consultant</option>
                <option value="manager">Manager</option>
              </Form.Select>
              {category && (
                <Form.Select
                  value={employee}
                  onChange={(e) => setEmployee(e.target.value)}
                  style={{
                    backgroundImage: `url(${images.arrow_drop_down})`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 10px center",
                    backgroundSize: "12px",
                    paddingRight: "40px",
                  }}
                >
                  <option value="">Select Employee</option>
                  {employeesCategory[category]?.map((emp) => (
                    <option key={emp} value={emp}>
                      {emp}
                    </option>
                  ))}
                </Form.Select>
              )}
            </Form.Group>
            <GlobalBtn
              text="Add Stakeholder"
              onClick={() => setShowStakeholderModal(false)}
            />
          </Form>
        </GlobalModal>
      </div>
    </Layout>
  );
};

export default ProjectDetails;
