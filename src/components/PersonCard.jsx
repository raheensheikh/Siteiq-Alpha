import React from "react";
import { Link } from "react-router-dom";
import { images } from "../assets/images";

const PersonCard = ({
  showDelete = false,
  image = images.person1,
  name = "John Doe",
  designation = "Project Manager",
  showButton = true,
  buttonText = "Assign",
  buttonRoute,
  onClick,
}) => {
  return (
    <div className="personCard">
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
          <p className="para mb-0">{designation}</p>
        </div>

        {showButton && (
          onClick ? <button className="cta" onClick={onClick}>{buttonText}</button> :
          buttonRoute ? <Link to={buttonRoute} className="cta">{buttonText}</Link> :
          <button className="cta">{buttonText}</button>
        )}
      </div>
    </div>
  );
};

export default PersonCard;
