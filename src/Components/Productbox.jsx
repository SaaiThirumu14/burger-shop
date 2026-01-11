import React from 'react'

const Productbox = (props) => {
  return (
    <div>
        <div className='a-b-img'>
        <img src={props.img} alt=''/>
    </div>

    <div className='a-b-text'>
        <h2>{props.title}</h2>
        <button className='productbox-button'>Order Now</button>
    </div>
    </div>
  )
}

export default Productbox