function VideoBackground() {
  return (
    <div className="video-background">
      <video
        className="video-background__video"
        autoPlay
        loop
        muted
        playsInline
        poster=""
        src="/aurora-background.mp4"
      />
    </div>
  )
}

export default VideoBackground
