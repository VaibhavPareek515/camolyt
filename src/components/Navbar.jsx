import React from 'react'
import { FaCamera } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';


export const Navbar = () => {

    const navi = useNavigate()

    return (
        <div className='nav'>
            <button className='logoBtn' onClick={() => navi("/")}>
                <div className='logo'>
                    <FaCamera />
                    <p className='navbar'>CamoLyt</p>
                </div>
            </button>

            <div className='navBtn'>
                <button><Link to={"/director"}>Open Director</Link></button>
                <button><Link to={"/room/abc"}>Add Camera</Link></button>
            </div>
        </div>
    )
}
