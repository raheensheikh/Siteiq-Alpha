import React from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { Col, Row, Image } from "react-bootstrap";
import { images } from "../assets/images";

const Profile = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="profileWrapper mainWrapper">
        <h4 className="heading mb-4">My Profile</h4>
        <div className="profile-card">
          <div className="profile-banner">
            <Image
              src={images.profileBanner}
              alt="Profile Banner"
              className="banner-img"
            />
            <div className="profile-pic-container">
              <Image
                src={images.profileUser}
                alt="Profile User"
                roundedCircle
                className="profile-pic"
              />
            </div>
          </div>
          <div className="profile-content">
            <h2 className="heading2">Lorem Ipsum Organization</h2>
            <div className="profile-actions d_flex">
              <button type="button" className="cta cta2" onClick={() => navigate('/delete-account')}>
                Delete Account
              </button>
              <button type="button" className="cta" onClick={() => navigate('/edit-profile')}>
                Edit Profile
              </button>
            </div>
            <Row className="mt-4">
              <Col md={6} lg={7} className="mb-3">
                <div className="detail-item">
                  <span className="detail-label">Email Address:</span>
                  <span className="para">john.smith@email.com</span>
                </div>
                <hr />
                <div className="detail-item">
                  <span className="detail-label">Phone Number:</span>
                  <span className="para">+1234567890</span>
                </div>
                <hr />
                <div className="detail-item">
                  <span className="detail-label">Industry:</span>
                  <span className="para">Lorem ipsum dolor</span>
                </div>
                <hr />
                <div className="detail-item">
                  <span className="detail-label">Website:</span>
                  <span className="para">Lorem ipsum@email.com</span>
                </div>
              </Col>
              <Col md={6} lg={5} className="mb-3">
                <div className="about-section">
                  <h5 className="detail-label">About Organization:</h5>
                  <p className="para">
                    Ridiculus montes velit luctus varius venenatis arcu
                    inceptos, interdum integer class ullamcorper nibh pharetra
                    vivamus. Cum mus facilisis laoreet felis
                  </p>
                  <p className="para">
                    Dignissim dis interdum commodo nec habitasse pulvinar, eu
                    vestibulum odio fringilla augue, luctus maecenas tincidunt
                    tellus sed.
                  </p>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
