import React, { useState } from "react";
import Layout from "../components/Layout";
import { Col, Row, Image, Form } from "react-bootstrap";
import { images } from "../assets/images";
import GlobalBtn from "../components/GlobalBtn";
import BackBtn from "../components/BackBtn";

const EditProfile = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [profilePicture, setProfilePicture] = useState(null);

  const handleImageUpload = (file) => {
    setProfilePicture(file);
  };

  return (
    <Layout>
      <div className="profileWrapper mainWrapper editProfileSec">
        <div className="headingSec d_flex mb-3">
          <BackBtn />
          <h2 className="heading2">Edit Profile</h2>
        </div>
        <div className="profile-card">
          <div className="profile-banner">
            <Image
              src={images.profileBanner}
              alt="Profile Banner"
              className="banner-img"
            />
            <div className="profile-pic-container">
              <button
                type="button"
                className="imageUpload"
                onClick={() => document.getElementById("fileInput")?.click()}
              >
                <img src={images.upload2} alt="Upload Icon" />
              </button>
              <Image
                src={
                  selectedImage ||
                  (profilePicture
                    ? URL.createObjectURL(profilePicture)
                    : images.profileUser)
                }
                alt="Profile User"
                roundedCircle
                className="profile-pic"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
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

          {/*-- Profile Details --*/}
          <div className="profile-content">
            <div className="profile-actions d_flex">
              <GlobalBtn text="Save Details" route="/profile" />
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
                      type="email"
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
                  <Form.Group
                    className="loginField mb-3"
                    controlId="industry"
                  >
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
                      placeholder="Enter about organization"
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default EditProfile;
