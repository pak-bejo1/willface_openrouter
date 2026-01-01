"use client"
import React, {useRef, useState, useEffect, useMemo} from 'react'
import Webcam from 'react-webcam'
function Camera() {
    const webcamRef = useRef(null);
    const resultRef = useRef(null);
    const canvasRef = useRef(null);

    const [photoDataUrl, setPhotoDataUrl] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const videoConstraints = useMemo(
      () => ({
        facingMode: "user",
        width: {ideal: 1280},
        height: {ideal: 720},
        frameRate: {ideal: 30, max: 60}
      }), []
    )

    function capturePhoto() {
        const video = webcamRef.current?.video;
        const canvas = canvasRef.current;
    }
  return (
    <div >
      <div className='relative w-full rounded-2xl overflow-hidden bg-black'></div>
      <Webcam 
      ref={webcamRef}
      audio={false}
      videoConstraints={videoConstraints}
      className={`w-full aspect-[9/16]`}
      mirrored
      screenshotFormat='image/jpeg'
      screenshotQuality={0.9}
      />
    </div>
  )
}

export default Camera