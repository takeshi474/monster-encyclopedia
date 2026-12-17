
import { useEffect, useState } from 'react'
import './App.css'
import partNames from './data/PartNames.json'

const monsterIcons = {
  'アジャラカン': 'Ajarakan_Icon.png',
  'アルシュベルド': 'Arkveld_Icon.png',
  '護竜アルシュベルド': 'Guardian_Arkveld_Icon.png',
  'イャンクック': 'Yian_Kut-Ku_Icon.png',
  'ウズ・トゥナ': 'Uth_Duna_Icon.png',
  'オメガ・プラネテス': 'Omega_Planetes_Icon.png',
  'グラビモス': 'Gravios_Icon.png',
  'ケマトリス': 'Quematrice_Icon.png',
  'ゲリョス': 'Gypceros_Icon.png',
  'ゴア・マガラ': 'Gore_Magala_Icon.png',
  'ゴグマジオス': 'Gogmazios_Icon.png',
  '護竜アンジャナフ亜種': 'Guardian_Fulgur_Anjanath_Icon.png',
  '護竜オドガロン亜種': 'Guardian_Ebony_Odogaron_Icon.png',
  '護竜ドシャグマ': 'Guardian_Doshaguma_Icon.png',
  '護竜リオレウス': 'Guardian_Rathalos_Icon.png',
  'シーウー': 'Xu_Wu_Icon.png',
  'ジン・ダハド': 'Jin_Dahaad_Icon.png',
  'セルレギオス': 'Seregios_Icon.png',
  'ゾ・シア': 'Zoh_Shia_Icon.png',
  'タマミツネ': 'Mizutsune_Icon.png',
  'チャタカブラ': 'Chatacabra_Icon.png',
  'ドシャグマ': 'Doshaguma_Icon.png',
  'ドドブランゴ': 'Blangonga_Icon.png',
  'ヌ・エグドラ': 'Nu_Udra_Icon.png',
  'ネルスキュラ': 'Nerscylla_Icon.png',
  'バーラハーラ': 'Balahara_Icon.png',
  'ババコンガ': 'Congalala_Icon.png',
  'ヒラバミ': 'Hirabami_Icon.png',
  'ププロポル': 'Rompopolo_Icon.png',
  'ラギアクルス': 'Lagiacrus_Icon.png',
  'ラバラ・バリナ': 'Lala_Barina_Icon.png',
  'リオレイア': 'Rathian_Icon.png',
  'リオレウス': 'Rathalos_Icon.png',
  'レ・ダウ': 'Rey_Dau_Icon.png',
}

const monsterTitles = {
  'アジャラカン': '赫猿獣',
  'アルシュベルド': '鎖刃竜',
  '護竜アルシュベルド': '護鎖刃竜',
  'イャンクック': '怪鳥',
  'ウズ・トゥナ': '波衣竜',
  'オメガ・プラネテス': 'オメガ・プラネテス',
  'グラビモス': '鎧竜',
  'ケマトリス': '炎尾竜',
  'ゲリョス': '毒怪鳥',
  'ゴア・マガラ': '黒蝕竜',
  'ゴグマジオス': '巨戟龍',
  '護竜アンジャナフ亜種': '護雷顎竜',
  '護竜オドガロン亜種': '護兇爪竜',
  '護竜ドシャグマ': '護闢獣',
  '護竜リオレウス': '護火竜',
  'シーウー': '暗器蛸',
  'ジン・ダハド': '凍峰竜',
  'セルレギオス': '千刃竜',
  'ゾ・シア': '白熾龍',
  'タマミツネ': '泡狐竜',
  'チャタカブラ': '纏蛙',
  'ドシャグマ': '闢獣',
  'ドドブランゴ': '雪獅子',
  'ヌ・エグドラ': '獄焔蛸',
  'ネルスキュラ': '影蜘蛛',
  'バーラハーラ': '沙海竜',
  'ババコンガ': '桃毛獣',
  'ヒラバミ': '風鋏竜',
  'ププロポル': '沼噴竜',
  'ラギアクルス': '海竜',
  'ラバラ・バリナ': '刺花蜘蛛',
  'リオレイア': '雌火竜',
  'リオレウス': '火竜',
  'レ・ダウ': '煌雷竜',
}

const partLabels = Object.fromEntries(
  partNames.map(({ part, names }) => [
    part,
    names?.ja || part,
  ])
)

const partOrder = [
  'head',                           // 頭
  'head-wear',                      // 頭（白纏晶）
  'head-hide',                      // 頭（黒い時）
  'umbrella-membrane',              // 傘膜
  'antenna',                        // 触角
  'mouth',                          // 口（弱点）※APIキー要確認
  'tongue',                         // 舌
  'nose',                           // 鼻
  'neck',                           // 首
  'torso',                          // 胴
  'abdomen',                        // 腹部
  'back',                           // 背中
  'dorsal-fin',                     // 背ビレ
  'back-unit',                      // 背中ユニット
  'petal',                          // 花弁状部
  'tentacle',                       // 触腕
  'right-arm',                      // 右腕 ※APIキー要確認
  'left-arm',                       // 左腕 ※APIキー要確認
  'right-arm-1',                    // 右第1腕
  'right-arm-2',                    // 右第2腕
  'right-arm-3',                    // 右第3腕
  'left-arm-1',                     // 左第1腕
  'left-arm-2',                     // 左第2腕
  'left-arm-3',                     // 左第3腕
  'right-wing',                     // 右翼
  'left-wing',                      // 左翼
  'right-wing-arm',                 // 右翼腕
  'left-wing-arm',                  // 左翼腕
  'right-wing-arm-hide',            // 右翼腕（hide）
  'left-wing-arm-hide',             // 左翼腕（hide）
  'right-wing-arm-wear',            // 右翼腕（白纏晶）
  'left-wing-arm-wear',             // 左翼腕（白纏晶）
  'right-chain-blade',              // 右鎖翼刃
  'left-chain-blade',               // 左鎖翼刃
  'right-wing-leg',                 // 右翼脚
  'left-wing-leg',                  // 左翼脚
  'right-wing-claw',                // 翼爪（右）※APIキー要確認
  'left-wing-claw',                 // 翼爪（左）※APIキー要確認
  'right-claw',                     // 右爪
  'left-claw',                      // 左爪
  'right-leg',                      // 右脚
  'left-leg',                       // 左脚
  'right-front-leg',                // 右前脚
  'left-front-leg',                 // 左前脚
  'right-hind-leg',                 // 右後脚
  'left-hind-leg',                  // 左後脚
  'hide',                           // 外套膜・毒トゲ・未分類
  'tail',                           // 尻尾
  'tail-charged',                   // 尻尾（帯電中）※APIキー要確認
  'tail-tip',                       // 尻尾先端
  'tail-hair',                      // 尾毛
  'water-membrane-right-head',      // 水膜（右頭部）
  'water-membrane-left-head',       // 水膜（左頭部）
  'water-membrane-right-front-leg', // 水膜（右前脚）
  'water-membrane-left-front-leg',  // 水膜（左前脚）
  'water-membrane-right-torso',     // 水膜（右胴）
  'water-membrane-left-torso',      // 水膜（左胴）
  'water-membrane-tail',            // 水膜（尻尾）
  'water-membrane-tail-right',      // 水膜（尻尾右部）
  'water-membrane-tail-left',       // 水膜（尻尾左部）
  'large-frozen-shell-exposed',     // 大凍成殻（露出後）
  'frozen-shell-waist',             // 凍成殻（腰部）
  'large-frozen-shell-covered',     // 大凍成殻（露出前）

]

const monsterPartLabels = {
  'ネルスキュラ': {
    hide: ['外套膜', '毒トゲ'],
  },
  'レ・ダウ': {
    hide: ['翼爪（右）', '翼爪（左）', '尻尾（帯電中）'],
  },
  'ヌ・エグドラ': {
    hide: ['口（弱点）'],
  },
  'ゾ・シア': {
    'head-hide': ['頭（黒い時）'],
  },
  // ゴグマジオスの hide は同一数値の6行のため1行に集約する。
  // 「体表」は部位を特定した名前ではなく、表示上の便宜ラベル。
  'ゴグマジオス': {
    hide: ['体表（同一数値の6行を集約）'],
  },
}

const weaknessCategories = [
  
  {
    title: '状態異常',
    items: [
      { kind: 'status', key: 'poison', label: '毒', icon: '☠️' },
      { kind: 'status', key: 'paralysis', label: '麻痺', icon: '⚡' },
      { kind: 'status', key: 'sleep', label: '睡眠', icon: '💤' },
      { kind: 'status', key: 'blastblight', label: '爆破', icon: '💥' },
      { kind: 'status', key: 'stun', label: '気絶', icon: '💫' },
    ],
  },
  {
    title: 'その他の効果',
    items: [
      { kind: 'effect', key: 'noise', label: '音', icon: '🔊' },
      { kind: 'effect', key: 'flash', label: '閃光', icon: '✨' },
      { kind: 'effect', key: 'stun', label: '気絶（効果）', icon: '💫' },
      { kind: 'effect', key: 'exhaust', label: '減気', icon: '💨' },
    ],
  },
]


function App() {
  const [monsters, setMonsters] = useState([])
  const [selectedMonster, setSelectedMonster] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [detailLoading, setDetailLoading] = useState(false)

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

        // console.log(
        //   'ゾ・シアの全部位:',
        //   data.parts.map((part) => ({
        //     key: part.part,
        //     label: partLabels[part.part] ?? part.part,
        //     multipliers: part.multipliers,
        //   }))
        // )
        console.log(
          '順番の照合:',
          data.parts.map((part) => ({
            key: part.part,
            orderIndex: partOrder.indexOf(part.part),
          }))
        )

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
      <h1>モンハンワイルズ図鑑</h1>
      <p>モンスターをクリックして詳細を確認！</p>

{detailLoading && <p>詳細データを読み込み中...</p>}
      
  <div className="monster-list">
    {monsters.map((monster) => (
      <section key={monster.id} className="monster-card">
        {monsterIcons[monster.name] && (
          <img
            src={`${import.meta.env.BASE_URL}images/monsters/${monsterIcons[monster.name]}`}
            alt={monster.name}
            className="monster-image"
          />
        )}

        <h2>{monster.name}</h2>
        <p>{monsterTitles[monster.name] ?? '別名未登録'}</p>
        <button onClick={() => handleMonsterClick(monster)}>
          詳細を見る
        </button>
      </section>
    ))}
  </div>

  {selectedMonster && (
    <div
      className="modal-overlay"
      onClick={() => setSelectedMonster(null)}
    >
      <section
        className="monster-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={() => setSelectedMonster(null)}
          aria-label="閉じる"
        >
          ✕
        </button>

        {monsterIcons[selectedMonster.name] && (
          <img
            src={`${import.meta.env.BASE_URL}images/monsters/${monsterIcons[selectedMonster.name]}`}
            alt={selectedMonster.name}
            className="monster-image"
          />
        )}

        <h2 id="modal-title">{selectedMonster.name}</h2>
        <p>
          {monsterTitles[selectedMonster.name] ?? '別名未登録'}
        </p>

        <p>
          {selectedMonster.description || '説明はありません。'}
        </p>

        <h3>肉質</h3>

        {selectedMonster.parts?.length > 0 ? (
          <div className="parts-table-wrapper">
            <table className="parts-table">
              <thead>
                <tr>
                  <th>部位</th>
                  <th>斬</th>
                  <th>打</th>
                  <th>弾</th>
                  <th>火</th>
                  <th>水</th>
                  <th>雷</th>
                  <th>氷</th>
                  <th>龍</th>
                </tr>
              </thead>

              <tbody>
                {selectedMonster.parts.filter((part) => {
                    const removeHideMonsters = [
                      '護竜アルシュベルド',
                      '護竜アンジャナフ亜種',
                      'アルシュベルド',
                      'アジャラカン',
                      'リオレウス',
                      'セルレギオス',
                      // ラギアクルスの hide 8行は既知の8部位のもう1セットのため除外する
                      'ラギアクルス',
                    ]

                    const isDuplicateGogmaziosHide =
                      selectedMonster.name === 'ゴグマジオス' &&
                      part.part === 'hide' &&
                      selectedMonster.parts.find((p) => p.part === 'hide') !== part

                    return (
                      !(
                        part.part === 'hide' &&
                        removeHideMonsters.includes(selectedMonster.name)
                      ) && !isDuplicateGogmaziosHide
                    )
                  })
                  .sort((a, b) => {
                    const aIndex = partOrder.indexOf(a.part)
                    const bIndex = partOrder.indexOf(b.part)

                    const aOrder = aIndex === -1 ? Infinity : aIndex
                    const bOrder = bIndex === -1 ? Infinity : bIndex

                    return aOrder - bOrder
                  })
                  .map((part, index) => {
                    console.log(index, part.part)
                  const values = part.multipliers ?? {}
                  const sameParts = (selectedMonster.parts ?? []).filter(
                    (p) => p.part === part.part
                  )
                  const partIndex = sameParts.indexOf(part)
                  const customLabel =
                    monsterPartLabels[selectedMonster.name]?.[part.part]?.[partIndex]
                  const label = customLabel ?? partLabels[part.part] ?? part.part

                  return (
                    <tr key={`${part.part}-${index}`}>
                      <td>{label}</td>
                      <td className={values.slash >= 0.45 ? 'hitzone-weak' : ''}>
                        {values.slash != null ? Math.round(values.slash * 100) : '—'}
                      </td>
                      <td className={values.blunt >= 0.45 ? 'hitzone-weak' : ''}>
                        {values.blunt != null ? Math.round(values.blunt * 100) : '—'}
                      </td>
                      <td className={values.pierce >= 0.45 ? 'hitzone-weak' : ''}>
                        {values.pierce != null ? Math.round(values.pierce * 100) : '—'}
                      </td>
                      <td>{values.fire != null ? Math.round(values.fire * 100) : '—'}</td>
                      <td>{values.water != null ? Math.round(values.water * 100) : '—'}</td>
                      <td>{values.thunder != null ? Math.round(values.thunder * 100) : '—'}</td>
                      <td>{values.ice != null ? Math.round(values.ice * 100) : '—'}</td>
                      <td>{values.dragon != null ? Math.round(values.dragon * 100) : '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p>肉質データはありません。</p>
        )}

        <h3>弱点・有効な効果</h3>

        {weaknessCategories.map((category) => (
          <section key={category.title} className="weakness-section">
            <h4>{category.title}</h4>

            <div className="weakness-list">
              {category.items.map((item) => {
                const matches = (selectedMonster.weaknesses ?? []).filter(
                  (weakness) =>
                    weakness.kind === item.kind &&
                    weakness[item.kind] === item.key
                )

                const levels = matches.map((weakness) => weakness.level)

                return (
                  <div
                    className="weakness-item"
                    key={`${item.kind}-${item.key}`}
                  >
                    <span className="weakness-icon">{item.icon}</span>

                    <span className="weakness-name">{item.label}</span>

                    <span className="weakness-level">
                      {levels.length > 0
                        ? levels.map((level) => `★ ${level}`).join(' / ')
                        : '—'}
                    </span>
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </section>
    </div>
  )}


    </main>
  )
}

export default App
