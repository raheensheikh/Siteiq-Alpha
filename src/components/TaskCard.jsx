import React from "react";
import { useNavigate } from "react-router-dom";
import { images } from "../assets/images";

const TaskCard = ({
  isCompleted = false,
  needReview = false,
  isReviewed = false,
  title = "",
  time = "",
  deadline = "",
  description = "",
  route = "",
  isProject = false,
  progress = 0,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
  if (isReviewed) {
    navigate("/inspection-report");
  } else if (needReview) {
    navigate("/need-review");
  } else if (isProject && isCompleted) {
    navigate("/task-details-2");
  } else if (route) {
    navigate(route);
  }
};

  return (
    <div className="taskCard" onClick={handleClick} style={{ cursor: route ? 'pointer' : 'default' }}>

      {/* --- Status --- */}
      {isCompleted ? (
        <span className="taskStatus d_flex">
          <img src={images.completed} alt="Completed" />
          Completed
        </span>
      ) : isReviewed ? (
        <span className="taskStatus d_flex">
          <img src={images.reviewed} alt="Reviewed" />
          Reviewed
        </span>
      ) : needReview ? (
        <span className="taskStatus d_flex">
          <img src={images.review} alt="Need Review" />
          Need Review
        </span>
      ) : (
        !isProject ? (
          <span className="taskStatus d_flex">
            <img src={images.inProgress} alt="In Progress" />
            In Progress
          </span>
        ) : null
      )}

      <div className="d_flexBetween">
        <p className="title">{title}</p>

        <span className="d_flex flex-column" style={{ alignItems: "flex-end" }}>
          <p className="time">{time}</p>
          {
            !isProject && <p className="deadline">Deadline: {deadline}</p>
          }
        </span>
      </div>
      {isProject && !isCompleted && (
            <div className="mt-2">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <p className="progressText">In-Progress</p>
                <p className="progressText">{progress}%</p>
              </div>
              <div style={{ width: '100%', height: '6px', backgroundColor: '#fff', borderRadius: '5px' }}>
                <div style={{ width: `${progress}%`, height: '100%', backgroundColor: '#1B4471', borderRadius: '5px' }}></div>
              </div>
            </div>
          )}  

      <p className="para mt-2">{description}</p>

    </div>
  );
};

export default TaskCard;
// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { images } from "../assets/images";

// const TaskCard = ({
//   isCompleted = false,
//   needReview = false,
//   isReviewed = false,
//   title = "",
//   time = "",
//   deadline = "",
//   description = "",
//   route = "",
//   isProject = false,
//   progress = 0,
// }) => {
//   const navigate = useNavigate();

//   const handleClick = () => {
//     // If route is provided and is a non-empty string, use it directly
//     if (route && typeof route === 'string' && route.length > 0) {
//       navigate(route);
//     } else if (isReviewed) {
//       navigate("/inspection-report");
//     } else if (isCompleted && isProject) {
//       navigate("/task-details-2");
//     } else if (needReview) {
//       navigate("/need-review");
//     }
//   };

//   return (
//     <div
//       className="taskCard"
//       onClick={handleClick}
//       style={{ cursor: route ? "pointer" : "default" }}
//     >
//       {/* --- Status --- */}
//       {isCompleted ? (
//         <span className="taskStatus d_flex">
//           <img src={images.completed} alt="Completed" />
//           Completed
//         </span>
//       ) : isReviewed ? (
//         <span className="taskStatus d_flex">
//           <img src={images.reviewed} alt="Reviewed" />
//           Reviewed
//         </span>
//       ) : needReview ? (
//         <span className="taskStatus d_flex">
//           <img src={images.review} alt="Need Review" />
//           Need Review
//         </span>
//       ) : !isProject ? (
//         <span className="taskStatus d_flex">
//           <img src={images.inProgress} alt="In Progress" />
//           In Progress
//         </span>
//       ) : null}

//       <div className="d_flexBetween">
//         <p className="title">{title}</p>

//         <span className="d_flex flex-column" style={{ alignItems: "flex-end" }}>
//           <p className="time">{time}</p>
//           {!isProject && <p className="deadline">Deadline: {deadline}</p>}
//         </span>
//       </div>
//       {isProject && !isCompleted && (
//         <div className="mt-2">
//           <div
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               marginBottom: "4px",
//             }}
//           >
//             <p className="progressText">In-Progress</p>
//             <p className="progressText">{progress}%</p>
//           </div>
//           <div
//             style={{
//               width: "100%",
//               height: "6px",
//               backgroundColor: "#fff",
//               borderRadius: "5px",
//             }}
//           >
//             <div
//               style={{
//                 width: `${progress}%`,
//                 height: "100%",
//                 backgroundColor: "#1B4471",
//                 borderRadius: "5px",
//               }}
//             ></div>
//           </div>
//         </div>
//       )}

//       <p className="para mt-2">{description}</p>
//     </div>
//   );
// };

// export default TaskCard;

