import React from "react";
import Layout from "../components/Layout";
import BackBtn from "../components/BackBtn";
import { Col, Row } from "react-bootstrap";
import { images } from "../assets/images";

const Messages = () => {
  return (
    <Layout>
      <div className="mainWrapper">
        <BackBtn />

        <Row style={{ justifyContent: "center" }}>
          <Col lg={9} md={10}>
            <div className="chatContainer">
              <div className="chatHeader">Project 1</div>

              <div className="chatBody">
                {/* LEFT MESSAGE */}
                <div className="msgRow left">
                  <img src={images.person1} className="msgAvatar" />
                  <div className="msgBox leftBox">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit, id
                    cum ultrices dui mollis nisl, massa nam ad conubia vel
                    gravida
                  </div>
                </div>

                {/* RIGHT MESSAGE */}
                <div className="msgRow right">
                  <div className="msgBox rightBox">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit, id
                    cum ultrices dui mollis nisl, massa nam ad conubia vel
                    gravida
                  </div>
                  <img src={images.person2} className="msgAvatar" />
                </div>

                {/* LEFT MESSAGE */}
                <div className="msgRow left">
                  <img src={images.person1} className="msgAvatar" />
                  <div className="msgBox leftBox">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit, id
                    cum ultrices dui mollis nisl, massa nam ad conubia vel
                    gravida
                  </div>
                </div>

                {/* RIGHT MESSAGE */}
                <div className="msgRow right">
                  <div className="msgBox rightBox">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit, id
                    cum ultrices dui mollis nisl, massa nam ad conubia vel
                    gravida
                  </div>
                  <img src={images.person2} className="msgAvatar" />
                </div>
              </div>

              {/* INPUT BAR */}
              <div className="chatInputBar mb-3">
                <img src={images.clip} alt="" />

                <input
                  type="text"
                  className="chatInput"
                  placeholder="Type Something..."
                />
                <button className="sendBtn">
                  <img src={images.sendIcon} alt="" />
                </button>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </Layout>
  );
};

export default Messages;
