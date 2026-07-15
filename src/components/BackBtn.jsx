import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

const BackBtn = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="cta backBtn" // Bootstrap button (optional)
    >
      <FontAwesomeIcon icon={faArrowLeft} />
    </button>
  );
};

export default BackBtn;