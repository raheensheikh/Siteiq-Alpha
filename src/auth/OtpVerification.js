import React, { useState, useRef } from "react";
import { Row, Col, Form } from "react-bootstrap";
import { images } from "../assets/images";
import GlobalBtn from "../components/GlobalBtn";
import BackBtn from "../components/BackBtn";
import { useLocation } from "react-router-dom";

const OtpVerification = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);
  const location = useLocation();
  const source = location.state?.source;

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return; // Only allow digits or empty
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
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
              <BackBtn />
              <h2 className="authHeading">OTP Verification</h2>
              <p className="authLink text-center">
                Didn't receive the verification code ? <br />
                <a href="/forgot-password">Resend</a>
              </p>
              <Form>
                <div className="d_flex otp-inputs mb-3">
                  {otp.map((digit, index) => (
                    <Form.Control
                      key={index}
                      type="text"
                      maxLength="1"
                      className="otp-input mx-1"
                      value={digit}
                      onChange={(e) => handleChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      ref={(el) => (inputRefs.current[index] = el)}
                    />
                  ))}
                </div>
                <GlobalBtn text="Continue" route={source === 'forgot' ? '/change-password' : '/company-profile'} />
              </Form>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default OtpVerification;
