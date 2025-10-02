import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import main from "../assets/main.mp4"
import v from "../assets/video.mp4"
export const Home = () => {

    const navi = useNavigate()

    return (
        <div className='home'>
            <main>
                <video src={main} autoPlay loop muted></video>
                <div className='heading'>
                    <h1>Multiple Cameras,</h1>
                    <h1>One Streamlined Vision.</h1>
                </div>
                <button className='meetBtn' onClick={() => navi("/meet")}>Meet</button>
            </main>
            <div className='demo'>
                <video src={v} autoPlay muted loop></video>
            </div>
        </div>
    )
}
