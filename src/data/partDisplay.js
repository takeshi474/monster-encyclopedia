import partNames from './PartNames.json'

// 部位・弱点の表示に使う定数データ（コンポーネントから分離）
export const partLabels = Object.fromEntries(
  partNames.map(({ part, names }) => [
    part,
    names?.ja || part,
  ])
)

export const partOrder = [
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

export const monsterPartLabels = {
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

export const weaknessCategories = [
  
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
export const partColumns = [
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
export const removeHideMonsters = [
  '護竜アルシュベルド',
  '護竜アンジャナフ亜種',
  'アルシュベルド',
  'アジャラカン',
  'リオレウス',
  'セルレギオス',
  'ラギアクルス',
]
