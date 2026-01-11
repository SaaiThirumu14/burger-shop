import React from 'react'
import about from '../images/about.png'
const About = () => {
  return (
    <div id='about'>
        <div className='about-text'>
            <h1>UPCOMING EVENT</h1>
            <p>
                Lorem ipsum dolor sit amet consectetur adipiscing elit.ipsa enum cum expedits voluptas ratime beatae sunt incident,in delectus doloremque
            </p>
        </div>
        <div className='about-image'>
            <img src={about} alt="" />
        </div>
    </div>
  )
}

export default About