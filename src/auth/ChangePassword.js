import React from "react";
import { Row, Col, Form } from "react-bootstrap";
import { images } from "../assets/images";
import GlobalBtn from "../components/GlobalBtn";
import BackBtn from "../components/BackBtn";

const ChangePassword = () => {
  return (
    <div className="authWrapper">
      <Row>
        <Col md={6}>
          <div className="leftCol">
            <img className="authLogo" src={images.logo} alt="Logo" />
          </div>
        </Col>
        <Col md={6}>
          <div className="rightCol">
            <div className="authForm">
              <BackBtn />
              <h2 className="authHeading">Change Password</h2>
              <p className="authLink text-center">
                Enter your new password
              </p>
              <Form>
                <Form.Group className="loginField mb-3" controlId="newPassword">
                  <Form.Label>New Password:</Form.Label>
                  <Form.Control type="password" placeholder="• • • • • • •" />
                </Form.Group>
                <Form.Group className="loginField mb-3" controlId="confirmPassword">
                  <Form.Label>Confirm Password:</Form.Label>
                  <Form.Control type="password" placeholder="• • • • • • •" />
                </Form.Group>
                <GlobalBtn text="Change Password" route="/login" />
              </Form>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default ChangePassword;