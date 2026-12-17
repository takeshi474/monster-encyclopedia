import { useMemo, useState } from 'react'
import partNames from '../data/PartNames.json'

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

// 肉質テーブルの列（見出しクリックで並び替える対象）
const partColumns = [
  { key: 'slash', label: '斬' },
  { key: 'blunt', label: '打' },
  { key: 'pierce', label: '弾' },
  { key: 'fire', label: '火' },
  { key: 'water', label: '水' },
  { key: 'thunder', label: '雷' },
  { key: 'ice', label: '氷' },
  { key: 'dragon', label: '龍' },
]

// hide 行を表示から除外するモンスター
// （ラギアクルスの hide 8行は既知の8部位のもう1セットのため除外する）
const removeHideMonsters = [
  '護竜アルシュベルド',
  '護竜アンジャナフ亜種',
  'アルシュベルド',
  'アジャラカン',
  'リオレウス',
  'セルレギオス',
  'ラギアクルス',
]

function partOrderIndex(part) {
  const index = partOrder.indexOf(part.part)
  return index === -1 ? Infinity : index
}

// 詳細モーダル（Day 30 MonsterDetailとpropsの設計）
function MonsterDetail({ monster, icon, title, onClose }) {
  // 並び順を state に持つ（Day 33）。key が null のときは部位の決まった順
  const [sort, setSort] = useState({ key: null, direction: 'desc' })

  function handleSort(key) {
    setSort((prev) =>
      prev.key === key
        ? { key, direction: prev.direction === 'desc' ? 'asc' : 'desc' }
        : { key, direction: 'desc' }
    )
  }

  const visibleParts = useMemo(() => {
    const filtered = (monster.parts ?? []).filter((part) => {
      const isDuplicateGogmaziosHide =
        monster.name === 'ゴグマジオス' &&
        part.part === 'hide' &&
        monster.parts.find((p) => p.part === 'hide') !== part

      return (
        !(part.part === 'hide' && removeHideMonsters.includes(monster.name)) &&
        !isDuplicateGogmaziosHide
      )
    })

    // 元の配列を壊さないようコピーしてから sort する（Day 32）
    return [...filtered].sort((a, b) => {
      if (!sort.key) {
        return partOrderIndex(a) - partOrderIndex(b)
      }

      const aValue = a.multipliers?.[sort.key]
      const bValue = b.multipliers?.[sort.key]

      // 数値がない部位は、昇順・降順どちらでも最後に置く
      if (aValue == null && bValue == null) return partOrderIndex(a) - partOrderIndex(b)
      if (aValue == null) return 1
      if (bValue == null) return -1

      const diff = sort.direction === 'desc' ? bValue - aValue : aValue - bValue
      return diff !== 0 ? diff : partOrderIndex(a) - partOrderIndex(b)
    })
  }, [monster, sort])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <section
        className="monster-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label="閉じる">
          ✕
        </button>

        {icon && (
          <img
            src={`${import.meta.env.BASE_URL}images/monsters/${icon}`}
            alt={monster.name}
            className="monster-image"
          />
        )}

        <h2 id="modal-title">{monster.name}</h2>
        <p>{title ?? '別名未登録'}</p>
        <p>{monster.description || '説明はありません。'}</p>

        <h3>肉質</h3>
        <p className="sort-hint">見出しをクリックすると、その列の数値順に並び替えます。</p>

        {visibleParts.length > 0 ? (
          <div className="parts-table-wrapper">
            <table className="parts-table">
              <thead>
                <tr>
                  <th>
                    <button
                      type="button"
                      className="sort-button"
                      onClick={() => setSort({ key: null, direction: 'desc' })}
                    >
                      部位
                    </button>
                  </th>
                  {partColumns.map((column) => (
                    <th
                      key={column.key}
                      aria-sort={
                        sort.key === column.key
                          ? sort.direction === 'desc'
                            ? 'descending'
                            : 'ascending'
                          : undefined
                      }
                    >
                      <button
                        type="button"
                        className="sort-button"
                        onClick={() => handleSort(column.key)}
                      >
                        {column.label}
                        {sort.key === column.key
                          ? sort.direction === 'desc'
                            ? ' ▼'
                            : ' ▲'
                          : ''}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {visibleParts.map((part, index) => {
                  const values = part.multipliers ?? {}
                  const sameParts = (monster.parts ?? []).filter(
                    (p) => p.part === part.part
                  )
                  const partIndex = sameParts.indexOf(part)
                  const customLabel =
                    monsterPartLabels[monster.name]?.[part.part]?.[partIndex]
                  const label = customLabel ?? partLabels[part.part] ?? part.part

                  return (
                    <tr key={`${part.part}-${index}`}>
                      <td>{label}</td>
                      {partColumns.map((column) => {
                        const value = values[column.key]
                        const isPhysical = ['slash', 'blunt', 'pierce'].includes(column.key)
                        return (
                          <td
                            key={column.key}
                            className={isPhysical && value >= 0.45 ? 'hitzone-weak' : ''}
                          >
                            {value != null ? Math.round(value * 100) : '—'}
                          </td>
                        )
                      })}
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
                const matches = (monster.weaknesses ?? []).filter(
                  (weakness) =>
                    weakness.kind === item.kind &&
                    weakness[item.kind] === item.key
                )
                const levels = matches.map((weakness) => weakness.level)

                return (
                  <div className="weakness-item" key={`${item.kind}-${item.key}`}>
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
  )
}

export default MonsterDetail
