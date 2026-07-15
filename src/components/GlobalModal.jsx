import React from "react";
import { Modal } from "react-bootstrap";
import closeIcon from "../assets/images/close.png";

const GlobalModal = ({ show, onHide, showHeader = true, heading, children }) => {
  return (
    <Modal show={show} onHide={onHide} centered scrollable>
      {showHeader && (
        <Modal.Header closeButton={false}>
          <Modal.Title style={{ textAlign: 'center', width: '100%' }}>{heading}</Modal.Title>
          <button
            onClick={onHide}
            style={{
              background: '#f3f4f8',
              border: 'none',
              position: 'absolute',
              right: '15px',
              top: '0px',
              cursor: 'pointer',
              width: '35px',
              height: '35px',
              borderRadius: '32px'
            }}
          >
            <img src={closeIcon} alt="Close" width={12} height={12}/>
          </button>
        </Modal.Header>
      )}
      <Modal.Body className="text-center">
        {children}
      </Modal.Body>
    </Modal>
  );
};

export default GlobalModal;