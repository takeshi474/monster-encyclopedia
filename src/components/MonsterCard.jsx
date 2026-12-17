// 一覧に並ぶモンスター1体分のカード（Day 3 props / Day 4 コンポーネント分割）
function MonsterCard({ monster, icon, title, onSelect }) {
  return (
    <section className="monster-card">
      {icon && (
        <img
          src={`${import.meta.env.BASE_URL}images/monsters/${icon}`}
          alt={monster.name}
          className="monster-image"
        />
      )}

      <h2>{monster.name}</h2>
      <p>{title ?? '別名未登録'}</p>
      <button onClick={() => onSelect(monster)}>
        詳細を見る
      </button>
    </section>
  )
}

export default MonsterCard
