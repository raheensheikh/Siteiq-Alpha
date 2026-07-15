import React, { useState, useRef } from "react";
import { Row, Col, Form } from "react-bootstrap";
import { images } from "../assets/images";
import GlobalBtn from "../components/GlobalBtn";
import BackBtn from "../components/BackBtn";
import { useLocation, useNavigate } from "react-router-dom";

const OtpVerification = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);
  const location = useLocation();
  const navigate = useNavigate();
  const source = location.state?.source || localStorage.getItem('otpSource');
  if (source && !location.state?.source) {
    localStorage.setItem('otpSource', source);
  }

  const handleChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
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
                <div className="d_flex otp-inputs my-3">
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
                <GlobalBtn text="Continue" onClick={() => {
                  const route = source === 'forgot' ? '/change-password' : '/company-profile';
                  navigate(route);
                  localStorage.removeItem('otpSource');
                }} />
              </Form>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default OtpVerification;
