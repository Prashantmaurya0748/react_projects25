import React from "react";
import {FaStar} from "react-icons/fa"
import { useState } from "react";
import "./style.css";




const Star_rating = ({noOfStars}) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  let handleClick = (index)=>{
      setRating(index);
  }

   let handleMouseEnter = (index)=>{
      setHover(index);
  }

   let handleMouseLeave = (index)=>{
      setHover(rating);
  }

  return (
    <div className="star-rating">
      {[...Array(noOfStars)].map((elam, index) => {
        index += 1;

        return (
          <FaStar 
          key={index}
          className={(index<=(hover || rating)) ? "active" : "nonactive" }
          onClick={()=>handleClick(index)}
          onMouseEnter={()=>handleMouseEnter(index)}
          onMouseLeave={()=>handleMouseLeave(index)}

          />
        )
      })}
    </div>
  );
};

export default Star_rating;
