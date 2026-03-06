import "./app.scss"
import { useState } from 'react'
import Dock from "./components/Dock"
import Nav from "./components/Nav"
import Github from "./windows/Github"
import Note from "./windows/Note"
import Resume from "./windows/Resume"
import Spotify from "./windows/Spotify"
import Cli from "./windows/Cli"

function App() {

  const [windows, setWindows] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    cli: false
  })

  return (
    <main>
      <Nav/>
      <Dock windowState={windows} setWindowState={setWindows} />
      {windows.github && <Github windowName="github" setWindowState={setWindows} />}
      {windows.note && <Note windowName="note" setWindowState={setWindows} />}
      {windows.resume && <Resume windowName="resume" setWindowState={setWindows} />}
      {windows.spotify && <Spotify windowName="spotify" setWindowState={setWindows} />}
      {windows.cli && <Cli windowName="cli" setWindowState={setWindows} />}
    </main>
  )
}

export default App
