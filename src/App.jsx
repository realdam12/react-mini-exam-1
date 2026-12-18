import './App.css'
import Header from './components/Header'
import MenuCard from './components/MenuCard'
import AddMenu from './components/AddMenu'
import { initialMenus, items } from './data'
import { useState, useEffect } from 'react'

const storageKey = 'island-votes-v1'
const title = '무인도에 딱 하나만 가져간다면?'

function getEmoji(name) {
  return items.find(item => item.name === name)?.emoji ?? '🎒'
}

function loadMenus() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (!Array.isArray(saved)) return initialMenus

    const menus = new Map(initialMenus.map(item => [item.id, item]))
    for (const { id, votes, name } of saved) {
      const item = items.find(option => option.id === id) ??
        (typeof id === 'string' && typeof name === 'string' && name.trim()
          ? { id, name, emoji: getEmoji(name) } : null)
      if (item && Number.isSafeInteger(votes) && votes >= 0) {
        menus.set(id, { ...item, votes })
      }
    }
    return Array.from(menus.values())
  } catch {
    return initialMenus
  }
}

function App() {
  const [menus, setMenus] = useState(loadMenus)
  const total = menus.reduce((sum, m) => sum + m.votes, 0)
  const topVotes = Math.max(...menus.map(m => m.votes))

  useEffect(() => {
    document.title = title + ' · ' + total + '표'
    try {
      localStorage.setItem(storageKey, JSON.stringify(menus))
    } catch {
      console.warn('투표 결과를 저장하지 못했습니다.')
    }
  }, [menus, total])

  const vote = (id) => {
    setMenus(prev => prev.map(m => m.id === id ? { ...m, votes: m.votes + 1 } : m))
  }

  const reset = () => {
    setMenus(prev => prev.map(m => ({ ...m, votes: 0 })))
  }

  const addMenu = (name) => {
    const item = { id: 'custom-' + Date.now(), name, emoji: getEmoji(name) }
    setMenus(prev => [...prev, { ...item, votes: 0 }])
  }

  return (
    <div className="app">
      <Header title={title} total={total} />
      <AddMenu onAdd={addMenu} />
      <ul className="menus">
        {menus.map(m => (
          <MenuCard
            key={m.id}
            {...m}
            onVote={() => vote(m.id)}
            isTop={m.votes === topVotes && topVotes > 0}
          />
        ))}
      </ul>
      <footer className="footer">
        <button type="button" className="reset" onClick={reset}>투표 초기화</button>
      </footer>
    </div>
  )
}

export default App
