import React, { useState, useEffect } from "react";
import { Row, Col, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { images } from "../assets/images";
import GlobalModal from "../components/GlobalModal";

const AddEmployee = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [profilePicture, setProfilePicture] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [designation, setDesignation] = useState("");
  const [employee, setEmployee] = useState("");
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

  const [expertise, setExpertise] = useState("");
  const [qualification, setQualification] = useState("");

  useEffect(() => {
    if (showModal) {
      const timer = setTimeout(() => {
        navigate("/home");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showModal, navigate]);

  return (
    <div className="authWrapper" style={{ height: "100%" }}>
      <Row style={{ justifyContent: "center" }}>
        <Col md={6} sm={12}>
          <div className="rightCol">
            <div className="authForm">
              <div style={{ position: "relative" }}>
                <h2 className="authHeading">Add Employee</h2>
                <a
                  href="/home"
                  className="link"
                  style={{
                    position: "absolute",
                    top: "0",
                    right: "0",
                    fontSize: "14px",
                  }}
                >
                  Skip
                </a>
              </div>
              <div className="profile-container">
                <div className="profile-img-main">
                  <button
                    type="button"
                    className="imageUpload"
                    onClick={() =>
                      document.getElementById("fileInput")?.click()
                    }
                  >
                    <img
                      src={images.upload}
                      alt="Upload Icon"
                    />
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

                  {/* Hidden file input */}
                  <input
                    type="file"
                    id="fileInput"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleImageUpload(e.target.files[0]);
                        setSelectedImage(
                          URL.createObjectURL(e.target.files[0])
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
                      controlId="fullName"
                    >
                      <Form.Label>Full Name:</Form.Label>
                      <Form.Control type="text" placeholder="Enter full name" />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group
                      className="loginField mb-3"
                      controlId="emailAddress"
                    >
                      <Form.Label>Email Address:</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="Enter email address"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={12}>
                    <Form.Group
                      className="loginField mb-3"
                      controlId="designation"
                    >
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
                    <Form.Group
                      className="loginField mb-3"
                      controlId="expertise"
                    >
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
                    <Form.Group
                      className="loginField mb-3"
                      controlId="qualification"
                    >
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
                      {/* <Form.Label>
                        Upload Documents
                      </Form.Label> */}
                      <div className="mediaUpload upload-box">
                        <label
                          htmlFor="document-upload"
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
                      <Form.Label>Expiration:</Form.Label>
                      <Form.Control type="date" />
                    </Form.Group>
                  </Col>
                  <Col
                    md={12}
                    style={{ textAlign: "right", marginBottom: "15px" }}
                  >
                    <button
                      type="button"
                      className="link"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        fontSize: "16px",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "20px",
                          height: "20px",
                          background: "#1b4471",
                          color: "white",
                          border: "1px solid #1b4471",
                          borderRadius: "50%",
                          fontSize: "14px",
                          fontWeight: "bold",
                        }}
                      >
                        +
                      </span>
                      Add More
                    </button>
                  </Col>
                  <Col md={12}>
                    <button
                      type="button"
                      className="cta"
                      onClick={() => setShowModal(true)}
                    >
                      Add Employee
                    </button>
                  </Col>
                </Row>
              </Form>
            </div>
          </div>
        </Col>
      </Row>
      <GlobalModal
        show={showModal}
        onHide={() => setShowModal(false)}
        showHeader={false}
      >
        <img
          src={images.successIcon}
          alt="Success"
          className="successImg mb-3"
        />
        <p className="modal-title">Success</p>
        <p className="modal_text my-5">
          Lorem ipsum dolor sit amet consectetur adipiscing elit nostra.!
        </p>
      </GlobalModal>
    </div>
  );
};

export default AddEmployee;
