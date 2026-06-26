import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { COURSE, ALL_LESSONS, LESSONS_MAP, getAdjacentLessons } from '../data/courseData'

const CourseContext = createContext(null)

const STORAGE_KEY = 'ai-essentials-progress'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch { return null }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

function getTodayStr() {
  return new Date().toISOString().slice(0, 10)
}

export function CourseProvider({ children }) {
  const [currentLessonId, setCurrentLessonId] = useState(() => {
    const saved = loadState()
    return saved?.currentLessonId || ALL_LESSONS[0].id
  })

  const [completedLessons, setCompletedLessons] = useState(() => {
    const saved = loadState()
    return new Set(saved?.completedLessons || [])
  })

  const [bookmarks, setBookmarks] = useState(() => {
    const saved = loadState()
    return new Set(saved?.bookmarks || [])
  })

  const [recentLessons, setRecentLessons] = useState(() => {
    const saved = loadState()
    return saved?.recentLessons || []
  })

  const [streak, setStreak] = useState(() => {
    const saved = loadState()
    return saved?.streak || 0
  })

  const [lastStudiedDate, setLastStudiedDate] = useState(() => {
    const saved = loadState()
    return saved?.lastStudiedDate || null
  })

  const [dailyGoalMinutes] = useState(15)
  const [todayMinutes, setTodayMinutes] = useState(() => {
    const saved = loadState()
    return saved?.todayMinutes || 0
  })

  const [quizScores, setQuizScores] = useState(() => {
    const saved = loadState()
    return saved?.quizScores || {}
  })

  const [userNotes, setUserNotes] = useState(() => {
    const saved = loadState()
    return saved?.userNotes || {}
  })

  // Persist state
  useEffect(() => {
    saveState({
      currentLessonId,
      completedLessons: [...completedLessons],
      bookmarks: [...bookmarks],
      recentLessons,
      streak,
      lastStudiedDate,
      todayMinutes,
      quizScores,
      userNotes,
    })
  }, [currentLessonId, completedLessons, bookmarks, recentLessons, streak, lastStudiedDate, todayMinutes, quizScores, userNotes])

  // Streak logic
  const updateStreak = useCallback(() => {
    const today = getTodayStr()
    if (lastStudiedDate === today) return
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayStr = yesterday.toISOString().slice(0, 10)
    setStreak(prev => lastStudiedDate === yesterdayStr ? prev + 1 : 1)
    setLastStudiedDate(today)
  }, [lastStudiedDate])

  const navigateToLesson = useCallback((lessonId) => {
    setCurrentLessonId(lessonId)
    updateStreak()
    setRecentLessons(prev => {
      const filtered = prev.filter(id => id !== lessonId)
      return [lessonId, ...filtered].slice(0, 5)
    })
  }, [updateStreak])

  const markComplete = useCallback((lessonId) => {
    setCompletedLessons(prev => {
      const next = new Set(prev)
      next.add(lessonId)
      return next
    })
    const lesson = LESSONS_MAP[lessonId]
    if (lesson) {
      setTodayMinutes(prev => prev + Math.ceil(lesson.durationSeconds / 60))
    }
  }, [])

  const toggleBookmark = useCallback((lessonId) => {
    setBookmarks(prev => {
      const next = new Set(prev)
      if (next.has(lessonId)) next.delete(lessonId)
      else next.add(lessonId)
      return next
    })
  }, [])

  const saveQuizScore = useCallback((lessonId, score, total) => {
    setQuizScores(prev => ({ ...prev, [lessonId]: { score, total, date: getTodayStr() } }))
  }, [])

  const saveUserNote = useCallback((lessonId, note) => {
    setUserNotes(prev => ({ ...prev, [lessonId]: note }))
  }, [])

  // Derived
  const totalLessons = ALL_LESSONS.length
  const completedCount = completedLessons.size
  const progressPercent = Math.round((completedCount / totalLessons) * 100)

  const currentLesson = LESSONS_MAP[currentLessonId]
  const { prev: prevLesson, next: nextLesson } = getAdjacentLessons(currentLessonId)

  const moduleProgress = COURSE.modules.map(mod => {
    const done = mod.lessons.filter(l => completedLessons.has(l.id)).length
    return { moduleId: mod.id, completed: done, total: mod.lessons.length, percent: Math.round((done / mod.lessons.length) * 100) }
  })

  const isCertificateUnlocked = completedCount === totalLessons

  const estimatedRemainingMinutes = ALL_LESSONS
    .filter(l => !completedLessons.has(l.id))
    .reduce((acc, l) => acc + Math.ceil(l.durationSeconds / 60), 0)

  return (
    <CourseContext.Provider value={{
      // State
      currentLessonId, currentLesson,
      completedLessons, completedCount, totalLessons, progressPercent,
      bookmarks, recentLessons, streak, lastStudiedDate,
      dailyGoalMinutes, todayMinutes,
      quizScores, userNotes,
      // Derived
      prevLesson, nextLesson,
      moduleProgress, isCertificateUnlocked,
      estimatedRemainingMinutes,
      // Actions
      navigateToLesson, markComplete, toggleBookmark,
      saveQuizScore, saveUserNote,
      // Data
      course: COURSE,
    }}>
      {children}
    </CourseContext.Provider>
  )
}

export const useCourse = () => {
  const ctx = useContext(CourseContext)
  if (!ctx) throw new Error('useCourse must be used inside CourseProvider')
  return ctx
}
