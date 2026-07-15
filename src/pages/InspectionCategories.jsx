import React, { useState } from "react";
import Layout from "../components/Layout";
import { Row, Col, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import GlobalBtn from "../components/GlobalBtn";
import GlobalModal from "../components/GlobalModal";
import { images } from "../assets/images";

const InspectionCategories = () => {
  const navigate = useNavigate();
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [editFormData, setEditFormData] = useState({
    title: "",
    sections: "",
    items: ""
  });

  const handleEditClick = (template) => {
    setSelectedTemplate(template);
    setEditFormData({
      title: template.title,
      sections: template.sections,
      items: template.items
    });
    setShowEditModal(true);
  };

  const handleCloseModal = () => {
    setShowEditModal(false);
    setSelectedTemplate(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData({
      ...editFormData,
      [name]: value
    });
  };

  const handleSaveEdit = () => {
    console.log("Saved data:", editFormData);
    setShowEditModal(false);
  };
  const [templates] = useState([
    {
      id: 1,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 2,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 3,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 4,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 5,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 6,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 7,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 8,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 9,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 10,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 11,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 12,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 13,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 14,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
    {
      id: 15,
      title: "Structural Cold-Formed Steel",
      sections: 2,
      items: 8,
      lastUpdated: "Oct 24, 2025",
    },
  ]);

  return (
    <Layout>
      <div className="mainWrapper inspection-templates-wrap">
        <div className="d_flexBetween mb-3">
          <h4 className="heading">Inspection Templates</h4>
          <button
            type="button"
            className="cta"
            style={{ width: "fit-content" }}
            onClick={() => navigate("/new-template")}
          >
            New Template
          </button>
        </div>
        <Row>
          {templates.map((template) => (
            <Col key={template.id} xs={12} md={6} lg={4} sm={6}className="mb-3">
              <div className="structural-cold-box">
                <span>
                  <h3>{template.title}</h3>
                  <div className="structural-sec-icon">
                    <button 
                      type="button"
                      onClick={() => handleEditClick(template)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                    >
                      <img src={images.action2} alt="edit" />
                    </button>
                    <button 
                      type="button"
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                    >
                      <img src={images.deleteIcon} alt="delete" />
                    </button>
                  </div>
                </span>
                <span className="structural-itmes">
                  <p>
                    <img src={images.sidebarIcon2} alt="sections" />{" "}
                    {template.sections} Sections
                  </p>
                  <p>
                    <img src={images.check} alt="items" /> {template.items}{" "}
                    Items
                  </p>
                </span>
                <h4>Last Updated: {template.lastUpdated}</h4>
              </div>
            </Col>
          ))}
        </Row>

        {/* Edit Modal */}
        <GlobalModal
          show={showEditModal}
          onHide={handleCloseModal}
          heading="Edit Template"
        >
          <Form>
            <div className="mb-3 text-start">
              <label className="form-label">Template Title</label>
              <Form.Control
                type="text"
                name="title"
                value={editFormData.title}
                onChange={handleInputChange}
                placeholder="Enter template title"
              />
            </div>
            <div className="mb-3 text-start">
              <label className="form-label">Number of Sections</label>
              <Form.Control
                type="number"
                name="sections"
                value={editFormData.sections}
                onChange={handleInputChange}
                placeholder="Enter number of sections"
              />
            </div>
            <div className="mb-3 text-start">
              <label className="form-label">Number of Items</label>
              <Form.Control
                type="number"
                name="items"
                value={editFormData.items}
                onChange={handleInputChange}
                placeholder="Enter number of items"
              />
            </div>
            <div className="d-flex gap-2 mt-4">
              <GlobalBtn
                onClick={handleCloseModal}
                text="Cancel"
                className="w-50"
                style={{ background: "#6c757d", border: "none" }}
              />
              <GlobalBtn
                onClick={handleSaveEdit}
                text="Save Changes"
                className="w-50"
              />
            </div>
          </Form>
        </GlobalModal>
      </div>
    </Layout>
  );
};

export default InspectionCategories;
