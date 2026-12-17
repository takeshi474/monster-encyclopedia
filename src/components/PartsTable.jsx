import { useMemo, useState } from 'react'
import {
  monsterPartLabels,
  partColumns,
  partLabels,
  partOrder,
  removeHideMonsters,
} from '../data/partDisplay'

function partOrderIndex(part) {
  const index = partOrder.indexOf(part.part)
  return index === -1 ? Infinity : index
}

// 肉質テーブル。並び替えの state はこのコンポーネントが持つ（Day 32・33）
function PartsTable({ monster }) {
  // 並び順を state に持つ。key が null のときは部位の決まった順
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

  if (visibleParts.length === 0) {
    return <p>肉質データはありません。</p>
  }

  return (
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
  )
}

export default PartsTable
