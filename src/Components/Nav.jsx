import React from  "react"
import { Link } from "react-router-dom"
 const Nav=()=>{
    return(
        <>
        <nav>
            Nav
            <Link to={'/'}> <p>Home</p></Link>
            <Link to={'/About'}> <p>About</p></Link>
        </nav>
        </>

    
    )
}
export default Nav

