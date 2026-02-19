import React from 'react'
import "./NavBar.css"

const NavBar = () => {
  return (
    <div>
      <div className="nav">
        <img src="public\images\logo.svg" alt="logo" />
        <div className='units'>
            <img src="public\images\icon-units.svg" alt="icon-units" />
            <span>Units</span>
            <img src="public\images\icon-dropdown.svg" alt="icon-dropdown" />
        </div>
      </div>
    </div>
  )
}

export default NavBar
