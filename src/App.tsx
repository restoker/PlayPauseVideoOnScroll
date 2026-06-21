

function App() {

  return (
    <>
      <div className="demo-video">
        <div className="demo-video__before"></div>
        <div data-video="playpause" className="cover-video">
          <video className="cover-video__video" src="https://osmo.b-cdn.net/resource-media/play-pause-resource-RostislavUzunov.mp4" muted loop webkit-playsinline playsInline></video>
        </div>
      </div>
    </>
  )
}

export default App
