// ============================================================
//  كل بيانات المحل هنا. لتغيير المحل (كافي آخر) عدّل هذا الملف فقط.
//  المصدر: منيو سينابون ليبيا الرسمي (نوفمبر 2026)
// ============================================================
window.SHOP = {
  name: "Cinnabon Libya",
  nameAr: "سينابون ليبيا",
  logo: "logo.png",
  colors: {
    primary: "#14234B",   // كحلي
    accent:  "#3FD3DB",   // تركواز
    accentDark: "#1BAFB9",
    bg:      "#FFF7EC",   // كريمي
    price:   "#8A4B23"    // قرفة
  },
  currency: "د.ل",
  showPrices: true,       // false = تخفي كل الأسعار

  // رابط بطاقة الولاء (من Stampa). يتعبى بعد ما نكملوا إعداد البطاقة.
  cardUrl: "https://www.stampa.app/c/nuri-wael",
  cardTitle: "بطاقة الولاء",
  cardText: "10 أختام = رول كلاسيك مجاني 🎁",

  social: [
    { label: "فيسبوك", handle: "@Cinnabon LY", url: "https://www.facebook.com/search/top?q=Cinnabon%20LY" },
    { label: "إنستغرام", handle: "@cinnabon.ly", url: "https://www.instagram.com/cinnabon.ly/" }
  ],

  branches: [
    { name: "فرع بلعون",         area: "الطريق الدائري الثالث، بلعون", phone: "0914561919", maps: "https://maps.google.com/?q=Cinnabon+Balaoun+Benghazi" },
    { name: "فرع فينيسيا",       area: "فينيسيا، بنغازي",              phone: "0915633131", maps: "https://maps.google.com/?q=Cinnabon+Venecia+Benghazi" },
    { name: "فرع شارع المركبات", area: "شارع المركبات، بنغازي",        phone: "",           maps: "https://maps.google.com/?q=Cinnabon+Markabat+Benghazi" }
  ],

  // كل صنف: name (عربي)، en (الاسم الأصلي)، desc، icon، و price (رقم) أو sizes [[الحجم, السعر], ...]
  // icon: roll | choco | pecan | mini | bites | box | cup | iced | chill | combo
  menu: [
    { cat: "رولات سينابون", items: [
      { name: "سينابون", en: "Cinnabon®", desc: "رول القرفة الأصلي مع الكريمة المشهورة", icon: "roll", tag: "الأصلي",
        sizes: [["كلاسيك", 30], ["ميني بون", 23], ["بون بايتس 5 قطع", 26]] },
      { name: "شوكوبون", en: "ChocoBon™", desc: "صوص شوكولاتة غني فوق الرول", icon: "choco",
        sizes: [["كلاسيك", 32], ["ميني بون", 25], ["بون بايتس 5 قطع", 26]] },
      { name: "كراميل بيكان بون", en: "Caramel PecanBon®", desc: "كراميل وجوز البيكان المحمّص", icon: "pecan",
        sizes: [["كلاسيك", 35], ["ميني بون", 27], ["بون بايتس 5 قطع", 30]] }
    ]},
    { cat: "عالطريق", items: [
      { name: "رول أون ذا غو", en: "Roll on the Go™", desc: "قطع الرول في كوب، للطريق", icon: "bites", tag: "جديد",
        sizes: [["سينابون", 19], ["شوكو", 19], ["كراميل بيكان", 22], ["شوكو بيكان", 22]] },
      { name: "سينامون تشيبس", en: "Cinnamon Chips", desc: "10 قطع مقرمشة بالقرفة", icon: "bites", price: 17 }
    ]},
    { cat: "الكومبو", items: [
      { name: "رول أون ذا غو + ليموناضة", en: "Roll on the Go & Lemonade", icon: "combo", price: 30 },
      { name: "2 بون بايتس + أي قهوة", en: "2 BonBites & any Coffee", icon: "combo", price: 20 },
      { name: "2 ميني بون + لاتيه ساخن", en: "2 MiniBon & Hot Latte", icon: "combo", price: 56 }
    ]},
    { cat: "سينا باكس", note: "خذها للحوش وسخّنها بعدين. تقدر تضيف شوكوبون أو كراميل بيكان بزيادة في السعر.", items: [
      { name: "علبة كلاسيك", en: "Classic", icon: "box", sizes: [["4 حبات", 110], ["6 حبات", 165]] },
      { name: "علبة ميني بون", en: "MiniBon®", icon: "box", sizes: [["9 حبات", 185], ["15 حبة", 305]] },
      { name: "علبة بون بايتس", en: "BonBites™", icon: "box", sizes: [["15 قطعة", 70]] }
    ]},
    { cat: "قهوة ساخنة", note: "أضف نكهة فانيلا أو شوكولاتة أو كراميل بـ 3 د.ل", items: [
      { name: "ماكياتو", en: "Macchiato", icon: "cup", sizes: [["سنقل", 6], ["دبل", 8]] },
      { name: "إسبريسو", en: "Espresso", icon: "cup", sizes: [["سنقل", 5], ["دبل", 6]] },
      { name: "لاتيه", en: "Latte", icon: "cup", sizes: [["صغير", 10], ["وسط", 12], ["كبير", 14]] },
      { name: "كابتشينو", en: "Cappuccino", icon: "cup", sizes: [["صغير", 10], ["وسط", 12], ["كبير", 14]] },
      { name: "أمريكانو", en: "Americano", icon: "cup", sizes: [["صغير", 8], ["وسط", 10], ["كبير", 12]] },
      { name: "موكا", en: "Mocha", icon: "cup", sizes: [["صغير", 18], ["وسط", 21], ["كبير", 24]] },
      { name: "شوكولاتة ساخنة", en: "Hot Chocolate", icon: "cup", sizes: [["صغير", 17], ["وسط", 20], ["كبير", 23]] },
      { name: "بندق ساخن بالنوتيلا", en: "Hot Hazelnut", icon: "cup", sizes: [["صغير", 18], ["وسط", 21], ["كبير", 24]] },
      { name: "قهوة عربية", en: "Arabic Coffee", icon: "cup", sizes: [["سنقل", 7], ["دبل", 9]] }
    ]},
    { cat: "قهوة مثلجة", note: "أضف نكهة فانيلا أو شوكولاتة أو كراميل بـ 3 د.ل", items: [
      { name: "آيس لاتيه", en: "Iced Latte", icon: "iced", sizes: [["وسط", 15], ["كبير", 17]] },
      { name: "آيس كراميل ماكياتو", en: "Caramel Macchiato", icon: "iced", sizes: [["وسط", 18], ["كبير", 20]] },
      { name: "آيس أمريكانو", en: "Americano", icon: "iced", sizes: [["وسط", 11], ["كبير", 13]] },
      { name: "آيس كوفي", en: "Coffee", icon: "iced", sizes: [["وسط", 16], ["كبير", 18]] }
    ]},
    { cat: "شيلاتا", items: [
      { name: "كوكيز آند كريم", en: "Cookies & Cream", icon: "chill", tag: "الأكثر طلبًا", sizes: [["وسط", 20], ["كبير", 24]] },
      { name: "شوكولاتة موكا", en: "Chocolate Mocha", icon: "chill", sizes: [["وسط", 20], ["كبير", 24]] },
      { name: "سينامون رول", en: "Cinnamon Roll", icon: "chill", sizes: [["وسط", 20], ["كبير", 24]] },
      { name: "كراميل لاتيه", en: "Caramel Latte", icon: "chill", sizes: [["وسط", 20], ["كبير", 24]] },
      { name: "فراولة", en: "Strawberry", icon: "chill", sizes: [["وسط", 20], ["كبير", 24]] },
      { name: "مانجو", en: "Mango", icon: "chill", sizes: [["وسط", 20], ["كبير", 24]] }
    ]},
    { cat: "مشروبات مميزة", items: [
      { name: "ماكارا سينامون لاتيه", en: "Makara® Cinnamon Lattes", icon: "cup", sizes: [["وسط", 18], ["كبير", 20]] },
      { name: "ريفريشر", en: "Refreshers", desc: "مانجو أو فراولة", icon: "iced", sizes: [["وسط", 18], ["كبير", 20]] },
      { name: "ماتشا لاتيه", en: "Matcha Lattes", icon: "iced", sizes: [["وسط", 25], ["كبير", 30]] }
    ]}
  ]
};
