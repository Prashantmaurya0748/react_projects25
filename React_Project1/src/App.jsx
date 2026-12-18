import React from 'react'
import Accordian from './componets/accordian'
import RandomColor from './componets/random-color'
import Star_rating from './componets/star-rating/Star_rating'
import ImageSlider from './componets/image_slider'
import LoadMoreData from './componets/load-more-data'

const App = () => {
  return (
    <div className='App'>

      {/* <Accordian/> */}
      {/* <RandomColor/> */}
      {/* <Star_rating noOfStars={10}/>*/}
      {/* <ImageSlider url={'https://picsum.photos/v2/list'} page={'1'} limit={'10'} /> */}
      <LoadMoreData/>
      
    </div>
  )
}

export default App
