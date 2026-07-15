import React, { useState } from "react";
import { Row, Col, Form } from "react-bootstrap";
import { images } from "../assets/images";
import GlobalBtn from "../components/GlobalBtn";

const CompanyProfile = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [profilePicture, setProfilePicture] = useState(null);

  const handleImageUpload = (file) => {
    // Here you can add logic to upload the file to a server
    // For now, we'll just set it locally
    setProfilePicture(file);
  };
  return (
    <div className="authWrapper">
      <Row style={{ justifyContent: "center" }}>
        <Col md={9} sm={12}>
          <div className="rightCol">
            <div className="authForm">
              <h2 className="authHeading">Company Profile</h2>
              <div className="profile-container">
                <div className="profile-img-main">
                  <button
                    type="button"
                    className="imageUpload"
                    onClick={() =>
                      document.getElementById("fileInput")?.click()
                    }
                    style={{
                   
                    }}
                  >
                    <img
                      src={images.upload}
                      alt="Upload Icon"
                      // width={20}
                      // height={20}
                    />
                  </button>

                  <div className="profileUploaded">
                    <img
                      src={
                        selectedImage ||
                        (profilePicture ? URL.createObjectURL(profilePicture) : images.profile)
                      }
                      alt="Profile"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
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
                        ); // Show preview
                      }
                    }}
                  />
                  <p className="para text-center mt-3">Upload Image</p>
                </div>
              </div>
              <Form>
                <Row className="mt-5">
                  <Col md={6}>
                    <Form.Group
                      className="loginField mb-3"
                      controlId="organizationName"
                    >
                      <Form.Label>Organization Name:</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter organization name"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="loginField mb-3" controlId="website">
                      <Form.Label>Website:</Form.Label>
                      <Form.Control type="text" placeholder="Enter website" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group
                      className="loginField mb-3"
                      controlId="emailAddress"
                    >
                      <Form.Label>Email Address:</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter email address"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group
                      className="loginField mb-3"
                      controlId="phoneNumber"
                    >
                      <Form.Label>Phone Number:</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Enter phone number"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="loginField mb-3" controlId="address">
                      <Form.Label>Industry:</Form.Label>
                      <Form.Control type="text" placeholder="Enter industry" />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group
                      className="loginField mb-3"
                      controlId="aboutOrganization"
                    >
                      <Form.Label>About Organization:</Form.Label>

                      <Form.Control
                        as="textarea"
                        rows={3}
                        type="text"
                        placeholder="Enter about organization"
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6} style={{ margin: "auto" }}>
                    <GlobalBtn text="Create Profile" route="/add-employee" />
                  </Col>
                </Row>
              </Form>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default CompanyProfile;
