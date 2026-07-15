import React from "react";
import { useNavigate } from "react-router-dom";
import { images } from "../assets/images";

const TaskCard = ({
  isCompleted = false,
  taskNumber = 1,
  time = "",
  deadline = "",
  description = "",
  route = ""
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (route) {
      navigate(route);
    }
  };

  return (
    <div className="taskCard" onClick={handleClick} style={{ cursor: route ? 'pointer' : 'default' }}>

      {/* --- Status --- */}
      {isCompleted ? (
        <span className="taskStatus d_flex">
          <img src={images.completed} />
          Completed
        </span>
      ) : (
        <span className="taskStatus d_flex">
          <img src={images.inProgress} />
          In Progress
        </span>
      )}

      <div className="d_flexBetween">
        <p className="title">Task {taskNumber}</p>

        <span className="d_flex flex-column" style={{ alignItems: "flex-end" }}>
          <p className="time">{time}</p>
          <p className="deadline">Deadline: {deadline}</p>
        </span>
      </div>

      <p className="para mt-2">{description}</p>
    </div>
  );
};

export default TaskCard;
