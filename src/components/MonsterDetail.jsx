import PartsTable from './PartsTable'
import WeaknessSection from './WeaknessSection'

// 詳細モーダル。見出し＋肉質表＋弱点、という構成だけを持つ
function MonsterDetail({ monster, icon, title, onClose }) {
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
        <PartsTable monster={monster} />

        <h3>弱点・有効な効果</h3>
        <WeaknessSection weaknesses={monster.weaknesses} />
      </section>
    </div>
  )
}

export default MonsterDetail
