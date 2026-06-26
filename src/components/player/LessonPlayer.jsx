import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RiPlayLine, RiPauseLine, RiSkipForwardLine, RiSkipBackLine,
  RiVolumeUpLine, RiVolumeMuteLine, RiFullscreenLine,
  RiBrainLine, RiSpeedLine,
} from 'react-icons/ri'
import { useCourse } from '../../context/CourseContext'

// ── Waveform bars ──────────────────────────────────────────────
function Waveform({ isPlaying }) {
  const bars = Array.from({ length: 98 }, (_, i) => i)
  return (
    <div className="flex items-center gap-[2px] h-10 select-none">
      {bars.map(i => {
        const height = 20 + Math.sin(i * 0.6) * 12 + Math.cos(i * 0.3) * 8
        return (
          <motion.div
            key={i}
            className="w-[3px] rounded-full bg-gradient-to-t from-violet-600 to-indigo-400 opacity-60"
            style={{ height: `${height}%` }}
            animate={isPlaying ? {
              height: [`${height}%`, `${Math.max(15, height + (Math.random() > 0.5 ? 20 : -15))}%`, `${height}%`],
              opacity: [0.6, 0.9, 0.6],
            } : { height: '20%', opacity: 0.3 }}
            transition={isPlaying ? {
              duration: 0.4 + Math.random() * 0.4,
              repeat: Infinity,
              repeatType: 'mirror',
              delay: i * 0.02,
              ease: 'easeInOut',
            } : { duration: 0.4 }}
          />
        )
      })}
    </div>
  )
}

// ── Equalizer bars ─────────────────────────────────────────────
function Equalizer({ isPlaying }) {
  const heights = [60, 85, 45, 95, 70, 55, 80, 40]
  return (
    <div className="flex items-end gap-1 h-7">
      {heights.map((h, i) => (
        <motion.div
          key={i}
          className="w-2 rounded-t-sm bg-gradient-to-t from-violet-500 to-indigo-400"
          animate={isPlaying ? {
            height: [`${h * 0.4}px`, `${h * 0.9}px`, `${h * 0.5}px`],
          } : { height: '4px' }}
          transition={isPlaying ? {
            duration: 0.35 + i * 0.08,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
          } : { duration: 0.3 }}
        />
      ))}
    </div>
  )
}

// ── AI Illustration ────────────────────────────────────────────
function AIIllustration({ isPlaying, moduleColor }) {
  return (
    <div className="relative flex items-center justify-center w-32 h-32 mx-auto">
      {/* Glow */}
      <motion.div
        className={`absolute inset-0 rounded-full bg-gradient-to-br ${moduleColor} opacity-10 blur-xl`}
        animate={isPlaying ? { scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] } : { scale: 1, opacity: 0.1 }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      {/* Rotating ring 1 */}
      <motion.div
        className="absolute inset-0 rounded-full border border-violet-500/20 border-dashed"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />
      {/* Rotating ring 2 */}
      <motion.div
        className="absolute inset-4 rounded-full border border-indigo-500/30 border-dashed"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
      />
      {/* Pulse dots */}
      {[0, 72, 144, 216, 288].map((angle, i) => (
        <motion.div
          key={angle}
          className="absolute w-2 h-2 rounded-full bg-violet-400"
          style={{
            top: `${50 + 38 * Math.sin((angle * Math.PI) / 180)}%`,
            left: `${50 + 38 * Math.cos((angle * Math.PI) / 180)}%`,
            transform: 'translate(-50%, -50%)',
          }}
          animate={isPlaying ? { scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] } : { opacity: 0.4 }}
          transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
      {/* Center icon */}
      <motion.div
        className={`relative z-10 w-16 h-16 rounded-2xl bg-gradient-to-br ${moduleColor} flex items-center justify-center shadow-xl`}
        animate={isPlaying ? { scale: [1, 1.05, 1] } : { scale: 1 }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <RiBrainLine className="text-white text-3xl" />
      </motion.div>
    </div>
  )
}

// ── Time formatter ─────────────────────────────────────────────
const fmt = (s) => {
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${String(sec).padStart(2, '0')}`
}

// ── Main Player ────────────────────────────────────────────────
export default function LessonPlayer() {
  const { currentLesson, prevLesson, nextLesson, navigateToLesson, markComplete } = useCourse()
  const audioRef = useRef(null)
  const progressRef = useRef(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(currentLesson?.durationSeconds || 0)
  const [volume, setVolume] = useState(0.8)
  const [muted, setMuted] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [demoMode, setDemoMode] = useState(false)
  const [showSpeedMenu, setShowSpeedMenu] = useState(false)

  const demoIntervalRef = useRef(null)

  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2]

  // Reset when lesson changes
  useEffect(() => {
    setIsPlaying(false)
    setCurrentTime(0)
    setDuration(currentLesson?.durationSeconds || 0)
    setDemoMode(false)
    clearInterval(demoIntervalRef.current)
  }, [currentLesson?.id])

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onTime = () => setCurrentTime(audio.currentTime)
    const onLoad = () => setDuration(audio.duration)
    const onEnd = () => { setIsPlaying(false); markComplete(currentLesson.id) }
    const onError = () => setDemoMode(true)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onLoad)
    audio.addEventListener('ended', onEnd)
    audio.addEventListener('error', onError)
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onLoad)
      audio.removeEventListener('ended', onEnd)
      audio.removeEventListener('error', onError)
    }
  }, [currentLesson?.id])

  // Volume / speed
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume
      audioRef.current.playbackRate = speed
    }
  }, [volume, muted, speed])

  // Demo mode tick
  useEffect(() => {
    if (demoMode && isPlaying) {
      const dur = currentLesson?.durationSeconds || 600
      demoIntervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= dur) {
            clearInterval(demoIntervalRef.current)
            setIsPlaying(false)
            markComplete(currentLesson.id)
            return dur
          }
          return prev + 1
        })
      }, 1000 / speed)
    } else {
      clearInterval(demoIntervalRef.current)
    }
    return () => clearInterval(demoIntervalRef.current)
  }, [demoMode, isPlaying, speed, currentLesson?.id])

  const togglePlay = useCallback(() => {
    if (demoMode) {
      setIsPlaying(p => !p)
      return
    }
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) { audio.pause() } else { audio.play().catch(() => setDemoMode(true)) }
    setIsPlaying(p => !p)
  }, [demoMode, isPlaying])

  const handleProgressClick = useCallback((e) => {
    const rect = progressRef.current.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    const target = ratio * (duration || currentLesson?.durationSeconds || 600)
    if (demoMode) {
      setCurrentTime(Math.max(0, Math.min(target, duration)))
    } else if (audioRef.current) {
      audioRef.current.currentTime = target
    }
  }, [demoMode, duration, currentLesson?.durationSeconds])

  const goTo = (lessonId) => { if (lessonId) navigateToLesson(lessonId) }

  const pct = (currentTime / (duration || 1)) * 100

  const mod = currentLesson ? { color: 'from-violet-500 to-indigo-600' } : { color: 'from-violet-500 to-indigo-600' }

  if (!currentLesson) return null

  // If video URL exists — show video player
  if (currentLesson.videoPath) {
    return (
      <div className="w-full rounded-3xl overflow-hidden bg-black">
        <video
          src={currentLesson.videoPath}
          controls
          className="w-full aspect-video"
          onEnded={() => markComplete(currentLesson.id)}
        />
      </div>
    )
  }

  // Audio player
  return (
    <div className="relative w-full rounded-3xl overflow-hidden bg-gradient-to-br from-[#13131f] to-[#1a1a2e] border border-white/5 shadow-2xl">
      {/* Hidden audio element */}
      {currentLesson.audioPath && (
        <audio ref={audioRef} src={currentLesson.audioPath} preload="metadata" />
      )}

      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 via-transparent to-indigo-600/5 pointer-events-none" />

      <div className="relative p-6 md:p-8">
        {/* Module & lesson meta */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs text-violet-400 font-medium">{currentLesson.moduleName.split(':')[0]}</p>
            <h2 className="text-white font-bold text-lg md:text-xl leading-tight mt-0.5">{currentLesson.title}</h2>
            <p className="text-slate-400 text-sm mt-0.5">{currentLesson.subtitle}</p>
          </div>
          {demoMode && (
            <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-medium">
              Demo Mode
            </span>
          )}
        </div>

        {/* Illustration + Waveform */}
        <div className="flex flex-col items-center gap-4 mb-6">
          <AIIllustration isPlaying={isPlaying} moduleColor={mod.color} />

          <div className="w-full max-w-lg">
            <Waveform isPlaying={isPlaying} />
          </div>

          {/* <div className="flex items-end gap-3">
            <Equalizer isPlaying={isPlaying} />
            <span className="text-xs text-slate-500 mb-1">
              {isPlaying ? 'Playing...' : 'Paused'}
            </span>
          </div> */}
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div
            ref={progressRef}
            onClick={handleProgressClick}
            className="relative h-2 bg-white/5 rounded-full cursor-pointer group"
          >
            <div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full transition-all"
              style={{ width: `${pct}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ left: `${pct}%`, transform: `translate(-50%, -50%)` }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-xs text-slate-400 tabular-nums">{fmt(currentTime)}</span>
            <span className="text-xs text-slate-500 tabular-nums">{fmt(duration || currentLesson.durationSeconds)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          {/* Left: volume */}
          <div className="flex items-center gap-2">
            <button onClick={() => setMuted(m => !m)} className="text-slate-400 hover:text-white transition-colors">
              {muted || volume === 0 ? <RiVolumeMuteLine size={18} /> : <RiVolumeUpLine size={18} />}
            </button>
            <input
              type="range" min={0} max={1} step={0.05}
              value={muted ? 0 : volume}
              onChange={e => { setVolume(Number(e.target.value)); setMuted(false) }}
              className="w-20 accent-violet-500 cursor-pointer"
            />
          </div>

          {/* Center: prev / play / next */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={() => goTo(prevLesson?.id)}
              disabled={!prevLesson}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
            >
              <RiSkipBackLine size={18} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
              onClick={togglePlay}
              className="w-14 h-14 flex items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-xl shadow-violet-500/30 hover:shadow-violet-500/50 transition-shadow"
            >
              <AnimatePresence mode="wait">
                {isPlaying ? (
                  <motion.span key="pause" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
                    <RiPauseLine size={24} />
                  </motion.span>
                ) : (
                  <motion.span key="play" initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}>
                    <RiPlayLine size={24} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={() => goTo(nextLesson?.id)}
              disabled={!nextLesson}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-slate-400 hover:text-white disabled:opacity-30 transition-colors"
            >
              <RiSkipForwardLine size={18} />
            </motion.button>
          </div>

          {/* Right: speed */}
          <div className="relative">
            <button
              onClick={() => setShowSpeedMenu(s => !s)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-medium transition-colors"
            >
              <RiSpeedLine size={14} />
              {speed}x
            </button>
            <AnimatePresence>
              {showSpeedMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  className="absolute bottom-full right-0 mb-2 bg-[#1a1a2e] border border-white/10 rounded-xl overflow-hidden shadow-xl z-20"
                >
                  {speeds.map(s => (
                    <button
                      key={s}
                      onClick={() => { setSpeed(s); setShowSpeedMenu(false) }}
                      className={`block w-full px-4 py-2 text-xs text-left transition-colors
                        ${speed === s ? 'bg-violet-500/20 text-violet-300' : 'text-slate-300 hover:bg-white/5'}`}
                    >
                      {s}x
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
