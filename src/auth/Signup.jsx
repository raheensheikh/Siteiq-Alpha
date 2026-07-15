import React from "react";
import { Row, Col, Form } from "react-bootstrap";
import { images } from "../assets/images";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const handleNavigate = (route, state) => {
    if (state?.source) {
      localStorage.setItem('otpSource', state.source);
    }
    navigate(route, { state });
  };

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
              <h2 className="authHeading mb-2">Create an Account</h2>
              <p className="authLink text-center mb-3">
                Already have an account? <a href="/signin">Sign in</a>
              </p>
              <Form>
                <Form.Group className="loginField mb-3" controlId="emailInput">
                  <Form.Label>Email address:</Form.Label>
                  <Form.Control type="email" placeholder="Enter email" />
                </Form.Group>
                <Form.Group
                  className="loginField mb-3"
                  controlId="passwordInput"
                >
                  <Form.Label>Password:</Form.Label>
                  <Form.Control type="password" placeholder="• • • • • • •" />
                </Form.Group>
                <Form.Group
                  className="loginField mb-3"
                  controlId="confirmPasswordInput"
                >
                  <Form.Label>Confirm Password:</Form.Label>
                  <Form.Control type="password" placeholder="• • • • • • •" />
                </Form.Group>
                <Form.Check
                  className="checkInput mb-3"
                  type="checkbox"
                  id="custom-checkbox"
                  label="I Accept Terms and Conditions"
                />
                <button className="cta" onClick={() => handleNavigate('/otp-verification', { source: 'signup' })}>Sign up</button>
                <button className="cta mt-2 redBtn" onClick={() => handleNavigate('/otp-verification', { source: 'signup' })}>Sign up with Google</button>
                <button className="cta mt-2 blackBtn" onClick={() => handleNavigate('/otp-verification', { source: 'signup' })}>Sign up with Apple</button>

              </Form>
              <div className="footer-links text-center mt-5">
                By sign-up, you agree to our <br />{" "}
                <a href="/terms">Terms of Service</a> &
                <a href="/privacy"> Privacy Policy</a>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Signup;
