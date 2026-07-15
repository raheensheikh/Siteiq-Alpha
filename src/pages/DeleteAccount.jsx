import React from "react";
import Layout from "../components/Layout";
import { Col, Row } from "react-bootstrap";
import { images } from "../assets/images";
import { useNavigate } from "react-router-dom";

const DeleteAccount = () => {
    const navigate = useNavigate();

  return (
    <Layout>
      <div className="mainWrapper">
        <Row style={{ justifyContent: "center" , height:"100%", alignItems:"center" }}>
          <Col lg={6} md={6} sm={8} xs={11}>
            <div className="logoutCard d_flex">
              <div className="logImage">
                <img src={images.deleteIcon2} width={50} alt="Delete icon" />
              </div>
              <p className="title text-center">Are you sure you wants to delete this account ?</p>
              <div className="d_flex mt-3">
                <button type="button" className="cta cta2">
                  Cancel
                </button>
                <button type="button" className="cta"  onClick={() => navigate('/login')}>
                 Delete
                </button>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </Layout>
  );
};

export default DeleteAccount;
