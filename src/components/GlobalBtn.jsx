import React from "react";
import { Link } from "react-router-dom";

const GlobalBtn = ({ text, route, onClick }) => {
  if (onClick) {
    return (
      <button
        type="button"
        className="cta"
        onClick={onClick}
      >
        {text}
      </button>
    );
  }
  return (
    <Link to={route} style={{ textDecoration: 'none' }}>
      <button
        className="cta"
      >
        {text}
      </button>
    </Link>
  );
};

export default GlobalBtn;
