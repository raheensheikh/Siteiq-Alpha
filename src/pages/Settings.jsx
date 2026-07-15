import React, { useState } from "react";
import Layout from "../components/Layout";
import { Col, Row, Form, Nav } from "react-bootstrap";
import GlobalBtn from "../components/GlobalBtn";

const Settings = () => {
  const [activeKey, setActiveKey] = useState("password");

  const handleSelect = (key) => {
    if (key) {
      setActiveKey(key);
    }
  };

  const LoremIpsumText = () => (
    <p className="para">
      Lorem ipsum dolor sit amet consectetur adipiscing elit, parturient
      malesuada nascetur dapibus ultricies urna eleifend. Fermentum etiam congue
      tempus vel duis convallis cum pellentesque dui, quam quisque eros
      phasellus sed fusce pharetra taciti mattis ridiculus, volutpat maecenas
      auctor tellus neque tincidunt odio vulputate. Fames et sapien fringilla
      non semper tortor nisi lectus odio, diam dictum purus rhoncus mollis
      sagittis senectus.
    </p>
  );

  return (
    <Layout>
      <div className="mainWrapper">
        <div className="d_flexBetween mb-4">
          <h4 className="heading">Settings</h4>
        </div>
        <Row>
          <Col lg={4} md={4} className="mb-3">
            <div className="settings-nav-container">
              <div className="notification-toggle-wrapper">
                <label htmlFor="custom-switch">Notifications</label>
                <Form>
                  <Form.Check type="switch" id="custom-switch" />
                </Form>
              </div>

              <Nav
                variant="pills"
                className="flex-column"
                activeKey={activeKey}
                onSelect={handleSelect}
              >
                <Nav.Item>
                  <Nav.Link eventKey="password">Change Password</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="terms">Terms and Conditions</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="privacy">Privacy Policy</Nav.Link>
                </Nav.Item>
              </Nav>
            </div>
          </Col>
          <Col lg={8} md={8} className="mb-3">
            <div className="settings-content-container">
              {activeKey === "password" && (
                <div>
                  <Row style={{ justifyContent: "center" }}>
                    <Col md={9} sm={10}>
                      <h2 className="heading2 text-center my-3">
                        Change Password
                      </h2>
                      <Form>
                        <Form.Group
                          className="loginField mb-3"
                          controlId="newPassword"
                        >
                          <Form.Label>Old Password:</Form.Label>
                          <Form.Control
                            type="password"
                            placeholder="• • • • • • •"
                          />
                        </Form.Group>
                        <Form.Group
                          className="loginField mb-3"
                          controlId="newPassword"
                        >
                          <Form.Label>New Password:</Form.Label>
                          <Form.Control
                            type="password"
                            placeholder="• • • • • • •"
                          />
                        </Form.Group>
                        <Form.Group
                          className="loginField mb-3"
                          controlId="confirmPassword"
                        >
                          <Form.Label>Confirm New Password:</Form.Label>
                          <Form.Control
                            type="password"
                            placeholder="• • • • • • •"
                          />
                        </Form.Group>
                        <GlobalBtn text="Change Password" route="/login" />
                      </Form>
                    </Col>
                  </Row>
                </div>
              )}
              {activeKey === "terms" && (
                <div>
                  <h5 className="content-title">
                    01. Lorem Ipsum Dolor Sit Amet
                  </h5>
                  <LoremIpsumText />
                  <h5 className="content-title">
                    02. Lorem Ipsum Dolor Sit Amet
                  </h5>
                  <LoremIpsumText />
                  <h5 className="content-title">
                    03. Lorem Ipsum Dolor Sit Amet
                  </h5>
                  <p className="para">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit
                    velit, parturient malesuada nascetur dapibus ultricies urna
                    eleifend. Fermentum etiam congue tempus vel duis convallis
                    cum pellentesque dui, quam quisque eros phasellus sed fusce.
                  </p>
                </div>
              )}
              {activeKey === "privacy" && (
                <div>
                  <h5 className="content-title">
                    01. Lorem Ipsum Dolor Sit Amet
                  </h5>
                  <LoremIpsumText />
                  <h5 className="content-title">
                    02. Lorem Ipsum Dolor Sit Amet
                  </h5>
                  <LoremIpsumText />
                  <h5 className="content-title">
                    03. Lorem Ipsum Dolor Sit Amet
                  </h5>
                  <p className="para">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit
                    velit, parturient malesuada nascetur dapibus ultricies urna
                    eleifend. Fermentum etiam congue tempus vel duis convallis
                    cum pellentesque dui, quam quisque eros phasellus sed fusce.
                  </p>
                </div>
              )}
            </div>
          </Col>
        </Row>
      </div>
    </Layout>
  );
};
export default Settings;
