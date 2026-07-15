import React from "react";
import Layout from "../components/Layout";
import { Row, Col } from "react-bootstrap";
import { images } from "../assets/images";
const InspectionReport = () => {
  return (
    <Layout>
      <div className="mainWrapper">
        <h4 className="heading mb-1">Inspection Report</h4>
        <p className="bluePara mb-3">Approved on Oct 24, 2025</p>
        <Row>
          <Col lg={6} md={6} className="mb-3">
            <div className="reportBox">
              <div className="d_flexBetween">
                <h5 className="heading5">Approved Report</h5>
                <a href="" className="downloadLink">
                  <img src={images.download} alt="Download" />
                </a>
              </div>
              <img
                src={images.pdf}
                alt="Inspection Report"
                className="pdfIcon"
              />
              <button className="cta">Preview Document</button>
            </div>
          </Col>
          <Col lg={6} md={6} className="mb-3">
            <div className="reportBox">
              <div className="d_flexBetween">
                <h5 className="heading5">QA Reviewed Report</h5>
                <a href="" className="downloadLink">
                  <img src={images.download} alt="Download" />
                </a>
              </div>
              <img
                src={images.pdf}
                alt="Inspection Report"
                className="pdfIcon"
              />
              <button className="cta">Preview Document</button>
            </div>
          </Col>
        </Row>
        <h4 className="heading mb-1">Evidence Library</h4>
        <div className="evidence d_flex mt-3">
          <img src={images.reportImg1} alt="Evidence" />
          <img src={images.reportImg2} alt="Evidence" />
          <img src={images.reportImg1} alt="Evidence" />
          <img src={images.reportImg2} alt="Evidence" />
          <div className="voiceEvidence d_flex">
            <img src={images.voice} alt="Add Evidence" />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default InspectionReport;
