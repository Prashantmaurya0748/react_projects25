import React from 'react'
import Tabs from './Tabs'

const TabTest = () => {
    const tabs= [ 
        {
            lable: 'Tab 1',
            content : <div>this is content for tab1</div>
        },
        {
            lable: 'Tab 2',
            content : <div>this is content for tab2</div>
        },

        {
            lable: 'Tab 3',
            content : <h1>Some random content</h1>
        }

    ]

    let handleChange = (getcurrent_index) =>{
        console.log(getcurrent_index);
    }
  return (
    <Tabs tabsContent={tabs} onChange={handleChange}/>
  )
}

export default TabTest
