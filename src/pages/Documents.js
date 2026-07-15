import React from "react";
import Layout from "../components/Layout";
import BackBtn from "../components/BackBtn";
import { images } from "../assets/images";
import { Col, Row } from "react-bootstrap";
import ReportCard from "../components/ReportCard";

const Documents = () => {
  return (
    <Layout>
      <div className="mainWrapper">
        <div className="headingSec d_flex">
          <BackBtn />
          <h2 className="heading2">Documents</h2>
        </div>
        <h3 className="heading2 my-3">Project Details</h3>
        <Row>
          <Col md={6} lg={4} className="mb-4">
            <div className="pdfsWrapper d_flex">
              <span className="pdfCard d_flex">
                <img src={images.pdf} alt="PDF Icon" />
              </span>
            </div>
          </Col>
          <Col md={6} lg={4} className="mb-4">
            <div className="pdfsWrapper d_flex">
              <span className="pdfCard d_flex">
                <img src={images.pdf} alt="PDF Icon" />
              </span>
            </div>
          </Col>
          <Col md={6} lg={4} className="mb-4">
            <div className="pdfsWrapper d_flex">
              <span className="pdfCard d_flex">
                <img src={images.pdf} alt="PDF Icon" />
              </span>
            </div>
          </Col>
        </Row>
        <h3 className="heading2 my-3">Incident Reports</h3>
        <Row>
          <Col md={6} lg={4} className="mb-4">
            <ReportCard
              taskName="Report 1"
              name="John Doe"
              date="2025-12-11"
              description="Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis."
              image={images.person1}
            />
          </Col>
          <Col md={6} lg={4} className="mb-4">
            <ReportCard
              taskName="Report 2"
              name="John Doe"
              date="2025-12-11"
              description="Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis."
              image={images.person2}
            />
          </Col>
          <Col md={6} lg={4} className="mb-4">
            <ReportCard
              taskName="Report 3"
              name="John Doe"
              date="2025-12-11"
              description="Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis."
              image={images.person3}
            />
          </Col>
        </Row>
        <h3 className="heading2 my-3">Deficiency Reports</h3>
        <Row>
          <Col md={6} lg={4} className="mb-4">
            <ReportCard
              taskName="Report 1"
              name="John Doe"
              date="2025-12-11"
              description="Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis."
              image={images.person1}
            />
          </Col>
          <Col md={6} lg={4} className="mb-4">
            <ReportCard
              taskName="Report 2"
              name="John Doe"
              date="2025-12-11"
              description="Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis."
              image={images.person2}
            />
          </Col>
          <Col md={6} lg={4} className="mb-4">
            <ReportCard
              taskName="Report 3"
              name="John Doe"
              date="2025-12-11"
              description="Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis."
              image={images.person3}
            />
          </Col>
        </Row>
      </div>
    </Layout>
  );
};

export default Documents;
