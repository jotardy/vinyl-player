import { useAudio } from '../../context/AudioContext'
import './VinylDisc.css'

export default function VinylDisc() {
  const { isPlaying, hasTrack } = useAudio()

  return (
    <div className={`vinyl-disc ${isPlaying ? 'spinning' : ''} ${hasTrack ? 'has-track' : ''}`}>
      <div className="vinyl-grooves">
        <div className="groove groove-1"></div>
        <div className="groove groove-2"></div>
        <div className="groove groove-3"></div>
        <div className="groove groove-4"></div>
        <div className="groove groove-5"></div>
      </div>
      <div className="vinyl-label">
        <div className="label-text">VINYL</div>
        <div className="label-rpm">33 RPM</div>
      </div>
      <div className="vinyl-center"></div>
    </div>
  )
}
