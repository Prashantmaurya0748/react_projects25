import React from 'react'
import Accordian from './componets/accordian'
import RandomColor from './componets/random-color'
import Star_rating from './componets/star-rating/Star_rating'

const App = () => {
  return (
    <div className='App'>

      {/* <Accordian/> */}
      {/* <RandomColor/> */}
      <Star_rating noOfStars={10}/>     
    </div>
  )
}

export default App
