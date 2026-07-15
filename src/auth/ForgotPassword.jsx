import React from "react";
import { Row, Col, Form } from "react-bootstrap";
import { images } from "../assets/images";
import BackBtn from "../components/BackBtn";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const navigate = useNavigate();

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
              <h2 className="authHeading">Forgot Password?</h2>
              <p className="authLink text-center">
                Enter Email Address To Get OTP
              </p>
              <Form>
                <Form.Group className="loginField mb-3" controlId="basicInput">
                  <Form.Label>Email address:</Form.Label>
                  <Form.Control type="text" placeholder="Enter email" />
                </Form.Group>
                <button className="cta" onClick={() => {
                  localStorage.setItem('otpSource', 'forgot');
                  navigate('/otp-verification', { state: { source: 'forgot' } });
                }}>Continue</button>
              </Form>
             
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default ForgotPassword;
