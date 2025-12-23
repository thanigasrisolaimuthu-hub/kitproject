import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate=useNavigate();
    function gta(){
        navigate('/about')
    }
  return (
    <>
    <section>
        Home Section
        <button onClick={gta}>Go to About</button>
    </section>
    </>

  )
}

export default Home
