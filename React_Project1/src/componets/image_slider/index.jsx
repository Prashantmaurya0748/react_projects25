import React from "react";
import { useState, useEffect } from "react";
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from "react-icons/bs";
import "./style.css";
const ImageSlider = ({ url, limit = 5, page = 1 }) => {
  const [images, setImages] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(true);

  let fetchImages = async (geturl) => {
    try {
      setLoading(true);
      let responce = await fetch(`${geturl}?page=${page}&limit=${limit}`);
      let data = await responce.json();

      if (data) {
        setImages(data);
        setLoading(false);
      }
    } catch (e) {
      setErrorMsg(e.message);
      setLoading(false);
    }
  };

  let handlePreviouse = () => {
    setCurrentSlide(currentSlide === 0 ? images.length - 1 : currentSlide - 1);
  };
  let handleNext = () => {
    setCurrentSlide(currentSlide === images.length - 1 ? 0 : currentSlide + 1);
  };

  useEffect(() => {
    if (url !== " ") fetchImages(url);
  }, [url]);

  console.log(images);
  if (loading) {
    return <div>Loading image</div>;
  }

  if (errorMsg !== null) {
    return <div>Error occured</div>;
  }

  return (
    <div className="container">
      <BsArrowLeftCircleFill
        onClick={handlePreviouse}
        className="arrow arrow-left"
      />
      {images && images.length
        ? images.map((imageItem,index) => (
            <img
              key={imageItem.id}
              alt={imageItem.download_url}
              src={imageItem.download_url}
              className={
                currentSlide === index
                  ? "current-image"
                  : "current-image hide-current-image"
              }
            />
          ))
        : null}
      <BsArrowRightCircleFill
        onClick={handleNext}
        className="arrow arrow-right"
      />
      <span className="circle-indicators">
        {images && images.length
          ? images.map((_, index) => (
              <button key={index}onClick={() => setCurrentSlide(index)} className={currentSlide===index ? "current-indicators" : "current-indicators inactive-indicators" }></button>
            ))
          : null}
      </span>
    </div>
  );
};

export default ImageSlider;
