# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Running the Project

```bash
npm install                # Install dependencies (first time only)
npm run dev                # Start development server
```

Then open **http://127.0.0.1:5173** in the browser.

**Important:** Do not use `localhost:5173` - it doesn't resolve correctly on this system. Always use `127.0.0.1`.

## Other Commands

```bash
npm run build    # Build for production
npm run preview  # Preview production build
```

## Architecture

This is a React-based vinyl record player that plays audio files dropped or selected by the user.

### State Management

All audio state is centralized in `src/context/AudioContext.jsx`:
- Manages a single `Audio` element via `useRef`
- Exposes: `isPlaying`, `currentTime`, `duration`, `volume`, `fileName`, `hasTrack`
- Provides: `loadAudio`, `togglePlayPause`, `seek`, `changeVolume`

Components consume this context via the `useAudio()` hook.

### Component Structure

- **Turntable**: Visual vinyl disc and tone arm that animate based on playback state
  - `VinylDisc`: Spins when playing, uses `isPlaying` and `hasTrack` for CSS classes
  - `ToneArm`: Rotates onto the record when playing (controlled via CSS `transform`)
- **Controls**: Playback controls (play/pause, progress bar, volume)
- **FileUploader**: Drag-and-drop or click-to-upload audio files
- **TrackInfo**: Displays current track name with animated equalizer

### Styling

Each component has its own CSS file. Animations (vinyl spinning, tone arm movement) are CSS-based using transitions and transforms.
