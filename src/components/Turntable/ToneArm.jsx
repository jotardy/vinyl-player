import { useAudio } from '../../context/AudioContext'
import './ToneArm.css'

export default function ToneArm() {
  const { isPlaying } = useAudio()

  return (
    <div className={`tone-arm ${isPlaying ? 'playing' : ''}`}>
      <div className="arm-base"></div>
      <div className="arm-shaft">
        <div className="arm-head">
          <div className="arm-cartridge"></div>
          <div className="arm-needle"></div>
        </div>
      </div>
    </div>
  )
}
