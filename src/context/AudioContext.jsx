import { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react'

const AudioContext = createContext(null)

export function AudioProvider({ children }) {
  const audioRef = useRef(new Audio())
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [fileName, setFileName] = useState('')
  const [hasTrack, setHasTrack] = useState(false)

  useEffect(() => {
    const audio = audioRef.current

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handleLoadedMetadata = () => {
      setDuration(audio.duration)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
      audio.currentTime = 0
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  const loadAudio = useCallback((file) => {
    const audio = audioRef.current

    if (audio.src) {
      URL.revokeObjectURL(audio.src)
    }

    audio.pause()
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(0)

    const url = URL.createObjectURL(file)
    audio.src = url
    audio.load()

    setFileName(file.name.replace(/\.[^/.]+$/, ''))
    setHasTrack(true)
  }, [])

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current

    if (!hasTrack) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play()
      setIsPlaying(true)
    }
  }, [isPlaying, hasTrack])

  const seek = useCallback((time) => {
    const audio = audioRef.current
    audio.currentTime = time
    setCurrentTime(time)
  }, [])

  const changeVolume = useCallback((newVolume) => {
    const audio = audioRef.current
    audio.volume = newVolume
    setVolume(newVolume)
  }, [])

  const value = {
    isPlaying,
    currentTime,
    duration,
    volume,
    fileName,
    hasTrack,
    loadAudio,
    togglePlayPause,
    seek,
    changeVolume,
  }

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  )
}

export function useAudio() {
  const context = useContext(AudioContext)
  if (!context) {
    throw new Error('useAudio must be used within an AudioProvider')
  }
  return context
}
