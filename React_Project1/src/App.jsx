import React from 'react'
import Accordian from './componets/accordian'
import RandomColor from './componets/random-color'
import Star_rating from './componets/star-rating/Star_rating'
import ImageSlider from './componets/image_slider'
import LoadMoreData from './componets/load-more-data'
import QrCodeGenrator from './componets/qr_code/qrCodeGenrator'
import DarkLight from './componets/dark_light/DarkLight'
import ScrollIndicators from './componets/scroll-indicaotors/ScrollIndicators'
import TabTest from './componets/custom-tabs/TabTest'
import Model_test from './componets/custom_model_popup/Model_test'
const App = () => {
  return (
    <div className='flex justify-between'>

      {/* <Accordian/> */}
      {/* <RandomColor/> */}
      {/* <Star_rating noOfStars={10}/>*/}
      {/* <ImageSlider url={'https://picsum.photos/v2/list'} page={'1'} limit={'10'} /> */}
      {/* <LoadMoreData/> */}
      {/* <QrCodeGenrator/> */}
      {/* <DarkLight/> */}
      {/* <ScrollIndicators/> */}
      {/* <TabTest/> */}
      <Model_test/>
      
    </div>
  )
}

export default App
