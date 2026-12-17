import { weaknessCategories } from '../data/partDisplay'

// 弱点・有効な効果の表示。受け取るのは weaknesses だけ
function WeaknessSection({ weaknesses }) {
  return (
    <>
      {weaknessCategories.map((category) => (
        <section key={category.title} className="weakness-section">
          <h4>{category.title}</h4>

          <div className="weakness-list">
            {category.items.map((item) => {
              const matches = (weaknesses ?? []).filter(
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
    </>
  )
}

export default WeaknessSection
