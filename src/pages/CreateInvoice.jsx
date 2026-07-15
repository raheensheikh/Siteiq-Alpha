import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import BackBtn from "../components/BackBtn";
import { Col, Form, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { images } from "../assets/images";
import GlobalModal from "../components/GlobalModal";

const CreateInvoice = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (showModal) {
      const timer = setTimeout(() => {
        navigate("/project-details");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showModal, navigate]);

  return (
    <Layout>
      <div className="mainWrapper">
        <div className="headingSec d_flex">
          <BackBtn />
          <h2 className="heading2">Create Invoice</h2>
        </div>
        <Row className="mt-3">
          <Col lg={9} md={12}>
            <div className="editable-box">
              <input
                type="text"
                className="title-input"
                placeholder="Project 1"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              <textarea
                className="description-textarea"
                placeholder="Fermentum hendrerit odio magnis consequat eleifend diam, vel pharetra primis varius, dignissim sagittis vehicula id laoreet. Lectus pulvinar et bibendum habitasse odio nulla conubia posuere."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Invoice Number Field */}
            <Row>
              <Col md={12}>
                <Form.Group
                  className="loginField mb-3"
                  controlId="invoiceNumberInput"
                >
                  <Form.Label>Invoice Number</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter invoice number"
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row className="align-items-end">
              <Col lg={5} md={6} sm={6}>
                <Form.Group className="loginField mb-3" controlId="itemInput">
                  <Form.Label>Item</Form.Label>
                  <Form.Control type="text" placeholder="Enter item" />
                </Form.Group>
              </Col>
              <Col lg={2} md={6} sm={6}>
                <Form.Group
                  className="loginField mb-3"
                  controlId="quantityInput"
                >
                  <Form.Label>Qty</Form.Label>
                  <Form.Control type="text" placeholder="12" />
                </Form.Group>
              </Col>
              <Col lg={2} md={6} sm={6}>
                <Form.Group className="loginField mb-3" controlId="costInput">
                  <Form.Label>Cost</Form.Label>
                  <Form.Control type="text" placeholder="$2.00" />
                </Form.Group>
              </Col>
              <Col lg={2} md={6} sm={6}>
                <Form.Group className="loginField mb-3" controlId="amountInput">
                  <Form.Label>Amount</Form.Label>
                  <Form.Control type="text" placeholder="$2.00" />
                </Form.Group>
              </Col>
              <Col
                lg={1} md={3} xs={3}
                className="d-flex justify-content-center mb-3"
              >
                <Link to="#" className="deleteIconLink d_flex justify-content-center">
                  <img src={images.deleteIcon} alt="Delete" />
                </Link>
              </Col>
            </Row>
            <Row>
              <Col md={12}>
                <Link to="" className="link mb-5">
                  + Add More
                </Link>
              </Col>
              <Col md={12}>
                <Form.Group className="loginField mb-3" controlId="notes">
                  <Form.Label>Notes</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    type="text"
                    placeholder="Enter notes"
                  />
                </Form.Group>
              </Col>
              <Col md={5}>
                <button
                  type="button"
                  className="cta"
                  onClick={() => setShowModal(true)}
                >
                  Send
                </button>
              </Col>
            </Row>
          </Col>
        </Row>
        <GlobalModal
          show={showModal}
          onHide={() => setShowModal(false)}
          showHeader={false}
        >
          <img
            src={images.successIcon}
            alt="Success"
            className="successImg mb-3"
          />
          <p className="modal-title">Success</p>
          <p className="modal_text my-5">
            Lorem ipsum dolor sit amet consectetur adipiscing elit nostra.!
          </p>
        </GlobalModal>
      </div>
    </Layout>
  );
};

export default CreateInvoice;
