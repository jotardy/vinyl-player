import { useAudio } from '../../context/AudioContext'
import './TrackInfo.css'

export default function TrackInfo() {
  const { fileName, hasTrack, isPlaying } = useAudio()

  if (!hasTrack) return null

  return (
    <div className="track-info">
      <div className={`equalizer ${isPlaying ? 'playing' : ''}`}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
      <p className="track-name">{fileName}</p>
    </div>
  )
}
