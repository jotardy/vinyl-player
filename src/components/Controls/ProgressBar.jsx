import { useAudio } from '../../context/AudioContext'
import { formatTime } from '../../utils/formatTime'

export default function ProgressBar() {
  const { currentTime, duration, hasTrack, seek } = useAudio()

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  const handleClick = (e) => {
    if (!hasTrack || !duration) return

    const bar = e.currentTarget
    const rect = bar.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percentage = clickX / rect.width
    const newTime = percentage * duration

    seek(newTime)
  }

  return (
    <div className="progress-container">
      <span className="time-display">{formatTime(currentTime)}</span>
      <div
        className={`progress-bar ${hasTrack ? '' : 'disabled'}`}
        onClick={handleClick}
      >
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
        <div
          className="progress-thumb"
          style={{ left: `${progress}%` }}
        />
      </div>
      <span className="time-display">{formatTime(duration)}</span>
    </div>
  )
}
