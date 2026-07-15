import React from "react";
import { images } from "../assets/images";

const TeamCard = ({
  showDelete = false,
  image = images.person1,
  name = "John Doe",
  desc = "Project Manager",
  showButton = true,
  buttonText = "Assign",
  onClick,
}) => {
  return (
    <div className="personCard teamCard" onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}>
      {showDelete && (
        <span className="deleteIcon d_flex">
          <img src={images.deleteIcon} alt="delete" />
        </span>
      )}

      <div className="personCardContent d_flex flex-column">
        <div className="personImg">
          <img src={image} alt={name} />
        </div>

        <div className="personInfo">
          <h4>{name}</h4>
          <p className="para mb-0">{desc}</p>
        </div>

        {showButton && (
         <span className="teamButton">
            {buttonText}
         </span>
        )}
      </div>
    </div>
  );
};

export default TeamCard;
