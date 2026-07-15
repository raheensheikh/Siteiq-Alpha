import React from "react";
import { Form } from "react-bootstrap";
import GlobalBtn from "../components/GlobalBtn";
export const StructuralEditSection = ({ 
  title = "First Floor Bedroom", 
  onSaveDraft, 
  onApprove 
}) => {
  return (
    <div className="structural-edit-sec">
      <div className="structural-btn-sec">
        <div className="floor-bedroom">
          <h6 className="sub-heading">{title}</h6>
        </div>
        <div className="floor-bedroom-btn">
          <button 
            className="btn-cta" 
            style={{ background: "transparent", color: "#1B4471", border: "1px solid #1B4471" }}
            onClick={onSaveDraft}
          >
            Save Draft
          </button>
          <button className="btn-cta" onClick={onApprove}>
            Approve
          </button>
        </div>
      </div>
      <div className="map-sec">
        <div className="map-placeholder">
          <span>🗺️ Structural Steel Map</span>
        </div>
      </div>
      <div className="deficiency-log">
        <div className="row">
          <div className="col-12 col-md-4 col-lg-4">
            <div className="deficiency-box1 box02">
              <h5>BC 1704.3.4</h5>
              <h6>Lorem ipsum</h6>
              <p>Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis.</p>
              <span>
                <h3 className="sub-heading">Status</h3>
                <button className="btn-cta" style={{ background: "transparent", color: "#80C82F", border: "1px solid #80C82F" }}>Pass</button>
                <button className="btn-cta mt-2" style={{ background: "#FF0000", color: "#fff" }}>Failed</button>
                <button className="btn-cta mt-2" style={{ background: "transparent", color: "#317EC6", border: "1px solid #317EC6" }}>N/A</button>
              </span>
            </div>
          </div>
          <div className="col-12 col-md-4 col-lg-4">
            <div className="deficiency-form">
              <div className="deficiency-form-heading">
                <span>
                  <h3 className="sub-heading">Deficiency Log</h3>
                  <h4>BC 1704.3.4</h4>
                </span>
                <span>
                  <h5 className="priority-badge">High Priority</h5>
                </span>
              </div>
              <hr />
              <Form className="form-group-scroll">
                <div className="row edit-prducts-wrap">
                  <div className="col-12 col-md-12 col-lg-12">
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Urgency</label>
                      <Form.Select className="select">
                        <option>Lorem Ipsum</option>
                        <option>Lorem Ipsum</option>
                        <option>Lorem Ipsum</option>
                        <option>Lorem Ipsum</option>
                      </Form.Select>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-6">
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Responsible Party</label>
                      <Form.Select className="select">
                        <option>Lorem Ipsum</option>
                        <option>Lorem Ipsum</option>
                        <option>Lorem Ipsum</option>
                        <option>Lorem Ipsum</option>
                      </Form.Select>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 col-lg-6">
                    <label className="form-label">Due Date</label>
                    <Form.Control type="date" className="form-control rounded-pill taskInputX2" />
                  </div>
                  <div className="col-12 col-md-12 col-lg-12">
                    <Form.Control as="textarea" placeholder="Issue Description" rows={3} />
                  </div>
                  <div className="col-12 col-md-12 col-lg-12">
                    <Form.Control as="textarea" placeholder="Resolution" rows={3} />
                  </div>
                </div>
              </Form>
            </div>
          </div>
          <div className="col-12 col-md-4 col-lg-4">
            <div className="evidence-gallery evidence-gallery02">
              <span>
                <h4 className="sub-heading">Evidence Gallery</h4>
                <h5 className="sub-heading">03</h5>
              </span>
              <div className="evidence-gallery-image-sec">
                <div className="gallery-placeholder">🖼️</div>
                <div className="gallery-placeholder">🖼️</div>
                <div className="gallery-placeholder">🖼️</div>
              </div>
              <div className="evidence-gallery-image-sec">
                <div className="upload-container" id="previewContainer">
                  <label className="upload-btn">
                    <span className="download-icon">⬆️</span>
                    <Form.Control 
                      type="file" 
                      multiple 
                      accept="image/*" 
                      style={{ display: "none" }}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StructuralEditSection;