import React, { useEffect } from "react";
import { useState } from "react";
import "./style.css";

const RandomColor = () => {
  const [typeOfColor, setTypeOfColor] = useState("hex");
  const [color, setColor] = useState("#000000");

  let utilityfunction = (length) => {
    return Math.floor(Math.random() * length);
  };

  let handleCreateRandomHexColor = () => {
    const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
    let hexColor = "#";
    for (let i = 0; i < 6; i++) {
      hexColor += hex[utilityfunction(hex.length)];
    }

    setColor(hexColor);
  };

  let handleCreateRandomRgbColor = () => {

    let r=utilityfunction(256);
    let g=utilityfunction(256);
    let b=utilityfunction(256);

    setColor(`rgb(${r},${g},${b})`)
  };

  useEffect(()=>{
    if(typeOfColor=='hex'){
      handleCreateRandomHexColor();
    }else{
      handleCreateRandomRgbColor();
    }
  },[typeOfColor])
  return (
    <div
      className="random-color-page"
      style={{
        backgroundColor: color,
      }}
    >
      <div className="random-color-card">
        <div className="random-color-modes">
          <button onClick={() => setTypeOfColor("hex")}>Create Hex color</button>
          <button onClick={() => setTypeOfColor("rgb")}>Create RGB color</button>
        </div>
        <button
          className="generate-button"
          onClick={
            typeOfColor === "hex"
              ? handleCreateRandomHexColor
              : handleCreateRandomRgbColor
          }
        >
          Generate random color
        </button>

        <div className="random-color-value">
          <h3>{typeOfColor==='rgb' ? "RGB color" : "HEX Color"}</h3>
          <h3>{color}</h3>
        </div>
      </div>
    </div>
  );
};

export default RandomColor;
