import { useCallback, useEffect, useState } from 'react'

const KEY = 'paarayanam.progress.v1'

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return { chantedToday: {}, date: todayStr(), streak: 0, lastChantDate: null }
    const parsed = JSON.parse(raw)
    if (parsed.date !== todayStr()) {
      // new day: roll over streak, reset today's checklist
      const wasYesterday = isYesterday(parsed.date)
      return {
        chantedToday: {},
        date: todayStr(),
        streak: wasYesterday && Object.keys(parsed.chantedToday || {}).length > 0 ? parsed.streak : 0,
        lastChantDate: parsed.lastChantDate,
      }
    }
    return parsed
  } catch {
    return { chantedToday: {}, date: todayStr(), streak: 0, lastChantDate: null }
  }
}

function isYesterday(dateStr) {
  if (!dateStr) return false
  const d = new Date(dateStr)
  const y = new Date()
  y.setDate(y.getDate() - 1)
  return d.toISOString().slice(0, 10) === y.toISOString().slice(0, 10)
}

function save(state) {
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function useProgress(totalCount) {
  const [state, setState] = useState(load)

  useEffect(() => {
    save(state)
  }, [state])

  const markChanted = useCallback((id) => {
    setState((prev) => {
      const chantedToday = { ...prev.chantedToday, [id]: true }
      const allDoneNow = Object.keys(chantedToday).length >= totalCount
      let streak = prev.streak
      let lastChantDate = prev.lastChantDate
      if (allDoneNow && lastChantDate !== todayStr()) {
        streak = isYesterday(lastChantDate) ? prev.streak + 1 : 1
        lastChantDate = todayStr()
      }
      return { ...prev, chantedToday, streak, lastChantDate }
    })
  }, [totalCount])

  const toggleChanted = useCallback((id) => {
    setState((prev) => {
      const chantedToday = { ...prev.chantedToday }
      if (chantedToday[id]) delete chantedToday[id]
      else chantedToday[id] = true
      return { ...prev, chantedToday }
    })
  }, [])

  const resetToday = useCallback(() => {
    setState((prev) => ({ ...prev, chantedToday: {} }))
  }, [])

  const doneCount = Object.keys(state.chantedToday).length
  const percent = totalCount ? Math.round((doneCount / totalCount) * 100) : 0

  return {
    chantedToday: state.chantedToday,
    streak: state.streak,
    doneCount,
    percent,
    markChanted,
    toggleChanted,
    resetToday,
  }
}
