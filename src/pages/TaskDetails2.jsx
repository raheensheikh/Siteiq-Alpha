import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import BackBtn from "../components/BackBtn";
import { Col, Form, Row } from "react-bootstrap";
import GlobalBtn from "../components/GlobalBtn";
import GlobalModal from "../components/GlobalModal";
import { images } from "../assets/images";
import PersonCard from "../components/PersonCard";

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

const TaskDetails2 = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDeadline, setTaskDeadline] = useState("");
  const [taskTime] = useState("");
  const [category, setCategory] = useState("");
  const [employee, setEmployee] = useState("");
  const [openRoleId, setOpenRoleId] = useState("field-inspector");
  const [selectedRoleEmployees, setSelectedRoleEmployees] = useState({
    "field-inspector": [],
    engineer: [],
    "quality-assurance": [],
  });

  const employeesCategory = {
    contractor: ["Ali Khan", "Sara Ahmed"],
    engineer: ["Bilal Raza", "Nadia Khan"],
    architect: ["Ahmed Malik", "Zara Ali"],
    other: ["Employee 1", "Employee 2"],
  };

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

  return (
    <Layout>
      <Row>
        <Col md={10} lg={10} xl={8}>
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
            </div>{" "}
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
            <div className="d_flex mt-3" style={{ gap: "15px" }}>
              <GlobalBtn
                text="Edit Task"
                onClick={() => setShowEditModal(true)}
              />
              <GlobalBtn text="Delete Task" onClick={() => navigate("")} />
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
        <div className="taskEmployeeModal">
          {roleEmployeeOptions.map((role) => {
            const isOpen = openRoleId === role.id;

            return (
              <div
                key={role.id}
                className={`taskEmployeeDropdown ${
                  isOpen ? "is-open" : ""
                }`}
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
                text="Save Changes"
                onClick={() => setShowEditModal(false)}
              />
            </Col>
          </Row>
        </Form>
      </GlobalModal>
    </Layout>
  );
};

export default TaskDetails2;
