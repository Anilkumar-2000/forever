import React from 'react'

import "./SubscribeLetter.css"

const SubscribeLetter = () => {
  return (
    <div className='subscribe-letter'>
      <h2>Subscribe now & get 20% off</h2>
    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
    <div className='subscribe-letter-input-container' >
      <input type="text"  className='subscribe-letter-input' placeholder='Enter your email Id'   />
      <button>Subscribe</button>
    </div>
    </div>
  )
}

export default SubscribeLetter
