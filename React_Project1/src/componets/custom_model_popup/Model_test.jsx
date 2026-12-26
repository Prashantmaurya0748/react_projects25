import React from 'react'
import { useState } from 'react';
import Model from './Model';

const Model_test = () => {
    const [showModelPopup, setShowModelPopup] = useState(false);
  return (
    <div>
      <button onClick={()=>setShowModelPopup((prev)=>!prev)}>open Model popup</button>
      {showModelPopup && <Model body = {<div>customized body</div>} setShowModelPopup={setShowModelPopup} />}
    </div>
  )
}

export default Model_test
 