// import React, { useEffect, useRef, useState } from 'react'
// import { io } from "socket.io-client"
// import Peer from 'peerjs'
// import Slider from "react-slick";


// const socket = io("http://localhost:5000/")
// export const Room = () => {
//     const [peerId, setPeerId] = useState("")
//     const [peers, setPeers] = useState({})
//     const [remotePeerValue, setRemotePeerValue] = useState("")
//     const remoteVideoStream = useRef(null)
//     const userVideoRef = useRef(null)
//     const videoGrid = useRef(null)
//     const peerInstance = useRef(null)
//     var settings = {
//         dots: true,
//         infinite: true,
//         speed: 500,
//         slidesToShow: 1,
//         slidesToScroll: 1
//     };

//     useEffect(() => {
//         const myPeer = new Peer()

//         myPeer.on("open", (id) => {
//             setPeerId(id)
//         })

//         myPeer.on("call", (call) => {
//             navigator.mediaDevices.getUserMedia({
//                 video: true,
//                 audio: true
//             }).then((stream) => {
//                 userVideoRef.current.srcObject = stream
//                 userVideoRef.current.play()

//                 socket.on("user-connected", (userId) => {
//                     const call = myPeer.call(userId, stream)
//                     call.on("stream", (remoteStream) => {
//                         addVideoStream(remoteStream)
//                     })
//                     setPeers(prev => ({ ...prev, [userId]: call }))
//                 })

//                 socket.on("user-disconnected", (userId) => {
//                     if (peers[userId]) {
//                         peers[userId].close()
//                         setPeers(prev => {
//                             const updated = { ...prev }
//                             delete updated[userId]
//                             return updated
//                         })
//                     }
//                 })
//             })
//         })

//         peerInstance.current = myPeer
//     }, [])

//     const call = (remotePeerId) => {
//         navigator.mediaDevices.getUserMedia({
//             video: true,
//             audio: true
//         }).then((stream) => {

//             userVideoRef.current.srcObject = stream
//             userVideoRef.current.play()

//             const call = peerInstance.current.call(remotePeerId, stream)

//             call.on("stream", (remoteStream) => {

//                 // remoteVideoStream.current.srcObject = remoteStream
//                 // remoteVideoStream.current.play()
//                 addVideoStream(remoteStream)
//             })
//         })
//     }

//     const addVideoStream = (stream) => {
//         const video = document.createElement("video")
//         video.srcObject = stream
//         video.autoplay = true
//         video.playsInline = true
//         video.style.width = "30px"
//         video.style.margin = "10px"
//         videoGridRef.current.appendChild(video)
//     }

//     return (
//         <div>
//             <div>
//                 <p>{peerId}</p>
//                 <input type="text" value={remotePeerValue} onChange={(e) => setRemotePeerValue(e.target.value)} />
//                 <button onClick={() => call(remotePeerValue)}>Call</button>
//             </div>
//             <div ref={videoGrid}></div>
//             <video ref={userVideoRef} />
//             <video ref={remoteVideoStream} />
//         </div>
//     )
// }


import React, { useEffect, useRef, useState } from 'react'
import Peer from 'peerjs'
import io from 'socket.io-client'
import { useNavigate, useParams } from 'react-router-dom'
import { MdCallEnd } from "react-icons/md";

// const socket = io("https://b1m8rn2c-5000.inc1.devtunnels.ms/") // your signaling server
const socket = io("https://multicam.onrender.com") // your signaling server
export const Room = () => {
    const { roomId } = useParams()
    const [peerId, setPeerId] = useState("")
    const [peers, setPeers] = useState({})
    const videoGridRef = useRef(null)
    const peerInstance = useRef(null)
    const [isAll, setIsAll] = useState(null)

    useEffect(() => {
        // const myPeer = new Peer()

        // myPeer.on("open", (id) => {
        //     setPeerId(id)
        //     socket.emit("join-room", id)
        // })

        // myPeer.on("call", (call) => {
        //     navigator.mediaDevices.getUserMedia({
        //         video: true,
        //         audio: true
        //     }).then((stream) => {
        //         call.answer(stream)
        //         call.on("stream", (remoteStream) => {
        //             addVideoStream(remoteStream)
        //         })
        //     })
        // })

        // peerInstance.current = myPeer


    }, [])

    const join = () => {

        // myPeer.on("open", (id) => {
        //     setPeerId(id)
        //     socket.emit("join-room", id)
        // })

        // myPeer.on("call", (call) => {
        //     navigator.mediaDevices.getUserMedia({
        //         video: true,
        //         audio: true
        //     }).then((stream) => {
        //         call.answer(stream)
        //         call.on("stream", (remoteStream) => {
        //             addVideoStream(remoteStream)
        //         })
        //     })
        // })

        peerInstance.current = myPeer

        call()
    }


    const call = () => {
        setConnect(true)
        const myPeer = new Peer()

        console.log("working")
        navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: { exact: "environment" }, // back camera
            },
            // video: true,
            audio: true
        }).then((stream) => {
            addVideoStream(stream, true)

            socket.on("user-connected", (userId) => {
                const call = myPeer.call(userId, stream)
                call.on("stream", (remoteStream) => {
                    addVideoStream(remoteStream)
                })
                setPeers(prev => ({ ...prev, [userId]: call }))
            })

            socket.on("user-disconnected", (userId) => {
                if (peers[userId]) {
                    peers[userId].close()
                    setPeers(prev => {
                        const updated = { ...prev }
                        delete updated[userId]
                        return updated
                    })
                }
            })
        })
    }

    const addedStreams = useRef(new Set())

    const addVideoStream = (stream, isSelf = false) => {
        if (addedStreams.current.has(stream.id)) return
        setIsAll(roomId)

        // if (setIsAll) return;

        addedStreams.current.add(stream.id)

        const video = document.createElement("video")
        video.srcObject = stream
        video.autoplay = true
        video.playsInline = true

        if (isSelf) {
            video.muted = true;
        }


        videoGridRef.current.appendChild(video)
    }

    const [connect, setConnect] = useState(false)

    const navi = useNavigate()


    return (
        <div>
            {
                !connect ?
                    <button className='roomConnectButton' onClick={() => call()}>Connect Camera</button>
                    :
                    <button className='roomConnectButton2' onClick={() => navi("/")}><MdCallEnd /></button>
            }
            {/* <h3>Your ID: {peerId}</h3> */}
            <div ref={videoGridRef} className='roomVideoRef'></div>
        </div>
    )
}
