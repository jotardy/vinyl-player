import { AudioProvider } from './context/AudioContext'
import Turntable from './components/Turntable/Turntable'
import Controls from './components/Controls/Controls'
import FileUploader from './components/FileUploader/FileUploader'
import TrackInfo from './components/TrackInfo/TrackInfo'
import './App.css'

function App() {
  return (
    <AudioProvider>
      <div className="app">
        <h1 className="app-title">Vinyl Player</h1>
        <Turntable />
        <TrackInfo />
        <Controls />
        <FileUploader />
      </div>
    </AudioProvider>
  )
}

export default App
