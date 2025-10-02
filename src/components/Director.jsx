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

// const socket = io("https://b1m8rn2c-5000.inc1.devtunnels.ms/") // your signaling server
const socket = io("https://multicam.onrender.com") // your signaling server

export const Director = () => {
    const [peerId, setPeerId] = useState("")
    const [peers, setPeers] = useState({})
    const videoGridRef = useRef(null)
    const peerInstance = useRef(null)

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

    const [show, setShow] = useState(false)
    const [loading, setLoading] = useState(false)


    const join = () => {
        console.log("loading")
        setLoading(true)
        const myPeer = new Peer()

        myPeer.on("open", (id) => {
            setPeerId(id)
            socket.emit("join-room", id)
        })

        myPeer.on("call", (call) => {
            navigator.mediaDevices.getUserMedia({
                video: true,
                audio: true
            }).then((stream) => {
                setShow(true)
                call.answer()
                call.on("stream", (remoteStream) => {
                    addVideoStream(remoteStream)
                })
            })
        })

        // peerInstance.current = myPeer

        // call()
    }


    const call = () => {
        console.log("working")
        navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        }).then((stream) => {
            addVideoStream(stream)

            socket.on("user-connected", (userId) => {
                const call = peerInstance.current.call(userId, stream)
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

    const addVideoStream = (stream) => {
        if (addedStreams.current.has(stream.id)) return

        addedStreams.current.add(stream.id)
        const editDiv = document.createElement("div")
        editDiv.classList = "editDiv"
        const video = document.createElement("video")
        video.srcObject = stream
        video.autoplay = true
        video.playsInline = true
        editDiv.appendChild(video)
        videoGridRef.current.appendChild(editDiv)
    }







    const [currentIndex, setCurrentIndex] = useState(0);

    const scrollToIndex = (index) => {
        const container = videoGridRef.current;
        const children = container?.children;
        if (children && children[index]) {
            container.scrollTo({
                left: children[index].offsetLeft,
                behavior: "smooth",
            });
        }
    };

    const handleNext = () => {
        const container = videoGridRef.current;
        const total = container?.children.length || 0;
        const newIndex = (currentIndex + 1) % total;
        setCurrentIndex(newIndex);
        scrollToIndex(newIndex);
    };

    const handlePrev = () => {
        const container = videoGridRef.current;
        const total = container?.children.length || 0;
        const newIndex = (currentIndex - 1 + total) % total;
        setCurrentIndex(newIndex);
        scrollToIndex(newIndex);
    };

    // Attach a MutationObserver to watch for added video nodes
    useEffect(() => {
        const observer = new MutationObserver(() => {
            // Reset to the first video if videos are added
            setCurrentIndex((prev) => Math.min(prev, videoGridRef.current.children.length - 1));
        });

        if (videoGridRef.current) {
            observer.observe(videoGridRef.current, { childList: true });
        }

        return () => observer.disconnect();
    }, []);
    return (
        <div>
            {/* {show ? "" :
                <div className='main'>
                    <button onClick={() => join()}>Connect to the Screens</button>
                </div>
            }
            {show ? <><div className='arrowBtn'>
                <button onClick={handlePrev}>Previous</button>
                <button onClick={handleNext}>Next</button>
            </div>
                <div id="carousel" ref={videoGridRef} className='videoGrid'></div></>
                : ""} */}

            {show ? "" : <div className='main'>
                <button onClick={() => join()}>{(loading) ? "loading...." : "Connect to the Screens"}</button>
            </div>}
            {show ? <div className='arrowBtn'>
                <button onClick={handlePrev}>Previous</button>
                <button onClick={handleNext}>Next</button>
            </div> : ""}
            <div id="carousel" ref={videoGridRef} className='videoGrid'></div>
        </div>
    )
}
