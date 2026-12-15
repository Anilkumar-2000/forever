import React from 'react'
import { assets } from '../../assets/assets'

import "./Policy.css"


const Policy = () => {
  return (
    <div className='policy'>
        <div className='policy-features' >
            <img src={assets.exchange_icon} className='policy-img'   />
            <p className='policy-name' >Easy Exchange Policy</p>
            <p className='policy-description' >We offer hassle free  exchange policy</p>
        </div>
        <div className='policy-features' >
            <img src={assets.quality_icon} className='policy-img'   />
            <p className='policy-name' >7 Days Return Policy</p>
            <p className='policy-description' >We provide 7 days free return policy </p>
        </div>
        <div className='policy-features' >
           <img src={assets.support_img} className='policy-img'   />
            <p className='policy-name' >Best Customer Support</p>
            <p className='policy-description' >We provide 24/7 customer support</p>
        </div>      
    </div>
  )
}

export default Policy
