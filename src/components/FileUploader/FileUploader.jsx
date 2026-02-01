import { useState, useRef } from 'react'
import { useAudio } from '../../context/AudioContext'
import './FileUploader.css'

export default function FileUploader() {
  const { loadAudio, hasTrack } = useAudio()
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      if (isAudioFile(file)) {
        loadAudio(file)
      }
    }
  }

  const handleClick = () => {
    inputRef.current?.click()
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file && isAudioFile(file)) {
      loadAudio(file)
    }
    e.target.value = ''
  }

  const isAudioFile = (file) => {
    const audioTypes = ['audio/mpeg', 'audio/wav', 'audio/ogg', 'audio/flac', 'audio/mp3']
    return audioTypes.includes(file.type) || /\.(mp3|wav|ogg|flac)$/i.test(file.name)
  }

  if (hasTrack) {
    return (
      <button className="change-track-button" onClick={handleClick}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
        </svg>
        Cambiar pista
        <input
          ref={inputRef}
          type="file"
          accept="audio/*"
          onChange={handleFileChange}
          hidden
        />
      </button>
    )
  }

  return (
    <div
      className={`file-uploader ${isDragging ? 'dragging' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input
        ref={inputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileChange}
        hidden
      />
      <svg
        className="upload-icon"
        width="40"
        height="40"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v8M8 12h8" />
      </svg>
      <p className="upload-text">
        Arrastra un archivo de audio aquí
      </p>
      <p className="upload-subtext">
        o haz clic para seleccionar
      </p>
      <p className="upload-formats">
        MP3, WAV, OGG, FLAC
      </p>
    </div>
  )
}
