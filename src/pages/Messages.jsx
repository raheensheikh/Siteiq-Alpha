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
            <div className="chatContainer mt-3">
              <div className="chatHeader">Project 1</div>
              <div className="chatBody">
                <div className="msgRow left">
                  <img src={images.person1} className="msgAvatar" alt="User avatar" />
                  <div className="msgBox leftBox">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit, id
                    cum ultrices dui mollis nisl, massa nam ad conubia vel
                    gravida
                  </div>
                </div>
                <div className="msgRow right">
                  <div className="msgBox rightBox">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit, id
                    cum ultrices dui mollis nisl, massa nam ad conubia vel
                    gravida
                  </div>
                  <img src={images.person2} className="msgAvatar" alt="User avatar" />
                </div>
                <div className="msgRow left">
                  <img src={images.person1} className="msgAvatar" alt="User avatar" />
                  <div className="msgBox leftBox">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit, id
                    cum ultrices dui mollis nisl, massa nam ad conubia vel
                    gravida
                  </div>
                </div>

                <div className="msgRow right">
                  <div className="msgBox rightBox">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit, id
                    cum ultrices dui mollis nisl, massa nam ad conubia vel
                    gravida
                  </div>
                  <img src={images.person2} className="msgAvatar" alt="User avatar" />
                </div>
              </div>
              <div className="chatInputBar mb-3">
                <img src={images.clip} alt="Attach file" />
                <input
                  type="text"
                  className="chatInput"
                  placeholder="Type Something..."
                />
                <button className="sendBtn">
                  <img src={images.sendIcon} alt="Send message" />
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
