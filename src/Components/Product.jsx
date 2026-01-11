import React from 'react'
import Productbox from './Productbox'
import s1 from '../images/s1.png'
import s2 from '../images/s2.png'
const Product = () => {
  return (
    <div id='products'>
        <h1>Choose & Enjoy</h1>
        <p>make your product more on you wish and enjoy your food</p>
        <div className='a-container'>
            <Productbox img={s1} title="Luger Burger" />
            <Productbox img={s2} title="Luger Burger" />
            <Productbox img={s1} title="Luger Burger" /> 
        </div>
    </div>
  )
}

export default Product