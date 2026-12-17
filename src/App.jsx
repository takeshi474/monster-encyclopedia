import { useEffect, useMemo, useState } from 'react'
import './App.css'
import MonsterCard from './components/MonsterCard'
import MonsterDetail from './components/MonsterDetail'
import {
  monsterIcons,
  monsterReadings,
  monsterTitles,
} from './data/monsterDisplay'

// 日本語の五十音順で比べるための比較器
const nameCollator = new Intl.Collator('ja')

function App() {
  const [monsters, setMonsters] = useState([])
  const [selectedMonster, setSelectedMonster] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [detailLoading, setDetailLoading] = useState(false)
  // 検索ボックスの入力（Day 11 フォームと入力のstate）
  const [searchText, setSearchText] = useState('')

  // モンスター一覧を取得する
  useEffect(() => {
    async function fetchMonsters() {
      try {
        const response = await fetch(
          'https://wilds.mhdb.io/ja/monsters?limit=100'
        )

        if (!response.ok) {
          throw new Error('データの取得に失敗しました')
        }

        const data = await response.json()

        setMonsters(
          data.filter((monster) => monster.kind === 'large')
        )
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchMonsters()
  }, [])

  // 検索で絞り込む（Day 12 filter / Day 28 filterとuseMemo）
  // 絞り込んだ結果は state に持たず、元のデータから毎回作る
  const filteredMonsters = useMemo(() => {
    const keyword = searchText.trim()

    const filtered = keyword
      ? monsters.filter((monster) => {
          const title = monsterTitles[monster.name] ?? ''
          return monster.name.includes(keyword) || title.includes(keyword)
        })
      : monsters

    // 五十音順に並べる。元の配列を壊さないようコピーしてから sort する
    return [...filtered].sort((a, b) =>
      nameCollator.compare(
        monsterReadings[a.name] ?? a.name,
        monsterReadings[b.name] ?? b.name
      )
    )
  }, [monsters, searchText])

  // モンスターの詳細を取得する
  async function handleMonsterClick(monster) {
    setSelectedMonster(null)
    setDetailLoading(true)

    try {
      const response = await fetch(
        `https://wilds.mhdb.io/ja/monsters/${monster.id}`
      )

      if (!response.ok) {
        throw new Error('詳細データの取得に失敗しました')
      }

      const data = await response.json()
      setSelectedMonster(data)
    } catch (error) {
      console.error(error)
      alert('モンスターの詳細データを取得できませんでした')
    } finally {
      setDetailLoading(false)
    }
  }

  if (loading) return <main><h1>読み込み中...</h1></main>
  if (error) return <main><p>エラー：{error}</p></main>

  return (
    <main>
      <header className="site-header">
        <div className="site-title">
          <h1>モンハンワイルズ図鑑</h1>
          <p className="site-subtitle">モンスターをクリックして詳細を確認！</p>
        </div>

        <div className="search-box">
          <input
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="モンスター名・別名で検索"
            aria-label="モンスターを検索"
          />
          <span className="search-count">{filteredMonsters.length}件</span>
        </div>
      </header>

      {detailLoading && <p>詳細データを読み込み中...</p>}

      {filteredMonsters.length > 0 ? (
        <div className="monster-list">
          {filteredMonsters.map((monster) => (
            <MonsterCard
              key={monster.id}
              monster={monster}
              icon={monsterIcons[monster.name]}
              title={monsterTitles[monster.name]}
              onSelect={handleMonsterClick}
            />
          ))}
        </div>
      ) : (
        <p className="empty-message">
          「{searchText}」に該当するモンスターがいません。
        </p>
      )}

      {selectedMonster && (
        <MonsterDetail
          monster={selectedMonster}
          icon={monsterIcons[selectedMonster.name]}
          title={monsterTitles[selectedMonster.name]}
          onClose={() => setSelectedMonster(null)}
        />
      )}
    </main>
  )
}

export default App
