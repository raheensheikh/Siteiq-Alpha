import React from "react";
import { images } from "../assets/images";

const ReportCard = ({
  taskName = "",
  name = "",
  date = "",
  description = "",
  image = images.person1,
  showStatus = false,
  statusText = "Pending",
  statusClass = "",
}) => {
  return (
    <div className="taskCard reportCard">
      <div className="d_flexBetween">
        <p className="title">Task {taskName}</p>

        <span
          className="d_flex flex-column"
          style={{ alignItems: "flex-end" }}
        >
          <p className="deadline">Date: {date}</p>
        </span>
      </div>

      <div className="reportStatus d_flexBetween">
        <div className="d_flex alignItemsCenter mt-2">
          <img src={image} alt={name} className="personImg" />
          <p className="title2 ml-2">{name}</p>
        </div>

        {showStatus && (
          <span className={`reportStatusBadge ${statusClass}`}>
            {statusText}
          </span>
        )}
      </div>

      <p className="title2 mt-2">Description</p>
      <p className="para mt-1">{description}</p>
    </div>
  );
};

export default ReportCard;