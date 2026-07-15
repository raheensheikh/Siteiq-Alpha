import React from "react";
import { Row, Col, Form } from "react-bootstrap";
import { images } from "../assets/images";
import GlobalBtn from "../components/GlobalBtn";
const Signin = () => {

  return (
    <div className="authWrapper">
      <Row>
        <Col sm={12} md={6}>
          <div className="leftCol">
            <img className="authLogo" src={images.logo} alt="Logo" />
          </div>
        </Col>
        <Col sm={12} md={6}>
          <div className="rightCol">
            <div className="authForm">
              <h2 className="authHeading">Sign-in</h2>
              <p className="authLink text-center mb-3">
                Don’t have an account? <a href="/signup">Sign up</a>
              </p>
              <Form>
                <Form.Group className="loginField mb-3" controlId="basicInput">
                  <Form.Label>Email address:</Form.Label>
                  <Form.Control type="text" placeholder="Enter email" />
                </Form.Group>
                <Form.Group className="loginField mb-3" controlId="basicInput2">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Form.Label>Password:</Form.Label>
                    <a href="/forgot-password" className="link">
                      Forgot Password?
                    </a>
                  </div>
                  <Form.Control type="password" placeholder="• • • • • • •" />
                </Form.Group>
                <Form.Check
                  className="checkInput mb-3"
                  type="checkbox"
                  id="custom-checkbox"
                  label="Remember Password"
                />
                <GlobalBtn
                  text="Sign in"
                  route="/home"
                  state={{ source: "signin" }}
                />
              </Form>
              <div className="footer-links text-center mt-5">
                By sign-in, you agree to our <br />{" "}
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

export default Signin;
