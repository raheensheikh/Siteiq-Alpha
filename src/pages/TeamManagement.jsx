import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { images } from "../assets/images";
import { Col, Row, Form } from "react-bootstrap";
import TeamCard from "../components/TeamCard";
import GlobalModal from "../components/GlobalModal";

const TeamManagement = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [profilePicture, setProfilePicture] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [designation, setDesignation] = useState("");
  const [employee, setEmployee] = useState("");
  const [expertise, setExpertise] = useState("");
  const [expirationDate, setExpirationDate] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [qualification, setQualification] = useState("");
  const employeesCategory = {
    contractor: ["Ali Khan", "Sara Ahmed"],
    engineer: ["Bilal Raza", "Nadia Khan"],
    architect: ["Ahmed Malik", "Zara Ali"],
    consultant: ["John Smith", "Emily Davis"],
    manager: ["Robert Brown", "Lisa Wilson"],
  };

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

  const handleSubmit = () => {
    setShowModal(false);
  };

  return (
    <Layout>
      <div className="mainWrapper pm-container teamWrapper">
        <div className="d_flexBetween headingSec">
          <h4 className="heading">Field Inspector</h4>
          <span className="d_flex">
            <div className="searchField d_flexBetween">
              <input type="search" placeholder="Search anything..." />
              <img
                src={images.searchIcon}
                alt="Search"
                width={20}
                height={20}
              />
            </div>
            <button
              className="cta"
              style={{ width: "fit-content" }}
              onClick={() => setShowModal(true)}
            >
              Add Employee
            </button>
          </span>
        </div>
        <Row className="mt-3">
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
        </Row>
        <Row className="mt-3">
          <h4 className="heading">Engineer</h4>
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
        </Row>
        <Row className="mt-3">
          <h4 className="heading">Quality Assurance</h4>
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
          <Col lg={3} md={4} sm={6} xs={12}>
            <TeamCard
              name="John Doe"
              desc="kevin.smith92@gmail.comr"
              image={images.person1}
              buttonText="View Profile"
              showDelete={true}
              onClick={() => navigate("/employee-details")}
            />
          </Col>
        </Row>
      </div>
      <GlobalModal
        show={showModal}
        onHide={() => setShowModal(false)}
        heading="Add Employee"
      >
        <div className="profile-container">
          <div className="profile-img-main">
            <button
              type="button"
              className="imageUpload"
              onClick={() => document.getElementById("fileInput")?.click()}
            >
              <img src={images.upload} alt="Upload Icon" />
            </button>

            <div className="profileUploaded">
              <img
                src={
                  selectedImage ||
                  (profilePicture
                    ? URL.createObjectURL(profilePicture)
                    : images.profile)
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
              id="fileInput"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleImageUpload(e.target.files[0]);
                  setSelectedImage(URL.createObjectURL(e.target.files[0]));
                }
              }}
            />
          </div>
        </div>
        <Form>
          <Row>
            <Col md={6}>
              <Form.Group className="loginField mb-3" controlId="fullName">
                <Form.Label>Full Name:</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="loginField mb-3" controlId="emailAddress">
                <Form.Label>Email Address:</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group className="loginField mb-3" controlId="designation">
                <Form.Label>Designation:</Form.Label>
                <Form.Select
                  value={designation}
                  onChange={(e) => {
                    setDesignation(e.target.value);
                    setEmployee("");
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
                  <option value="manager">Manager</option>
                </Form.Select>
                {designation && (
                  <Form.Select
                    value={employee}
                    onChange={(e) => setEmployee(e.target.value)}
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
                    {employeesCategory[designation]?.map((emp) => (
                      <option key={emp} value={emp}>
                        {emp}
                      </option>
                    ))}
                  </Form.Select>
                )}
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group className="loginField mb-3" controlId="expertise">
                <Form.Label>Expertise:</Form.Label>
                <Form.Select
                  value={expertise}
                  onChange={(e) => setExpertise(e.target.value)}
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
                  <option value="civil-engineering">Civil Engineering</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={12}>
              <Form.Group className="loginField mb-3" controlId="qualification">
                <Form.Label>Qualification:</Form.Label>
                <Form.Select
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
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
                  <option value="civil-engineering">Civil Engineering</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={12}>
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
            </Col>
            <Col md={12}>
              <Form.Group
                className="loginField mb-3"
                controlId="expirationDate"
              >
                <Form.Label>Qualification Expiration:</Form.Label>
                <Form.Control
                  type="date"
                  value={expirationDate}
                  onChange={(e) => setExpirationDate(e.target.value)}
                />
              </Form.Group>
            </Col>
            <Col md={12}>
              <button type="button" className="cta" onClick={handleSubmit}>
                Add Employee
              </button>
            </Col>
          </Row>
        </Form>
      </GlobalModal>
    </Layout>
  );
};

export default TeamManagement;
