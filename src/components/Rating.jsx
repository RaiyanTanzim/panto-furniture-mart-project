import React from "react";
import { TiStarFullOutline, TiStarOutline } from "react-icons/ti";

export default function Rating({ rating }) {
  const totalStars = 5;
  return (
    <div className="flex space-x-1 mt-2">
      {Array.from({ length: totalStars }, (_, index) => {
        const starIndex = index + 1;
        return starIndex <= rating ? (
          <TiStarFullOutline key={index} className="text-yellow-500" />
        ) : (
          <TiStarOutline key={index} className="text-gray-400" />
        );
      })}
    </div>
  );
}
