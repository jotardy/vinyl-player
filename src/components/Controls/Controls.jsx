import PlayPauseButton from './PlayPauseButton'
import ProgressBar from './ProgressBar'
import VolumeSlider from './VolumeSlider'
import './Controls.css'

export default function Controls() {
  return (
    <div className="controls">
      <div className="controls-main">
        <PlayPauseButton />
        <ProgressBar />
      </div>
      <VolumeSlider />
    </div>
  )
}
