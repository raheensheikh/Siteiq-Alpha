import React from "react";
import Layout from "../components/Layout";
import { Col, Row } from "react-bootstrap";
import TaskCard from "../components/TaskCard";

const TaskDetails = () => {
  return (
    <Layout>
      <div className="mainWrapper">
        <div className="d_flexBetween mb-4">
          <h4 className="heading">Task</h4>
        </div>
        <Row>
          <Col lg={6} md={6} className="mb-3">
            <TaskCard
              needReview={true}
              title="Task 1"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details"
            />
            <TaskCard
              isCompleted={false}
              title="Task 2"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details-2"
            />
            <TaskCard
              isReviewed={true}
              title="Task 3"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
            />
          </Col>
          <Col lg={6} md={6} className="mb-3">
            <TaskCard
              needReview={true}
              title="Task 4"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details"
            />
            <TaskCard
              isCompleted={false}
              title="Task 5"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details-2"
            />
            <TaskCard
              isCompleted={false}
              title="Task 6"
              time="9:00am"
              deadline="Monday Oct 05, 2023"
              description="Fermentum hendrerit odio magnis consequat eleifend."
              route="/task-details-2"
            />
          </Col>
        </Row>
      </div>
    </Layout>
  );
};

export default TaskDetails;
