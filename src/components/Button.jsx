import React from "react";
import btnIcon from "../assets/button-icon.png";

export default function Button({ text, onClick }) {
  return (
    <div className="">
      <button
        onClick={onClick}
        className="text-base hover:font-semibold text-primary flex items-center gap-1 cursor-pointer"
      >
        {text}
        <img src={btnIcon} alt="button icon" />
      </button>
    </div>
  );
}
