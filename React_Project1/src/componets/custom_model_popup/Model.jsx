import React from "react";
import "./style.css";

const Model = ({ id, header, body, footer ,setShowModelPopup}) => {
  return (
    <div id={id || "model"} className="model">
      <div className="content">
        <div className="header">
          <span onClick={()=>setShowModelPopup((prev)=>!prev)} className="close-model-icon">&times;</span>
          <h2>{header ? header : "Header"}</h2>
        </div>
        <div className="body">
          {body ? (
            body
          ) : (
            <div>
              <p>this is our model body</p>
            </div>
          )}
        </div>
        <div className="footer">{footer ? footer : <h2> footer</h2>}</div>
      </div>
    </div>
  );
};

export default Model;
