import { useAudio } from '../../context/AudioContext'

export default function PlayPauseButton() {
  const { isPlaying, hasTrack, togglePlayPause } = useAudio()

  return (
    <button
      className={`play-pause-button ${isPlaying ? 'playing' : ''}`}
      onClick={togglePlayPause}
      disabled={!hasTrack}
      aria-label={isPlaying ? 'Pause' : 'Play'}
    >
      {isPlaying ? (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </svg>
      ) : (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5.14v14.72a1 1 0 001.5.86l11-7.36a1 1 0 000-1.72l-11-7.36a1 1 0 00-1.5.86z" />
        </svg>
      )}
    </button>
  )
}
