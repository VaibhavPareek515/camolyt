import React, { useEffect, useRef, useState } from 'react'
import Peer from 'peerjs'
import io from 'socket.io-client'

// const socket = io("http://localhost:5000") // your signaling server
const socket = io("https://multicam.onrender.com") // your signaling server


export const Direct = () => {
    const [peerId, setPeerId] = useState("")
    const [peers, setPeers] = useState({})
    const videoGridRef = useRef(null)
    const peerInstance = useRef(null)


    const call = () => {

    }

    useEffect(() => {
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
                call.answer()
                call.on("stream", (remoteStream) => {
                    addVideoStream(remoteStream)
                })
            })
        })

        peerInstance.current = myPeer



        // navigator.mediaDevices.getUserMedia({
        //     video: true,
        //     audio: true
        // }).then((stream) => {
        //     addVideoStream(stream, true)

        //     socket.on("user-connected", (userId) => {
        //         const call = myPeer.call(userId, stream)
        //         call.on("stream", (remoteStream) => {
        //             addVideoStream(remoteStream)
        //         })
        //         setPeers(prev => ({ ...prev, [userId]: call }))
        //     })

        //     socket.on("user-disconnected", (userId) => {
        //         if (peers[userId]) {
        //             peers[userId].close()
        //             setPeers(prev => {
        //                 const updated = { ...prev }
        //                 delete updated[userId]
        //                 return updated
        //             })
        //         }
        //     })
        // })


    }, [])

    const addedStreams = new Set()
    const [videoCount, setVideoCount] = useState(0)


    const addVideoStream = (stream, isSelf = false) => {
        if (addedStreams.has(stream.id)) return
        addedStreams.add(stream.id)

        const video = document.createElement("video")
        video.srcObject = stream
        video.autoplay = true
        video.playsInline = true

        if (isSelf) {
            video.muted = true;
        }

        videoGridRef.current.appendChild(video)

        const videoElements = videoGridRef.current.querySelectorAll("video")
        setVideoCount(videoElements.length)
    }
    const [activeVideoIndex, setActiveVideoIndex] = useState(1)


    useEffect(() => {
        const videos = videoGridRef.current?.querySelectorAll("video") || []

        videos.forEach((video, index) => {
            if (activeVideoIndex === null) {
                video.style.opacity = 1 // reset all if none selected
            } else {
                video.style.opacity = index === activeVideoIndex ? 1 : 0
            }
        })
    }, [activeVideoIndex])

    const videoContainerRef = useRef(null)

    // const [mediaRecorder, setMediaRecorder] = useState(null)
    // const [recordedChunks, setRecordedChunks] = useState([])


    // const startRecording = async () => {
    //     try {
    //         const stream = await navigator.mediaDevices.getDisplayMedia({
    //             video: {
    //                 // Optional: to restrict to a single tab/window
    //                 displaySurface: 'browser'
    //             },
    //             audio: false // Or true if you want mic/speaker capture
    //         })

    //         const recorder = new MediaRecorder(stream)
    //         recorder.ondataavailable = (event) => {
    //             if (event.data.size > 0) {
    //                 setRecordedChunks(prev => [...prev, event.data])
    //             }
    //         }

    //         recorder.onstop = () => {
    //             const blob = new Blob(recordedChunks, { type: "video/webm" })
    //             const url = URL.createObjectURL(blob)

    //             const a = document.createElement("a")
    //             a.href = url
    //             a.download = "screen-recording.webm"
    //             a.click()
    //             URL.revokeObjectURL(url)

    //             setRecordedChunks([])
    //         }

    //         recorder.start()
    //         setMediaRecorder(recorder)
    //     } catch (err) {
    //         console.error("Failed to start screen recording:", err)
    //     }
    // }


    // const stopRecording = () => {
    //     if (mediaRecorder) {
    //         mediaRecorder.stop()
    //         setMediaRecorder(null)
    //     }
    // }


    return (
        <div>
            <div className='slideNoHolder'>
                {Array.from({ length: videoCount }).map((q, i) => (
                    <button
                        key={i}
                        onClick={() => setActiveVideoIndex(i)}
                        style={{
                            backgroundColor: activeVideoIndex === i ? 'black' : 'white',
                            color: activeVideoIndex === i ? 'white' : 'black',
                        }}
                    >{i + 1}</button>
                ))}
            </div>
            {/* <h3>Your ID: {peerId}</h3> */}
            {/* <button onClick={() => call()}>call</button> */}
            <div ref={videoContainerRef}>
                <div ref={videoGridRef} className='videoGridMeet directorRef'></div>
            </div>

        </div>
    )
}
