import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { Col, Row } from "react-bootstrap";
import { images } from "../assets/images";

const Logout = () => {
  const navigate = useNavigate();
  return (
    <Layout>
      <div className="mainWrapper">
        <Row style={{ justifyContent: "center" , height:"100%", alignItems:"center" }}>
          <Col lg={6} md={6} sm={8} xs={11}>
            <div className="logoutCard d_flex">
              <div className="logImage">
                <img src={images.logoutIcon} width={50} alt="Logout icon" />
              </div>
              <p className="title">Are you sure you wants to logout ?</p>
              <div className="d_flex mt-3">
                <button type="button" className="cta cta2">
                  Cancel
                </button>
                <button type="button" className="cta" onClick={() => navigate('/login')}>
                 Logout
                </button>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </Layout>
  );
};

export default Logout;
