window.CATALOG_DATA = {
  groups: [
    {
      id: "shugei",
      nameHira: "しゅげいはん",
      nameJa: "手芸班",
      color: "#ec4899",
      bgColor: "#fdf2f8",
      borderColor: "#f9a8d4",
      pages: [
        { pageNo: 1, labelHira: "1まいめ", image: "assets/pages/shugei_p1.png" },
        { pageNo: 2, labelHira: "2まいめ", image: "assets/pages/shugei_p2.png" }
      ],
      iconSvg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="34" fill="#FCE7F3" stroke="#EC4899" stroke-width="3"/>
        <circle cx="40" cy="42" r="18" fill="#F472B6" stroke="#DB2777" stroke-width="2.5"/>
        <path d="M27 36C33 30 47 30 53 36M25 44C34 38 46 38 55 44M29 52C36 47 44 47 51 52" stroke="#FDF2F8" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M53 20L63 14" stroke="#9CA3AF" stroke-width="3" stroke-linecap="round"/>
        <circle cx="51" cy="21" r="3" fill="#EC4899"/>
      </svg>`
    },
    {
      id: "mokkou",
      nameHira: "もっこうはん",
      nameJa: "木工班",
      color: "#d97706",
      bgColor: "#fffbeb",
      borderColor: "#fcd34d",
      pages: [
        { pageNo: 1, labelHira: "1まいめ", image: "assets/pages/mokkou_p1.png" }
      ],
      iconSvg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="34" fill="#FEF3C7" stroke="#D97706" stroke-width="3"/>
        <rect x="20" y="42" width="40" height="16" rx="4" fill="#F59E0B" stroke="#92400E" stroke-width="2.5"/>
        <circle cx="29" cy="59" r="5" fill="#78350F"/>
        <circle cx="51" cy="59" r="5" fill="#78350F"/>
        <path d="M26 42L31 30H47L54 42" fill="#FBBF24" stroke="#92400E" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="33" y="34" width="10" height="6" rx="1" fill="#FEF3C7"/>
      </svg>`
    },
    {
      id: "kougei",
      nameHira: "こうげいはん",
      nameJa: "工芸班",
      color: "#0ea5e9",
      bgColor: "#f0f9ff",
      borderColor: "#7dd3fc",
      pages: [
        { pageNo: 1, labelHira: "1まいめ", image: "assets/pages/kougei_p1.png" }
      ],
      iconSvg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="34" fill="#E0F2FE" stroke="#0284C7" stroke-width="3"/>
        <rect x="24" y="30" width="32" height="32" rx="4" fill="#FEF3C7" stroke="#0369A1" stroke-width="2.5"/>
        <path d="M32 30V24C32 19.5 35.5 16 40 16C44.5 16 48 19.5 48 24V30" stroke="#0369A1" stroke-width="3" stroke-linecap="round"/>
        <circle cx="40" cy="46" r="7" fill="#38BDF8" stroke="#0369A1" stroke-width="2"/>
      </svg>`
    },
    {
      id: "shikou",
      nameHira: "しこうはん",
      nameJa: "紙工班",
      color: "#8b5cf6",
      bgColor: "#f5f3ff",
      borderColor: "#c4b5fd",
      pages: [
        { pageNo: 1, labelHira: "1まいめ", image: "assets/pages/shikou_p1.png" }
      ],
      iconSvg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="34" fill="#EDE9FE" stroke="#7C3AED" stroke-width="3"/>
        <rect x="22" y="24" width="36" height="36" rx="4" fill="#FFFFFF" stroke="#6D28D9" stroke-width="2.5"/>
        <rect x="22" y="24" width="36" height="10" rx="3" fill="#A78BFA" stroke="#6D28D9" stroke-width="2"/>
        <circle cx="31" cy="22" r="2.5" fill="#4C1D95"/>
        <circle cx="49" cy="22" r="2.5" fill="#4C1D95"/>
        <path d="M29 42H51M29 49H45" stroke="#7C3AED" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: "eco",
      nameHira: "えこえんげいはん",
      nameJa: "エコ園芸班",
      color: "#16a34a",
      bgColor: "#f0fdf4",
      borderColor: "#86efac",
      pages: [
        { pageNo: 1, labelHira: "1まいめ", image: "assets/pages/eco_p1.png" },
        { pageNo: 2, labelHira: "2まいめ", image: "assets/pages/eco_p2.png" }
      ],
      iconSvg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="34" fill="#DCFCE7" stroke="#16A34A" stroke-width="3"/>
        <circle cx="40" cy="30" r="7" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>
        <circle cx="40" cy="19" r="6" fill="#F472B6"/>
        <circle cx="50" cy="26" r="6" fill="#F472B6"/>
        <circle cx="47" cy="37" r="6" fill="#F472B6"/>
        <circle cx="33" cy="37" r="6" fill="#F472B6"/>
        <circle cx="30" cy="26" r="6" fill="#F472B6"/>
        <circle cx="40" cy="28" r="5" fill="#FDE047"/>
        <path d="M40 40V60" stroke="#15803D" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M40 52C34 46 27 48 27 53C31 56 37 55 40 52Z" fill="#22C55E"/>
        <path d="M40 49C46 43 53 45 53 50C49 53 43 52 40 49Z" fill="#22C55E"/>
      </svg>`
    }
  ],

  items: [
    // ===== 手芸班 (12点) =====
    {
      id: "shugei_01", groupId: "shugei", pageNo: 1, no: "No.1",
      nameHira: "ざぶとん", nameJa: "ざぶとん", price: 500,
      image: "assets/items/shugei_01.png",
      hotspot: { x: 8.5, y: 14.8, w: 27.0, h: 18.0 }
    },
    {
      id: "shugei_02", groupId: "shugei", pageNo: 1, no: "No.2",
      nameHira: "くりすますりーす", nameJa: "クリスマスリース", price: 400,
      image: "assets/items/shugei_02.png",
      hotspot: { x: 36.2, y: 14.8, w: 26.5, h: 18.0 }
    },
    {
      id: "shugei_03", groupId: "shugei", pageNo: 1, no: "No.3",
      nameHira: "くりすますりーす かざりつけきっと", nameJa: "クリスマスリース かざりつけキット", price: 300,
      image: "assets/items/shugei_03.png",
      hotspot: { x: 63.3, y: 14.8, w: 27.5, h: 18.0 }
    },
    {
      id: "shugei_04", groupId: "shugei", pageNo: 1, no: "No.4",
      nameHira: "はんがーもっぷ", nameJa: "ハンガーモップ", price: 200,
      image: "assets/items/shugei_04.png",
      hotspot: { x: 8.5, y: 41.8, w: 27.0, h: 18.2 }
    },
    {
      id: "shugei_05", groupId: "shugei", pageNo: 1, no: "No.5",
      nameHira: "ちいさなまっと", nameJa: "ちいさなマット", price: 100,
      image: "assets/items/shugei_05.png",
      hotspot: { x: 36.2, y: 41.8, w: 26.5, h: 18.2 }
    },
    {
      id: "shugei_06", groupId: "shugei", pageNo: 1, no: "No.6",
      nameHira: "はなごむ", nameJa: "はなゴム", price: 100,
      image: "assets/items/shugei_06.png",
      hotspot: { x: 63.3, y: 41.8, w: 27.5, h: 18.2 }
    },
    {
      id: "shugei_07", groupId: "shugei", pageNo: 1, no: "No.7",
      nameHira: "おーなめんと", nameJa: "オーナメント", price: 50,
      image: "assets/items/shugei_07.png",
      hotspot: { x: 8.5, y: 68.8, w: 27.0, h: 18.2 }
    },
    {
      id: "shugei_08", groupId: "shugei", pageNo: 1, no: "No.8",
      nameHira: "すとらっぷ", nameJa: "ストラップ", price: 50,
      image: "assets/items/shugei_08.png",
      hotspot: { x: 36.2, y: 68.8, w: 26.5, h: 18.2 }
    },
    {
      id: "shugei_09", groupId: "shugei", pageNo: 1, no: "No.9",
      nameHira: "ぶれすれっと", nameJa: "ブレスレット", price: 50,
      image: "assets/items/shugei_09.png",
      hotspot: { x: 63.3, y: 68.8, w: 27.5, h: 18.2 }
    },
    {
      id: "shugei_10", groupId: "shugei", pageNo: 2, no: "No.10",
      nameHira: "めじるしあくせさりー", nameJa: "めじるしアクセサリー", price: 200,
      image: "assets/items/shugei_10.png",
      hotspot: { x: 8.8, y: 10.4, w: 26.6, h: 17.8 }
    },
    {
      id: "shugei_11", groupId: "shugei", pageNo: 2, no: "No.11",
      nameHira: "みにりーす", nameJa: "ミニリース", price: 200,
      image: "assets/items/shugei_11.png",
      hotspot: { x: 36.3, y: 10.4, w: 26.2, h: 17.8 }
    },
    {
      id: "shugei_12", groupId: "shugei", pageNo: 2, no: "No.12",
      nameHira: "ころころふるーつ", nameJa: "ころころフルーツ", price: 200,
      image: "assets/items/shugei_12.png",
      hotspot: { x: 63.3, y: 10.4, w: 27.5, h: 17.8 }
    },

    // ===== 木工班 (7点) =====
    {
      id: "mokkou_01", groupId: "mokkou", pageNo: 1, no: "No.1",
      nameHira: "なべしき", nameJa: "なべしき", price: 200,
      image: "assets/items/mokkou_01.png",
      hotspot: { x: 5.0, y: 13.0, w: 28.2, h: 19.0 }
    },
    {
      id: "mokkou_02", groupId: "mokkou", pageNo: 1, no: "No.2",
      nameHira: "こーすたー", nameJa: "コースター", price: 150,
      image: "assets/items/mokkou_02.png",
      hotspot: { x: 34.4, y: 13.0, w: 28.2, h: 19.0 }
    },
    {
      id: "mokkou_03", groupId: "mokkou", pageNo: 1, no: "No.3",
      nameHira: "すまほおき", nameJa: "スマホ置き", price: 200,
      image: "assets/items/mokkou_03.png",
      hotspot: { x: 63.8, y: 13.0, w: 30.5, h: 19.0 }
    },
    {
      id: "mokkou_04", groupId: "mokkou", pageNo: 1, no: "No.4",
      nameHira: "くるまの おもちゃ", nameJa: "くるまのおもちゃ", price: 150,
      image: "assets/items/mokkou_04.png",
      hotspot: { x: 5.0, y: 40.0, w: 28.4, h: 19.2 }
    },
    {
      id: "mokkou_05", groupId: "mokkou", pageNo: 1, no: "No.5",
      nameHira: "ばすの おもちゃ", nameJa: "バスのおもちゃ", price: 150,
      image: "assets/items/mokkou_05.png",
      hotspot: { x: 34.3, y: 40.0, w: 28.4, h: 19.2 }
    },
    {
      id: "mokkou_06", groupId: "mokkou", pageNo: 1, no: "No.6",
      nameHira: "はしおき（2こ せっと）", nameJa: "箸置き（2個）", price: 150,
      image: "assets/items/mokkou_06.png",
      hotspot: { x: 63.5, y: 40.0, w: 30.8, h: 19.2 }
    },
    {
      id: "mokkou_07", groupId: "mokkou", pageNo: 1, no: "No.7",
      nameHira: "きーほるだー", nameJa: "キーホルダー（1個）", price: 150,
      image: "assets/items/mokkou_07.png",
      hotspot: { x: 63.5, y: 67.2, w: 30.2, h: 16.2 }
    },

    // ===== 工芸班 (4点) =====
    {
      id: "kougei_01", groupId: "kougei", pageNo: 1, no: "No.1",
      nameHira: "てづくり ねんど まぐねっと（2こ せっと）", nameJa: "てづくり粘土マグネット（2個）", price: 100,
      image: "assets/items/kougei_01.png",
      hotspot: { x: 6.8, y: 18.0, w: 31.2, h: 17.2 }
    },
    {
      id: "kougei_02", groupId: "kougei", pageNo: 1, no: "No.2",
      nameHira: "うっどびーず すとらっぷ", nameJa: "ウッドビーズストラップ", price: 100,
      image: "assets/items/kougei_02.png",
      hotspot: { x: 50.8, y: 18.0, w: 32.5, h: 17.2 }
    },
    {
      id: "kougei_03", groupId: "kougei", pageNo: 1, no: "No.3",
      nameHira: "こめぶくろの えこばっぐ", nameJa: "こめぶくろのエコバッグ", price: 100,
      image: "assets/items/kougei_03.png",
      hotspot: { x: 6.4, y: 54.4, w: 32.5, h: 19.0 }
    },
    {
      id: "kougei_04", groupId: "kougei", pageNo: 1, no: "No.4",
      nameHira: "びーず すとらっぷ", nameJa: "ビーズストラップ", price: 100,
      image: "assets/items/kougei_04.png",
      hotspot: { x: 60.4, y: 54.4, w: 32.5, h: 19.0 }
    },

    // ===== 紙工班 (3点) =====
    {
      id: "shikou_01", groupId: "shikou", pageNo: 1, no: "No.1",
      nameHira: "かれんだー", nameJa: "カレンダー", price: 400,
      image: "assets/items/shikou_01.png",
      hotspot: { x: 5.5, y: 23.6, w: 44.0, h: 16.6 }
    },
    {
      id: "shikou_02", groupId: "shikou", pageNo: 1, no: "No.2",
      nameHira: "めもちょう", nameJa: "メモちょう", price: 150,
      image: "assets/items/shikou_02.png",
      hotspot: { x: 9.2, y: 46.2, w: 32.5, h: 16.6 }
    },
    {
      id: "shikou_03", groupId: "shikou", pageNo: 1, no: "No.3",
      nameHira: "がちゃがちゃ", nameJa: "ガチャガチャ", price: 100,
      image: "assets/items/shikou_03.png",
      hotspot: { x: 7.8, y: 69.2, w: 41.2, h: 18.8 }
    },

    // ===== エコ園芸班 (18点) =====
    {
      id: "eco_01", groupId: "eco", pageNo: 1, no: "No.1",
      nameHira: "しめなわ", nameJa: "しめ縄", price: 250,
      image: "assets/items/eco_01.png",
      hotspot: { x: 4.8, y: 15.0, w: 28.5, h: 15.2 }
    },
    {
      id: "eco_02", groupId: "eco", pageNo: 1, no: "No.2",
      nameHira: "ぶーけ", nameJa: "ブーケ", price: 100,
      image: "assets/items/eco_02.png",
      hotspot: { x: 34.6, y: 15.0, w: 28.5, h: 15.2 }
    },
    {
      id: "eco_03", groupId: "eco", pageNo: 1, no: "No.3",
      nameHira: "りーす", nameJa: "リース", price: 250,
      image: "assets/items/eco_03.png",
      hotspot: { x: 65.0, y: 15.0, w: 26.5, h: 15.2 }
    },
    {
      id: "eco_04", groupId: "eco", pageNo: 1, no: "No.4",
      nameHira: "かーどけーす", nameJa: "カードケース", price: 200,
      image: "assets/items/eco_04.png",
      hotspot: { x: 4.5, y: 41.4, w: 29.5, h: 15.2 }
    },
    {
      id: "eco_05", groupId: "eco", pageNo: 1, no: "No.5",
      nameHira: "れじんこーすたー", nameJa: "レジンコースター", price: 300,
      image: "assets/items/eco_05.png",
      hotspot: { x: 35.0, y: 41.4, w: 28.8, h: 15.2 }
    },
    {
      id: "eco_06", groupId: "eco", pageNo: 1, no: "No.6",
      nameHira: "めもすたんど", nameJa: "メモスタンド", price: 300,
      image: "assets/items/eco_06.png",
      hotspot: { x: 64.6, y: 41.4, w: 28.5, h: 15.2 }
    },
    {
      id: "eco_07", groupId: "eco", pageNo: 1, no: "No.7",
      nameHira: "へあごむ（かぷせる）", nameJa: "ヘアゴム（カプセル）", price: 150,
      image: "assets/items/eco_07.png",
      hotspot: { x: 5.0, y: 67.8, w: 28.5, h: 15.5 }
    },
    {
      id: "eco_08", groupId: "eco", pageNo: 1, no: "No.8",
      nameHira: "へあごむ（れじん）", nameJa: "ヘアゴム（レジン）", price: 250,
      image: "assets/items/eco_08.png",
      hotspot: { x: 34.8, y: 67.8, w: 29.0, h: 15.5 }
    },
    {
      id: "eco_09", groupId: "eco", pageNo: 1, no: "No.9",
      nameHira: "へあぴん", nameJa: "ヘアピン（1個）", price: 150,
      image: "assets/items/eco_09.png",
      hotspot: { x: 65.0, y: 67.8, w: 28.2, h: 15.5 }
    },
    {
      id: "eco_10", groupId: "eco", pageNo: 2, no: "No.10",
      nameHira: "ぼーるぺん", nameJa: "ボールペン", price: 300,
      image: "assets/items/eco_10.png",
      hotspot: { x: 5.2, y: 13.8, w: 25.5, h: 15.0 }
    },
    {
      id: "eco_11", groupId: "eco", pageNo: 2, no: "No.11",
      nameHira: "4しょく ぼーるぺん", nameJa: "4色ボールペン", price: 300,
      image: "assets/items/eco_11.png",
      hotspot: { x: 36.2, y: 13.8, w: 24.5, h: 15.0 }
    },
    {
      id: "eco_12", groupId: "eco", pageNo: 2, no: "No.12",
      nameHira: "はーばりうむ ぼーるぺん", nameJa: "ハーバリウムボールペン", price: 200,
      image: "assets/items/eco_12.png",
      hotspot: { x: 64.8, y: 13.8, w: 25.6, h: 15.0 }
    },
    {
      id: "eco_13", groupId: "eco", pageNo: 2, no: "No.13",
      nameHira: "あんぶれらまーかー", nameJa: "アンブレラマーカー", price: 200,
      image: "assets/items/eco_13.png",
      hotspot: { x: 5.8, y: 37.0, w: 27.2, h: 14.6 }
    },
    {
      id: "eco_14", groupId: "eco", pageNo: 2, no: "No.14",
      nameHira: "びーず きーほるだー", nameJa: "ビーズキーホルダー", price: 250,
      image: "assets/items/eco_14.png",
      hotspot: { x: 35.2, y: 37.0, w: 27.6, h: 14.6 }
    },
    {
      id: "eco_15", groupId: "eco", pageNo: 2, no: "No.15",
      nameHira: "きーほるだー", nameJa: "キーホルダー", price: 200,
      image: "assets/items/eco_15.png",
      hotspot: { x: 65.5, y: 37.0, w: 27.5, h: 14.6 }
    },
    {
      id: "eco_16", groupId: "eco", pageNo: 2, no: "No.16",
      nameHira: "すとらっぷ（かぷせる）", nameJa: "ストラップ（カプセル）", price: 150,
      image: "assets/items/eco_16.png",
      hotspot: { x: 5.8, y: 59.8, w: 27.2, h: 16.0 }
    },
    {
      id: "eco_17", groupId: "eco", pageNo: 2, no: "No.17",
      nameHira: "すとらっぷ（れじん）", nameJa: "ストラップ（レジン）", price: 250,
      image: "assets/items/eco_17.png",
      hotspot: { x: 35.2, y: 59.8, w: 27.8, h: 16.0 }
    },
    {
      id: "eco_18", groupId: "eco", pageNo: 2, no: "No.18",
      nameHira: "がちゃがちゃ", nameJa: "ガチャガチャ", price: 100,
      image: "assets/items/eco_18.png",
      hotspot: { x: 68.0, y: 59.8, w: 22.5, h: 16.0 }
    }
  ]
};
