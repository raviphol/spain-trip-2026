// Spain Trip Dec 18–30, 2026 — Raviphol, Jiayu & Haiyan
// Full English + Simplified Chinese (EN / 中文) data with official websites & China-ready links

const PHOTOS = {
  bcnCathedral: "https://commons.wikimedia.org/wiki/Special:FilePath/Barcelona_Cathedral_Saint_Eulalia.jpg?width=900",
  sagrada: "https://commons.wikimedia.org/wiki/Special:FilePath/Sagrada_Fam%C3%ADlia,_Barcelona.jpg?width=900",
  casaBatllo: "https://commons.wikimedia.org/wiki/Special:FilePath/Casa_Batllo_Overview_Barcelona_Spain_cut.jpg?width=900",
  boqueria: "https://commons.wikimedia.org/wiki/Special:FilePath/La_Boqueria,_Barcelona.jpg?width=900",
  parkGuell: "https://commons.wikimedia.org/wiki/Special:FilePath/Park_G%C3%BCell_Barcelona.jpg?width=900",
  alcazaba: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Alcazaba_de_M%C3%A1laga_overview.jpg/960px-Alcazaba_de_M%C3%A1laga_overview.jpg",
  frigiliana: "https://commons.wikimedia.org/wiki/Special:FilePath/Frigiliana_calles.jpg?width=900",
  nerja: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/View_from_Balc%C3%B3n_de_Europa_in_Nerja_2014.jpg/960px-View_from_Balc%C3%B3n_de_Europa_in_Nerja_2014.jpg",
  ronda: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/The_Puente_Nuevo_in_Ronda_%287077354065%29.jpg/960px-The_Puente_Nuevo_in_Ronda_%287077354065%29.jpg",
  setenil: "https://commons.wikimedia.org/wiki/Special:FilePath/Setenil_de_las_Bodegas_13.jpg?width=900",
  miradorGranada: "https://commons.wikimedia.org/wiki/Special:FilePath/Vista_de_la_Alhambra.jpg?width=900",
  alhambra: "https://commons.wikimedia.org/wiki/Special:FilePath/Alhambra_-_Granada.jpg?width=900",
  alcala: "https://commons.wikimedia.org/wiki/Special:FilePath/017208_-_Alcal%C3%A1_de_Henares.jpg?width=900"
};

// Link builders (EN vs China-accessible ZH)
function mapsSearch(q) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

function mapsDir(origin, dest, waypoints = [], mode = "walking") {
  let url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&travelmode=${mode}`;
  if (waypoints.length) {
    url += `&waypoints=${encodeURIComponent(waypoints.join("|"))}`;
  }
  return url;
}

function amapSearch(q) {
  return `https://uri.amap.com/search?keyword=${encodeURIComponent(q)}&src=espana2026&callnative=1`;
}

function appleMapsSearch(q) {
  return `https://maps.apple.com/?q=${encodeURIComponent(q)}`;
}

function appleMapsDir(origin, dest, mode = "walking") {
  const flg = mode === "driving" ? "d" : "w";
  return `https://maps.apple.com/?saddr=${encodeURIComponent(origin)}&daddr=${encodeURIComponent(dest)}&dirflg=${flg}`;
}

function flightStatusGoogle(code) {
  return `https://www.google.com/search?q=${encodeURIComponent(code + " flight status")}`;
}

function flightAware(icao) {
  return `https://www.flightaware.com/live/flight/${encodeURIComponent(icao)}`;
}

function variflightUrl(iataCode) {
  return `https://www.variflight.com/flight/fnum/${encodeURIComponent(iataCode)}.html`;
}

function baiduFlightUrl(iataCode) {
  return `https://www.baidu.com/s?wd=${encodeURIComponent(iataCode + " 航班动态")}`;
}

function baikeUrl(title) {
  return `https://baike.baidu.com/item/${encodeURIComponent(title)}`;
}

const UI_STRINGS = {
  en: {
    pageTitle: "España 2026 · Raviphol, Jiayu & Haiyan",
    brandTitle: "España 2026",
    brandSub: "Dec 18–30 · Raviphol, Jiayu & Haiyan",
    clockSpain: "CET",
    clockSecond: "PT",
    clockTitle: "Spain (CET) vs California (PT)",
    btnToday: "Today",
    navDays: "📅 Day by Day",
    navFlights: "✈️ Flights",
    navWallet: "🎟️ Tickets & Stays",
    navChecklist: "✅ Checklist",
    mDays: "Days",
    mFlights: "Flights",
    mWallet: "Tickets",
    mChecklist: "To-Dos",
    flightsHeading: "Flights & Live Status",
    flightsSub: "Tap any flight to check real-time status, gates, or airline check-in.",
    walletHeading: "Tickets, Stays & Car",
    walletSub: "Official websites, addresses, visitor tips, hotels, and Avis rental.",
    walletTicketsTitle: "🎟️ Attraction Tickets",
    walletHotelsTitle: "🏨 Hotels & Apartments",
    walletCarTitle: "🚗 Rental Car (Avis)",
    checklistHeading: "To-dos & Reminders",
    checklistSub: "Saved automatically on your device so you can check items off as you go.",
    filterAll: "All (12)",
    filterRaviphol: "Raviphol",
    filterJiayu: "Jiayu",
    filterHaiyan: "Haiyan",
    dayPrefix: "Day",
    todayTag: "TODAY",
    tonightBase: "Tonight's Base",
    openDayRoute: "🗺️ Open Day Route in Maps",
    googleMaps: "🗺️ Google Maps",
    navigate: "🗺️ Navigate",
    officialSite: "🌐 Official Site",
    infoLink: "🌐 Info / Website",
    call: "📞 Call",
    copyRef: "📋 Copy Ref",
    openTicket: "🎟️ Open Ticket",
    liveStatus: "✈️ Live Status",
    flightAware: "📡 FlightAware",
    airlineCheckin: "✅ Airline Check-in",
    gmail: "✉️ Gmail",
    pinDetail: "PIN / Detail",
    bookingOrder: "Booking / Order",
    travelers: "Travelers",
    ref: "Ref",
    checkin: "In",
    checkout: "Out",
    driver: "Driver",
    pickup: "Pick-up",
    returnLbl: "Return",
    rules: "Rules",
    agpPickup: "🗺️ AGP Pick-up",
    madReturn: "🗺️ MAD T1 Return",
    doneProgress: (done, total, pct) => `${done} / ${total} done (${pct}%)`,
    toastCopied: (label, text) => `Copied ${label}: ${text}`,
    toastVisited: "Marked as visited ✓",
    toastToday: (d) => `Jumped to Today (${d})`,
    toastStarts: "Trip starts Fri Dec 18!",
    toastLang: "Switched to English"
  },
  zh: {
    pageTitle: "西班牙之旅 2026 · Raviphol、佳瑜与海燕",
    brandTitle: "西班牙之旅 2026",
    brandSub: "12月18日–30日 · Raviphol、佳瑜与海燕",
    clockSpain: "西班牙",
    clockSecond: "北京",
    clockTitle: "西班牙时间 (CET) 与 北京时间 (CST)",
    btnToday: "今天",
    navDays: "📅 每日行程",
    navFlights: "✈️ 航班动态",
    navWallet: "🎟️ 门票与住宿",
    navChecklist: "✅ 行前清单",
    mDays: "每日行程",
    mFlights: "航班",
    mWallet: "门票住宿",
    mChecklist: "清单",
    flightsHeading: "航班与实时动态",
    flightsSub: "点击即可通过飞常准或百度查询航班实时状态、登机口及值机入口（国内网络可用）。",
    walletHeading: "门票、酒店与租车",
    walletSub: "汇总所有景点信息、酒店地址与官网、以及 Avis 租车信息。",
    walletTicketsTitle: "🎟️ 景点门票",
    walletHotelsTitle: "🏨 酒店与公寓",
    walletCarTitle: "🚗 租车信息 (Avis)",
    checklistHeading: "行前待办与提醒",
    checklistSub: "勾选进度会自动保存在当前手机浏览器中，方便随时核对。",
    filterAll: "全部航班 (12)",
    filterRaviphol: "Raviphol",
    filterJiayu: "佳瑜 (Jiayu)",
    filterHaiyan: "海燕 (Haiyan)",
    dayPrefix: "第",
    daySuffix: "天",
    todayTag: "今天",
    tonightBase: "当晚住宿",
    openDayRoute: "📍 苹果地图今日路线",
    amapBtn: "🗺️ 高德地图",
    appleMapsBtn: "📍 苹果地图",
    officialSite: "🌐 官方网站",
    infoLink: "🌐 官网 / 介绍",
    baikeBtn: "📖 中文百科",
    call: "📞 致电",
    copyRef: "📋 复制订单号",
    openTicket: "🎟️ 查看门票",
    variflight: "✈️ 飞常准动态",
    baiduFlight: "🔍 百度查航班",
    airlineCheckin: "✅ 航司值机",
    pinDetail: "PIN / 备注",
    bookingOrder: "预订号 / 订单号",
    travelers: "乘机人",
    ref: "参考号",
    checkin: "入住",
    checkout: "退房",
    driver: "驾驶人",
    pickup: "取车",
    returnLbl: "还车",
    rules: "注意事项",
    agpPickup: "🗺️ 高德：马拉加机场取车",
    madReturn: "🗺️ 高德：马德里T1还车",
    doneProgress: (done, total, pct) => `已完成 ${done} / ${total} 项 (${pct}%)`,
    toastCopied: (label, text) => `已复制${label}：${text}`,
    toastVisited: "已打卡完成 ✓",
    toastToday: (d) => `已跳转至今天（${d}）`,
    toastStarts: "行程将于 12月18日（周五）启程！",
    toastLang: "已切换为中文模式（已启用高德/苹果地图与飞常准）"
  }
};

const HOTELS = {
  innside: {
    id: "innside",
    name: { en: "INNSiDE Barcelona Aeropuerto", zh: "巴塞罗那机场 INNSiDE 酒店 (Meliá)" },
    brand: { en: "Meliá", zh: "美利亚酒店集团 Meliá" },
    nights: { en: "Sat Dec 19 (1 night)", zh: "12月19日 周六（1晚）" },
    address: "Plaça del Pla de L'Estany 1-2, Polígono Mas Blau II, 08820 El Prat de Llobregat",
    phone: "+34 933 78 10 00",
    checkin: { en: "From 16:00", zh: "16:00 起" },
    checkout: { en: "By 12:00", zh: "12:00 前" },
    mapQuery: "INNSiDE by Melia Barcelona Aeropuerto, El Prat de Llobregat",
    mapQueryZh: "INNSiDE Barcelona Aeropuerto 巴塞罗那机场酒店",
    websiteUrl: "https://www.melia.com/en/hotels/spain/barcelona/innside-barcelona-aeropuerto",
    websiteUrlZh: "https://www.melia.com/zh/hotels/spain/barcelona/innside-barcelona-aeropuerto",
    notes: {
      en: "1 room, 2 adults (Raviphol & Jiayu). Non-refundable. €7.92 tax due at hotel; show physical booking card. Book morning hotel→T1 shuttle at reception.",
      zh: "1间房，2位成人（Raviphol & 佳瑜），不可退改。到店需付 €7.92 城市税并出示预订所用实体信用卡。当晚记得在前台预约次日早班去 T1 航站楼的接驳车。"
    }
  },
  kimpton: {
    id: "kimpton",
    name: { en: "Kimpton Vividora Hotel", zh: "巴塞罗那金普顿维维多拉酒店 (Kimpton Vividora)" },
    brand: { en: "Amex Hotel Collection / IHG", zh: "洲际酒店集团 IHG · 哥特区" },
    nights: { en: "Dec 20–23 (3 nights)", zh: "12月20日–23日（3晚）" },
    address: "Carrer del Duc 15, 08002 Barcelona",
    phone: "+34 936 42 54 00",
    checkin: { en: "3:00 PM (12 PM if avail.)", zh: "15:00（视房态可 12:00）" },
    checkout: { en: "12:00 PM (4 PM if avail.)", zh: "12:00（视房态可延至 16:00）" },
    mapQuery: "Kimpton Vividora Hotel, Carrer del Duc 15, Barcelona",
    mapQueryZh: "Kimpton Vividora Hotel 巴塞罗那",
    websiteUrl: "https://kimptonvividorahotel.com/",
    notes: {
      en: "2 rooms: Room 1 Raviphol (2 guests), Room 2 Jiayu (1). Daily breakfast for two + $100 property credit. $133.08 fees due at hotel.",
      zh: "共2间房（三人同行）：含每日双早及 $100 酒店消费额度，到店需支付 $133.08 税费。位于巴塞罗那哥特区核心步行位置。"
    }
  },
  iloftmalaga: {
    id: "iloftmalaga",
    name: { en: "iloftmalaga Santa María", zh: "马拉加圣玛丽亚两卧公寓 (iloftmalaga)" },
    brand: { en: "Booking.com (2-BR Apt)", zh: "Booking.com（两卧室公寓）" },
    nights: { en: "Dec 23–27 (4 nights)", zh: "12月23日–27日（4晚）" },
    address: "8 Calle Santa María, 29015 Málaga",
    phone: "+34 684 01 66 27",
    checkin: { en: "4:00–10:00 PM (3–4 PM req.)", zh: "16:00–22:00（已申请 15:00）" },
    checkout: { en: "6:00 AM–12:00 PM", zh: "06:00–12:00" },
    mapQuery: "Calle Santa Maria 8, 29015 Malaga, Spain",
    mapQueryZh: "Calle Santa Maria 8 Malaga 马拉加",
    websiteUrl: "https://iloftmalaga.com/",
    notes: {
      en: "✅ €1,031 PAID on Dec 7 via Booking.com! €200 deposit may apply. Door code entry (licence A/MA/01849). Quiet hours 10 PM–8 AM. DO NOT drive into Calle Santa María (camera zone, ~€200 fine).",
      zh: "✅ 房费 €1,031 已于 12月7日通过 Booking.com 付清！可能需 €200 押金，密码锁自助入住。切勿开车驶入公寓所在老城限行区（摄像头抓拍罚款约 €200），车请停外围公共车库。"
    }
  },
  bubaqia: {
    id: "bubaqia",
    name: { en: "Bubaqia House", zh: "格拉纳达布巴奇亚精品公寓 (Bubaqia House)" },
    brand: { en: "Expedia (Family Suite 2-BR)", zh: "Expedia（两卧室家庭套房）" },
    nights: { en: "Dec 27–29 (2 nights)", zh: "12月27日–29日（2晚）" },
    address: "C. San Matías 13, 18009 Granada",
    phone: "+34 958 393 844",
    checkin: { en: "From 3:00 PM (host greets)", zh: "15:00 起（房东接待/密码入住）" },
    checkout: { en: "12:00 PM", zh: "12:00" },
    mapQuery: "Bubaqia House, Calle San Matias 13, Granada",
    mapQueryZh: "Bubaqia House Calle San Matias 13 格拉纳达",
    websiteUrl: "https://bubaqia.com/",
    notes: {
      en: "Paid $550.36. €200 deposit before check-in. Contact host 72h before (by Dec 24) for online registration, ID copies, & San Matías plate registration. Access code emailed 48h before.",
      zh: "房费 $550.36 已付，入住前需 €200 押金。需提前 72 小时（12月24日前）联系房东在线登记护照信息并报备车牌（San Matías 区域有电子摄像头限行），门禁密码提前 48 小时发送。"
    }
  },
  parador: {
    id: "parador",
    name: { en: "Parador de Alcalá de Henares", zh: "阿尔卡拉帕拉多尔古堡酒店 (Parador de Alcalá)" },
    brand: { en: "2 Standard Twin Rooms", zh: "西班牙国营古堡酒店 · 2间双床房" },
    nights: { en: "Tue Dec 29 (1 night)", zh: "12月29日 周二（1晚）" },
    address: "C/ Colegios 8, 28801 Alcalá de Henares",
    phone: "+34 918 88 03 30",
    checkin: { en: "From 2:00 PM", zh: "14:00 起" },
    checkout: { en: "12:00 PM (leaving ~6:15 AM)", zh: "12:00（次日约 06:15 退房出发）" },
    mapQuery: "Parador de Alcala de Henares, Calle Colegios 8",
    mapQueryZh: "Parador de Alcala de Henares 阿尔卡拉",
    websiteUrl: "https://paradores.es/en/parador-de-alcala-de-henares",
    notes: {
      en: "Room A: Raviphol (2 adults, $133.39). Room B: Haiyan (1 guest, $137.09). Non-refundable. Parking ~€18/night, breakfast ~€25/person (not included).",
      zh: "由17世纪修道院与学院改建的世界遗产名城国营酒店。A房：Raviphol/佳瑜；B房：海燕（单人双床房）。距马德里机场约30分钟车程，停车约 €18/晚。"
    }
  }
};

const CAR_RENTAL = {
  company: "Avis Preferred",
  driver: { en: "Raviphol (no additional drivers listed)", zh: "Raviphol（唯一驾驶人）" },
  car: { en: "Compact 4-door (VW Taigo or similar)", zh: "紧凑型四门车（大众 Taigo 或同级）" },
  price: { en: "Est. €449.83 (incl. €72 one-way fee)", zh: "预计 €449.83（含 €72 异地还车费）" },
  pickup: {
    en: "Wed Dec 23 ~12:15–12:30 (booked 9:00 AM) · Málaga Airport (AGP), 1 level below baggage claim · +34 902 109 384",
    zh: "12月23日 周三 约 12:15–12:30（预订时间 9:00）· 马拉加机场 AGP 行李提取厅下一层 · +34 902 109 384"
  },
  pickupQuery: "Avis Car Rental Malaga Airport",
  pickupQueryZh: "Avis Malaga Airport 马拉加机场租车",
  returnInfo: {
    en: "Wed Dec 30 by ~7:15 AM (booked 9:00 AM) · Madrid Airport T1, Parking P1 Rent A Car · +34 902 200 162",
    zh: "12月30日 周三 约 07:15 前（预订 9:00）· 马德里机场 T1 航站楼 P1 停车场租车区 · +34 902 200 162"
  },
  returnQuery: "Avis Madrid Barajas Airport T1 Parking P1",
  returnQueryZh: "Madrid Barajas Airport Terminal 1 Parking P1 Avis",
  websiteUrl: "https://www.avis.es/en",
  websiteUrlZh: "https://www.avis.cn/",
  rules: {
    en: "Full-to-full fuel · 2,450 free km · 29-min grace · Bring US license + IDP · Spain only · Motorway limit 120 km/h (speed cameras) · V-16 beacon instead of triangles.",
    zh: "满油取还 · 含 2,450 公里免费里程 · 仅限西班牙境内驾驶 · 需携带美国驾照+国际驾照(IDP) · 高速限速 120 km/h（测速拍照多）。"
  },
  warning: {
    en: "Camera-controlled zones in Málaga Old Town and Granada San Matías (7:30–22:00): NEVER drive in without host plate registration (~€200 fine).",
    zh: "马拉加老城及格拉纳达 San Matías（7:30–22:00）均为摄像头限行区，未提前向房东报备车牌切勿驶入（罚款约 €200）！"
  }
};

const FLIGHTS = [
  {
    id: "tp238",
    iata: "TP238",
    icao: "TAP238",
    date: { en: "Fri Dec 18 → Sat Dec 19", zh: "12月18日 周五 → 19日 周六" },
    flight: { en: "TAP TP 238", zh: "葡萄牙航空 TAP TP 238" },
    route: { en: "SFO 19:15 → LIS 14:20 (+1)", zh: "旧金山 SFO 19:15 → 里斯本 LIS 14:20 (+1)" },
    travelers: ["Raviphol", "Jiayu"],
    extraRef: { en: "Amex Travel booking", zh: "Amex Travel 预订" },
    details: { en: "Economy · Check in online before Dec 18 · First Schengen entry + EES biometrics at LIS", zh: "经济舱 · 12月18日前网上值机 · 在里斯本办理首次申根入境及生物信息采集" },
    checkinUrl: "https://www.flytap.com/en-us/check-in"
  },
  {
    id: "tp1038",
    iata: "TP1038",
    icao: "TAP1038",
    date: { en: "Sat Dec 19", zh: "12月19日 周六" },
    flight: { en: "TAP TP 1038", zh: "葡萄牙航空 TAP TP 1038" },
    route: { en: "LIS 17:25 → BCN 20:20", zh: "里斯本 LIS 17:25 → 巴塞罗那 BCN 20:20" },
    travelers: ["Raviphol", "Jiayu"],
    extraRef: { en: "3h 05m layover in Lisbon", zh: "里斯本转机 3小时05分" },
    details: { en: "Economy · Take INNSiDE shuttle from BCN T1 Parking G, Stop #5 (~every 20 min after 18:40)", zh: "经济舱 · 抵达后在 BCN T1 Parking G 5号站台乘 INNSiDE 酒店免费接驳车（18:40后约每20分钟一班）" },
    checkinUrl: "https://www.flytap.com/en-us/check-in"
  },
  {
    id: "mu2167",
    iata: "MU2167",
    icao: "CES2167",
    date: { en: "Sat Dec 19", zh: "12月19日 周六" },
    flight: { en: "China Eastern MU 2167", zh: "东方航空 MU 2167" },
    route: { en: "Xi'an (XIY) 18:00 → Shanghai (PVG)", zh: "西安咸阳 XIY 18:00 → 上海浦东 PVG" },
    travelers: ["Haiyan"],
    extraRef: { en: "BudgetAir booking · $13 seat purchase", zh: "BudgetAir 预订 · 已购选座" },
    details: { en: "Online check-in ~24h before (~Dec 18)", zh: "起飞前约24小时（12月18日）可办理网上值机" },
    checkinUrl: "https://us.ceair.com/en/check-in.html",
    checkinUrlZh: "https://www.ceair.com/"
  },
  {
    id: "mu249",
    iata: "MU249",
    icao: "CES249",
    date: { en: "Sun Dec 20", zh: "12月20日 周日" },
    flight: { en: "China Eastern MU 249", zh: "东方航空 MU 249" },
    route: { en: "PVG 01:20 → BCN T1 07:40", zh: "上海浦东 PVG 01:20 → 巴塞罗那 BCN T1 07:40" },
    travelers: ["Haiyan"],
    extraRef: { en: "Lands Barcelona Terminal 1", zh: "抵达巴塞罗那 T1 航站楼" },
    details: { en: "Raviphol & Jiayu meet Haiyan at BCN T1 arrivals (~08:15 via INNSiDE shuttle)", zh: "Raviphol 和佳瑜约 08:15 乘酒店班车到达 BCN T1 到达大厅接海燕，三人正式汇合！" },
    checkinUrl: "https://us.ceair.com/en/check-in.html",
    checkinUrlZh: "https://www.ceair.com/"
  },
  {
    id: "fr3080",
    iata: "FR3080",
    icao: "RYR3080",
    date: { en: "Wed Dec 23", zh: "12月23日 周三" },
    flight: { en: "Ryanair FR 3080", zh: "瑞安航空 Ryanair FR 3080" },
    route: { en: "BCN T2 09:55 → AGP (Málaga) 11:40", zh: "巴塞罗那 BCN T2 09:55 → 马拉加 AGP 11:40" },
    travelers: ["Raviphol", "Jiayu", "Haiyan"],
    extraRef: { en: "Seats 21F (Raviphol), 21E (Jiayu), 21D (Haiyan)", zh: "座位：21F (Raviphol)、21E (佳瑜)、21D (海燕)" },
    details: { en: "BCN Terminal 2 (T2B floor 0) — NOT T1! Bag drop closes 08:55. Each: 20 kg checked + Priority & 2 cabin bags. App check-in opens Dec 22 09:55 CET.", zh: "⚠️ 注意是 BCN T2 航站楼（T2B 0层），不是 T1！行李托运 08:55 截止。每人含 20kg 托运 + 优先登机与2件手提行李。12月22日 09:55 在 App 值机（海燕需做护照核验）。" },
    checkinUrl: "https://www.ryanair.com/us/en/check-in"
  },
  {
    id: "mu710",
    iata: "MU710",
    icao: "CES710",
    date: { en: "Wed Dec 30 → Thu Dec 31", zh: "12月30日 周三 → 31日 周四" },
    flight: { en: "China Eastern MU 710", zh: "东方航空 MU 710" },
    route: { en: "MAD T1 10:30 → PVG T1 06:20 (+1)", zh: "马德里 MAD T1 10:30 → 上海浦东 PVG T1 06:20 (+1)" },
    travelers: ["Raviphol"],
    extraRef: { en: "BudgetAir booking", zh: "BudgetAir 预订" },
    details: { en: "Business Class · 2 × 32 kg bags · Return Avis car at T1 Parking P1 by ~07:15 AM, check in by ~07:30 AM", zh: "公务舱 · 2 × 32kg 托运行李 · 约 07:15 在 T1 P1 还车，约 07:30 办理值机" },
    checkinUrl: "https://us.ceair.com/en/check-in.html",
    checkinUrlZh: "https://www.ceair.com/"
  },
  {
    id: "mu541",
    iata: "MU541",
    icao: "CES541",
    date: { en: "Thu Dec 31", zh: "12月31日 周四" },
    flight: { en: "China Eastern MU 541", zh: "东方航空 MU 541" },
    route: { en: "PVG T1 08:35 → BKK 12:20", zh: "上海浦东 PVG T1 08:35 → 曼谷 BKK 12:20" },
    travelers: ["Raviphol"],
    extraRef: { en: "2h 15m connection at PVG T1", zh: "浦东 T1 转机 2小时15分" },
    details: { en: "Business Class · 2 × 32 kg bags", zh: "公务舱 · 2 × 32kg 托运行李" },
    checkinUrl: "https://us.ceair.com/en/check-in.html",
    checkinUrlZh: "https://www.ceair.com/"
  },
  {
    id: "cx372",
    iata: "CX372",
    icao: "CPA372",
    date: { en: "Wed Dec 30 → Thu Dec 31", zh: "12月30日 周三 → 31日 周四" },
    flight: { en: "Cathay Pacific CX 372", zh: "国泰航空 CX 372" },
    route: { en: "MAD T4S 11:20 → HKG T1 06:50 (+1)", zh: "马德里 MAD T4S 11:20 → 香港 HKG T1 06:50 (+1)" },
    travelers: ["Haiyan"],
    extraRef: { en: "Cathay Pacific booking", zh: "国泰航空预订" },
    details: { en: "Business Light (I) · 2 × 32 kg + 10 kg carry-on · Check in at MAD T4 (counters close 10:20 AM), train to T4S gates", zh: "轻享公务舱(I) · 2 × 32kg 托运 + 10kg 随身行李 · 在马德里 T4 值机（10:20 截载），乘机场小火车前往 T4S 登机口" },
    checkinUrl: "https://www.cathaypacific.com/cx/en_US/manage-booking/check-in/check-in-now.html",
    checkinUrlZh: "https://www.cathaypacific.com/cx/sc_CN/manage-booking/check-in/check-in-now.html"
  },
  {
    id: "cx946",
    iata: "CX946",
    icao: "CPA946",
    date: { en: "Thu Dec 31", zh: "12月31日 周四" },
    flight: { en: "Cathay Pacific CX 946", zh: "国泰航空 CX 946" },
    route: { en: "HKG 11:05 → Xi'an (XIY T5) 14:40", zh: "香港 HKG 11:05 → 西安咸阳 XIY T5 14:40" },
    travelers: ["Haiyan"],
    extraRef: { en: "4h 15m connection in Hong Kong", zh: "香港机场转机 4小时15分" },
    details: { en: "Business Class · 2 × 32 kg bags", zh: "公务舱 · 2 × 32kg 托运行李" },
    checkinUrl: "https://www.cathaypacific.com/cx/en_US/manage-booking/check-in/check-in-now.html",
    checkinUrlZh: "https://www.cathaypacific.com/cx/sc_CN/manage-booking/check-in/check-in-now.html"
  },
  {
    id: "ei593",
    iata: "EI593",
    icao: "EIN593",
    date: { en: "Wed Dec 30", zh: "12月30日 周三" },
    flight: { en: "Aer Lingus EI 593", zh: "爱尔兰航空 EI 593" },
    route: { en: "MAD T4 10:40 → DUB 12:20", zh: "马德里 MAD T4 10:40 → 都柏林 DUB 12:20" },
    travelers: ["Jiayu"],
    extraRef: { en: "MAD T4 2nd floor, desks 763–765", zh: "马德里 T4 2层 763–765 柜台" },
    details: { en: "Economy · 23 kg checked bag (ask to tag through to SFO!) · Stay airside in DUB → Flight Connections → T2 → US Preclearance", zh: "经济舱 · 23kg 托运行李（值机时请确认直挂旧金山 SFO！）· 都柏林转机走 Flight Connections → T2 → 美国预清关" },
    checkinUrl: "https://www.aerlingus.com/html/check-in-home.html"
  },
  {
    id: "ei125",
    iata: "EI125",
    icao: "EIN125",
    date: { en: "Wed Dec 30", zh: "12月30日 周三" },
    flight: { en: "Aer Lingus EI 125", zh: "爱尔兰航空 EI 125" },
    route: { en: "DUB T2 15:50 → Chicago (ORD) 18:20", zh: "都柏林 DUB T2 15:50 → 芝加哥 ORD 18:20" },
    travelers: ["Jiayu"],
    extraRef: { en: "3h 30m layover · US Preclearance at DUB T2", zh: "转机 3小时30分 · 在都柏林 T2 完成美国入境预检" },
    details: { en: "Economy · 23 kg checked bag", zh: "经济舱 · 23kg 托运行李" },
    checkinUrl: "https://www.aerlingus.com/html/check-in-home.html"
  },
  {
    id: "ei7141",
    iata: "AA7141",
    icao: "AAL7141",
    date: { en: "Wed Dec 30 → Thu Dec 31", zh: "12月30日 周三 → 31日 周四" },
    flight: { en: "Aer Lingus EI 7141 (AA)", zh: "爱尔兰航空 EI 7141（美航执飞）" },
    route: { en: "ORD T3 21:01 → SFO 00:09 (+1)", zh: "芝加哥 ORD T3 21:01 → 旧金山 SFO 00:09 (+1)" },
    travelers: ["Jiayu"],
    extraRef: { en: "Operated by American Airlines · 2h 41m layover", zh: "美国航空执飞 · 芝加哥转机 2小时41分" },
    details: { en: "Lands SFO 12:09 AM Thu Dec 31 — ride home needed!", zh: "12月31日凌晨 00:09 抵达旧金山 SFO，需提前安排接机！" },
    checkinUrl: "https://www.aerlingus.com/html/check-in-home.html"
  }
];

const TICKETS = [
  {
    id: "t-sagrada",
    name: { en: "Sagrada Família (Audio Guide)", zh: "圣家族大教堂（含语音导览）" },
    when: { en: "Mon Dec 21 · 10:30 AM", zh: "12月21日 周一 · 10:30" },
    guests: { en: "3 Adults · $111.21 PAID", zh: "3位成人 · 已付款 $111.21" },
    address: "C/ de Mallorca, 401, 08013 Barcelona",
    mapQuery: "Basílica de la Sagrada Família, Carrer de Mallorca 401, Barcelona",
    mapQueryZh: "圣家族大教堂 Sagrada Familia 巴塞罗那",
    websiteUrl: "https://sagradafamilia.org/en/",
    websiteUrlZh: "https://sagradafamilia.org/zh/",
    baikeTitle: "圣家族大教堂",
    notes: {
      en: "Enter at 10:30 (max 15-min grace). Bring headphones & charged phone. Sagrada app audio guide: use code from ticket + email sfapp@getyourguide.com.",
      zh: "10:30 准时入场（最多宽限15分钟）。请携带耳机与充满电的手机。官方语音导览 App 绑定邮箱：sfapp@getyourguide.com。"
    }
  },
  {
    id: "t-batllo",
    name: { en: "Casa Batlló · Gold Entrance", zh: "巴特罗之家 · 金票 (Gold Ticket)" },
    when: { en: "Mon Dec 21 · 5:30 PM", zh: "12月21日 周一 · 17:30" },
    guests: { en: "3 Adults · $134.94 PAID", zh: "3位成人 · 已付款 $134.94" },
    address: "Passeig de Gràcia, 43, 08007 Barcelona",
    mapQuery: "Casa Batllo, Passeig de Gracia 43, Barcelona",
    mapQueryZh: "巴特罗之家 Casa Batllo 巴塞罗那",
    websiteUrl: "https://www.casabatllo.es/en/",
    websiteUrlZh: "https://www.casabatllo.es/zh/",
    baikeTitle: "巴特罗之家",
    notes: {
      en: "Gold Ticket includes Gaudí Cube 360°, Dragon's Rooftop, AR tablet, Concierge Room & private Batlló residence (~1h 15m visit).",
      zh: "金票包含高迪360°魔方空间、龙脊屋顶、AR平板导览、原门房厅及巴特罗家族私人居室（参观约 1小时15分，支持中文语音）。"
    }
  },
  {
    id: "t-parkguell",
    name: { en: "Park Güell · Timed Entry", zh: "古埃尔公园（定时入场票）" },
    when: { en: "Tue Dec 22 · 11:00 AM", zh: "12月22日 周二 · 11:00" },
    guests: { en: "3 Tickets · Official Site PAID", zh: "3张门票 · 官网已付款" },
    address: "Carrer d'Olot, 08024 Barcelona (Upper Entrance via taxi)",
    mapQuery: "Park Guell, Barcelona",
    mapQueryZh: "古埃尔公园 Park Guell 巴塞罗那",
    websiteUrl: "https://parkguell.barcelona/en",
    baikeTitle: "桂尔公园",
    ticketUrl: "https://www.parkguellonline.cat/pg_gestorReserves/authentication.jsp?nom_cache=PARC&property=PARC&lang=3",
    extraUrl: "https://parkguell.barcelona/app/#/inici",
    extraLabel: { en: "Park Güell Web App", zh: "公园官方导览" },
    notes: {
      en: "Valid 11:00–11:30 AM. Download PDF/QR before arriving. Taxi to upper entrance and walk downhill.",
      zh: "入场时段 11:00–11:30。建议打车至高处入口，一路下坡游览更省力。"
    }
  },
  {
    id: "t-alcazaba",
    name: { en: "Alcazaba Guided Tour (English)", zh: "马拉加阿尔卡萨巴城堡（含门票英文导览）" },
    when: { en: "Thu Dec 24 · 12:30 PM", zh: "12月24日 周四 · 12:30" },
    guests: { en: "3 Adults · €45.00 PAID", zh: "3位成人 · 已付款 €45.00" },
    address: "Glass Pyramid, Calle Alcazabilla (in front of Roman Theatre), Málaga",
    mapQuery: "Teatro Romano de Malaga, Calle Alcazabilla",
    mapQueryZh: "马拉加罗马剧场 Teatro Romano Malaga",
    websiteUrl: "https://alcazabaygibralfaro.malaga.eu/en/",
    baikeTitle: "马拉加阿尔卡萨瓦城堡",
    ticketLabel: { en: "Download PDF Ticket", zh: "下载 PDF 电子票" },
    phone: "+34699756864",
    notes: {
      en: "Arrive 10 min early! Meet at Glass Pyramid on Calle Alcazabilla, look for guide with RED UMBRELLA. Late arrivals cannot enter.",
      zh: "请提前10分钟到达集合点：罗马剧场对面的玻璃金字塔（Calle Alcazabilla），寻找撑【红雨伞】的导游。迟到无法入园。"
    }
  },
  {
    id: "t-alhambra",
    name: { en: "Alhambra & Generalife (Nasrid Palaces)", zh: "阿尔罕布拉宫与赫内拉利费宫（含纳斯里德宫）" },
    when: { en: "Mon Dec 28 · Nasrid 1:30 PM", zh: "12月28日 周一 · 纳斯里德宫 13:30" },
    guests: { en: "3 Adults · €87.70 PAID", zh: "3位成人 · 已付款 €87.70" },
    address: "C/ Real de la Alhambra s/n, 18009 Granada",
    mapQuery: "Alhambra, Calle Real de la Alhambra, Granada",
    mapQueryZh: "阿尔罕布拉宫 Alhambra 格拉纳达",
    websiteUrl: "https://www.alhambra-patronato.es/en",
    baikeTitle: "阿尔罕布拉宫",
    ticketUrlZh: "https://tickets.alhambra-patronato.es/en/",
    ticketLabel: { en: "Open PDF/Passbook in Gmail", zh: "阿尔罕布拉宫官网购票/查询" },
    extraUrl: "http://mapalhambra.com",
    extraLabel: { en: "Official Alhambra Map", zh: "宫殿官方互动地图" },
    phone: "+34858889002",
    notes: {
      en: "Nasrid Palaces strict entry at 13:30! Bring physical passports for ID check. 3–4 km walking with slopes; wear warm layers.",
      zh: "⚠️ 必须携带护照原件核验！纳斯里德宫 13:30 准时检票，请于 13:00 提前排队。园区步行 3–4 公里且有坡道，注意保暖。"
    }
  }
];

const DAYS = [
  {
    id: "2026-12-18",
    dayNum: 1,
    dow: { en: "Fri", zh: "周五" },
    shortDate: { en: "Dec 18", zh: "12月18日" },
    city: { en: "SFO → LIS", zh: "旧金山→里斯本" },
    region: { en: "Departure Day", zh: "启程日" },
    title: { en: "Depart San Francisco for Spain", zh: "旧金山启程飞往西班牙" },
    summary: {
      en: "Overnight TAP flight from SFO to Lisbon. Bring passports & Raviphol's International Driving Permit (IDP).",
      zh: "Raviphol 与佳瑜搭乘葡萄牙航空夜航从旧金山飞往里斯本。出发前请检查护照、国际驾照(IDP)和保暖衣物。"
    },
    heroPhoto: PHOTOS.sagrada,
    heroCaption: { en: "Spain awaits — Dec 18–30, 2026", zh: "西班牙之旅启程 · 2026年12月18日–30日" },
    hotel: null,
    stops: [
      {
        id: "d1-s1",
        time: { en: "19:15 PT", zh: "19:15 美西时间" },
        category: { en: "Flight", zh: "航班" },
        icon: "✈️",
        status: "booked",
        statusText: { en: "Confirmed", zh: "已出票" },
        title: { en: "TAP Air Portugal TP 238 · SFO → Lisbon (LIS)", zh: "葡萄牙航空 TP 238 · 旧金山 → 里斯本" },
        desc: {
          en: "Raviphol & Jiayu depart San Francisco at 7:15 PM PT, landing in Lisbon at 2:20 PM local time on Saturday.",
          zh: "Raviphol 与佳瑜美西时间 19:15 从旧金山起飞，当地时间周六 14:20 抵达里斯本。"
        },
        note: {
          en: "Check in online before leaving. Double-check passports, Raviphol's US driver's license + IDP, physical booking card (for INNSiDE), and cold-weather layers.",
          zh: "出发前完成网上值机；确认带齐护照、美国驾照+IDP国际驾照、预订所用实体信用卡（机场酒店需查验）以及保暖衣物。"
        },
        codeLabel: { en: "Airline PNR", zh: "航司预订号" },
        mapQuery: "San Francisco International Airport International Terminal",
        mapQueryZh: "旧金山国际机场 SFO",
        iata: "TP238",
        icao: "TAP238",
        ticketUrl: "https://www.flytap.com/en-us/check-in",
        ticketLabel: { en: "TAP Check-in", zh: "葡航值机" }
      }
    ]
  },
  {
    id: "2026-12-19",
    dayNum: 2,
    dow: { en: "Sat", zh: "周六" },
    shortDate: { en: "Dec 19", zh: "12月19日" },
    city: { en: "LIS → BCN", zh: "抵达巴塞罗那" },
    region: { en: "Barcelona Airport", zh: "巴塞罗那机场" },
    title: { en: "Lisbon Layover & Arrive Barcelona", zh: "里斯本转机抵达巴塞罗那 · 海燕从西安出发" },
    summary: {
      en: "First Schengen entry & EES biometrics in Lisbon, then hop to Barcelona El Prat and settle in at INNSiDE Aeropuerto.",
      zh: "Raviphol 与佳瑜在里斯本入境申根后飞抵巴塞罗那入住机场酒店；海燕晚间从西安经上海直飞巴塞罗那。"
    },
    heroPhoto: PHOTOS.bcnCathedral,
    heroCaption: { en: "Arriving in Barcelona", zh: "抵达巴塞罗那" },
    hotel: HOTELS.innside,
    stops: [
      {
        id: "d2-s1",
        time: "14:20 – 17:25",
        category: { en: "Transit", zh: "转机入境" },
        icon: "🛂",
        title: { en: "Land Lisbon (LIS) · 3h 05m Layover", zh: "抵达里斯本机场 · 转机 3小时05分" },
        desc: {
          en: "Complete first Schengen passport entry & EES biometrics at Lisbon Airport before connecting to Barcelona.",
          zh: "在里斯本机场完成首次申根边检与 EES 生物信息采集，随后转机前往巴塞罗那。"
        },
        mapQuery: "Lisbon Humberto Delgado Airport",
        mapQueryZh: "里斯本机场 Lisbon Airport",
        websiteUrl: "https://www.aeroportolisboa.pt/en/lis/home"
      },
      {
        id: "d2-s2",
        time: "17:25 – 20:20",
        category: { en: "Flight", zh: "航班" },
        icon: "✈️",
        status: "booked",
        statusText: { en: "Confirmed", zh: "已出票" },
        title: { en: "TAP TP 1038 · Lisbon (LIS) → Barcelona (BCN)", zh: "葡萄牙航空 TP 1038 · 里斯本 → 巴塞罗那" },
        desc: {
          en: "Raviphol & Jiayu arrive in Barcelona at 8:20 PM CET.",
          zh: "Raviphol 与佳瑜于西班牙时间 20:20 抵达巴塞罗那机场。"
        },
        codeLabel: { en: "Airline PNR", zh: "航司预订号" },
        iata: "TP1038",
        icao: "TAP1038",
        mapQuery: "Barcelona El Prat Airport Terminal 1",
        mapQueryZh: "巴塞罗那埃尔普拉特机场 T1"
      },
      {
        id: "d2-s3",
        time: { en: "18:00 CST", zh: "18:00 北京时间" },
        category: { en: "Flight", zh: "海燕航班" },
        icon: "✈️",
        status: "booked",
        statusText: { en: "Haiyan", zh: "海燕出发" },
        title: { en: "Haiyan departs Xi'an (MU2167 → PVG → MU249)", zh: "海燕从西安出发：东航 MU2167 → 上海浦东 → MU249" },
        desc: {
          en: "Haiyan leaves Xi'an 6:00 PM local time, connecting to MU249 (PVG 1:20 AM → BCN T1 7:40 AM Sun).",
          zh: "海燕北京时间 18:00 从西安咸阳起飞赴上海浦东，次日凌晨 01:20 搭乘 MU249 直飞巴塞罗那（周日早 07:40 抵达 T1）。"
        },
        codeLabel: { en: "BudgetAir", zh: "预订号" },
        iata: "MU249",
        icao: "CES249",
        websiteUrl: "https://us.ceair.com/en/check-in.html",
        websiteUrlZh: "https://www.ceair.com/"
      },
      {
        id: "d2-s4",
        time: "20:45",
        category: { en: "Hotel", zh: "酒店入住" },
        icon: "🏨",
        status: "booked",
        statusText: { en: "Confirmed", zh: "已预订" },
        title: { en: "Shuttle to INNSiDE Barcelona Aeropuerto", zh: "乘免费班车入住巴塞罗那机场 INNSiDE 酒店" },
        desc: {
          en: "Take the INNSiDE airport shuttle from BCN T1, Parking G, Stop #5 (runs ~every 20 min after 18:40). Light dinner at the hotel.",
          zh: "在 BCN T1 航站楼 Parking G 5号站台乘坐酒店接驳车（18:40 后每20分钟一班）。当晚在酒店简餐休息。"
        },
        note: {
          en: "Show physical booking card & pay €7.92 city tax. Ask reception tonight to book the ~08:00 morning shuttle back to T1!",
          zh: "办理入住需出示预订所用实体信用卡并支付 €7.92 税费；当晚在前台预约明早 08:00 返回 T1 接海燕的班车。"
        },
        codeLabel: { en: "Meliá LOC", zh: "酒店确认号" },
        mapQuery: HOTELS.innside.mapQuery,
        mapQueryZh: HOTELS.innside.mapQueryZh,
        websiteUrl: HOTELS.innside.websiteUrl,
        websiteUrlZh: HOTELS.innside.websiteUrlZh,
        phone: HOTELS.innside.phone
      }
    ]
  },
  {
    id: "2026-12-20",
    dayNum: 3,
    dow: { en: "Sun", zh: "周日" },
    shortDate: { en: "Dec 20", zh: "12月20日" },
    city: { en: "Barcelona", zh: "巴塞罗那" },
    region: { en: "Barcelona · Gothic Quarter", zh: "巴塞罗那 · 哥特区" },
    title: { en: "Meet Haiyan & Gothic Quarter Christmas", zh: "机场接海燕汇合 · 哥特区大教堂与圣诞集市" },
    summary: {
      en: "All three unite at BCN T1! Check into Kimpton Vividora, paella lunch, Barcelona Cathedral rooftop, and Fira de Santa Llúcia Christmas Market.",
      zh: "三人一早在巴塞罗那机场 T1 汇合！入住哥特区金普顿酒店，中午海鲜饭，下午游览巴塞罗那大教堂及圣卢西亚百年圣诞集市。"
    },
    heroPhoto: PHOTOS.bcnCathedral,
    heroCaption: { en: "Cathedral of Barcelona & Fira de Santa Llúcia", zh: "巴塞罗那大教堂与圣诞集市" },
    hotel: HOTELS.kimpton,
    routeUrl: mapsDir(
      "Kimpton Vividora Hotel, Barcelona",
      "Fira de Santa Llucia, Barcelona",
      ["Restaurante La Boqueria, Carrer de la Boqueria 17, Barcelona", "Barcelona Cathedral"],
      "walking"
    ),
    routeZh: appleMapsDir("Kimpton Vividora Hotel, Barcelona", "Cathedral of Barcelona, Pla de la Seu", "walking"),
    stops: [
      {
        id: "d3-s1",
        time: "07:45 – 09:00",
        category: { en: "Transit", zh: "机场汇合" },
        icon: "🛬",
        status: "booked",
        statusText: { en: "Meet Haiyan", zh: "接海燕" },
        title: { en: "Check out INNSiDE → Meet Haiyan at BCN T1", zh: "退房前往 BCN T1 到达厅接海燕（MU249）" },
        desc: {
          en: "Take luggage on the ~08:00 shuttle to BCN T1 Arrivals to greet Haiyan (China Eastern MU249 lands 07:40 AM).",
          zh: "带齐行李乘 08:00 班车至 T1 到达大厅迎接海燕（东航 MU249 预计 07:40 落地）。"
        },
        iata: "MU249",
        icao: "CES249",
        mapQuery: "Barcelona El Prat Airport Terminal 1 Arrivals",
        mapQueryZh: "巴塞罗那机场 T1 航站楼"
      },
      {
        id: "d3-s2",
        time: "09:15 – 12:30",
        category: { en: "Hotel", zh: "酒店入住" },
        icon: "🏨",
        status: "booked",
        statusText: { en: "2 Rooms", zh: "已订2间房" },
        title: { en: "Taxi to Kimpton Vividora & Petritxol Hot Chocolate", zh: "打车赴金普顿酒店寄存行李 · 品尝热巧克力" },
        desc: {
          en: "Taxi straight from BCN T1 (~25–30 min) to Kimpton Vividora. Drop bags or request early check-in, then grab coffee/hot chocolate on Carrer de Petritxol. (Save Boqueria Market for Tuesday—closed Sundays.)",
          zh: "从 T1 直接打车约 25–30 分钟至酒店，寄存行李或提前入住，在附近百年巧克力街 Carrer de Petritxol 喝热巧克力与咖啡（波盖利亚市场周日休市，安排在周二）。"
        },
        codeLabel: { en: "Hotel Conf", zh: "酒店确认号" },
        mapQuery: HOTELS.kimpton.mapQuery,
        mapQueryZh: HOTELS.kimpton.mapQueryZh,
        websiteUrl: HOTELS.kimpton.websiteUrl,
        phone: HOTELS.kimpton.phone
      },
      {
        id: "d3-s3",
        time: "12:45 – 14:30",
        category: { en: "Dining", zh: "午餐" },
        icon: "🥘",
        status: "booked",
        statusText: { en: "Booked · 3 ppl", zh: "已预订 · 3人" },
        title: { en: "Lunch at Restaurante La Boqueria (Paella)", zh: "午餐：Restaurante La Boqueria 西班牙海鲜饭" },
        desc: {
          en: "4-minute flat walk southwest from Kimpton. Confirmed reservation for 3 at 12:45 PM.",
          zh: "从酒店平路步行 4 分钟即达，已预订 12:45 三人位，品尝地道西班牙海鲜饭。"
        },
        codeLabel: { en: "Res #", zh: "预订号" },
        mapQuery: "Restaurante La Boqueria, Carrer de la Boqueria 17, Barcelona",
        mapQueryZh: "Restaurante La Boqueria 巴塞罗那",
        websiteUrl: "https://restaurantelaboqueria.com/",
        phone: "+34933043944",
      },
      {
        id: "d3-s4",
        time: "14:45 – 16:30",
        category: { en: "Attraction", zh: "景点" },
        icon: "⛪",
        title: { en: "Cathedral of Barcelona (Interior, Cloister & Rooftop)", zh: "巴塞罗那大教堂（主殿、回廊与屋顶观景）" },
        desc: {
          en: "6-minute walk northeast. Catch Sunday's short tourist window (14:00–17:00, last entry 16:30) for the Gothic cloister and rooftop views.",
          zh: "向东北步行 6 分钟即达。利用周日下午开放时段（14:00–17:00，最晚 16:30 入场）参观哥特式回廊与登顶俯瞰老城。"
        },
        photo: PHOTOS.bcnCathedral,
        photoCaption: { en: "Cathedral of Barcelona", zh: "巴塞罗那大教堂" },
        mapQuery: "Cathedral of Barcelona, Pla de la Seu",
        mapQueryZh: "巴塞罗那大教堂 Cathedral of Barcelona",
        websiteUrl: "https://catedralbcn.org/index.php?lang=en",
        baikeTitle: "巴塞罗那大教堂"
      },
      {
        id: "d3-s5",
        time: "16:45 – 18:15",
        category: { en: "Market", zh: "圣诞集市" },
        icon: "🎄",
        title: { en: "Fira de Santa Llúcia Christmas Market", zh: "圣卢西亚圣诞集市（Fira de Santa Llúcia）" },
        desc: {
          en: "Right outside the Cathedral on Pla de la Seu! Browse festive stalls as the holiday lights glow at dusk (~17:30), then walk ~7 min west across La Rambla to Alegoría Restaurante for 18:30 dinner.",
          zh: "就在大教堂门口广场！傍晚 17:30 华灯初上时逛逛巴塞罗那历史最悠久的圣诞集市，随后向西步行约 7 分钟穿过兰布拉大道前往 Alegoría Restaurante 享用 18:30 晚餐。"
        },
        mapQuery: "Fira de Santa Llucia, Pla de la Seu, Barcelona",
        mapQueryZh: "巴塞罗那大教堂广场 Fira de Santa Llucia",
        websiteUrl: "https://firadesantallucia.cat/"
      },
      {
        id: "d3-s6",
        time: "18:30 – 20:30",
        category: { en: "Dining", zh: "晚餐" },
        icon: "🍷",
        status: "booked",
        statusText: { en: "Booked · 3 ppl", zh: "已预订 · 3人" },
        title: { en: "Dinner at Alegoría Restaurante Barcelona", zh: "晚餐：Alegoría Restaurante Barcelona" },
        desc: {
          en: "Confirmed reservation for 3 at 6:30 PM at C/ d'en Xuclà, 3 (Ciutat Vella, ~5 min walk from Kimpton). Mediterranean cuisine, tapas, seafood & paella.",
          zh: "已预订 18:30 三人晚餐，位于老城区 C/ d'en Xuclà, 3（距金普顿酒店步行约 5 分钟），主打地中海料理、西班牙 Tapas 与海鲜。"
        },
        mapQuery: "Alegoría Restaurante Barcelona, Carrer d'en Xuclà 3, 08001 Barcelona",
        mapQueryZh: "Alegoria Restaurante Carrer d'en Xucla 3 巴塞罗那",
        phone: "+34930163022"
      }
    ]
  },
  {
    id: "2026-12-21",
    dayNum: 4,
    dow: { en: "Mon", zh: "周一" },
    shortDate: { en: "Dec 21", zh: "12月21日" },
    city: { en: "Barcelona", zh: "巴塞罗那" },
    region: { en: "Barcelona · Gaudí Masterpieces", zh: "巴塞罗那 · 高迪建筑日" },
    title: { en: "Sagrada Família, Casa Batlló & Basque Steak", zh: "圣家族大教堂、巴特罗之家夜景与巴斯克牛排" },
    summary: {
      en: "Morning winter light inside Sagrada Família, stroll past La Pedrera, dusk Christmas lights & Gold Tour at Casa Batlló, and dinner at SAGARDI.",
      zh: "上午欣赏冬日晨光洒入圣家堂的绝美彩窗，途经米拉之家外观，傍晚逛格拉西亚大道圣诞灯饰并持金票参观巴特罗之家，晚餐享用巴斯克炭烤牛排。"
    },
    heroPhoto: PHOTOS.sagrada,
    heroCaption: { en: "Basílica de la Sagrada Família", zh: "圣家族大教堂" },
    hotel: HOTELS.kimpton,
    routeUrl: mapsDir(
      "Sagrada Familia, Barcelona",
      "SAGARDI Muntaner, Carrer de Muntaner 72, Barcelona",
      ["Casa Mila, Barcelona", "Casa Batllo, Passeig de Gracia 43, Barcelona"],
      "walking"
    ),
    routeZh: appleMapsDir("Sagrada Familia, Barcelona", "Casa Batllo, Passeig de Gracia 43, Barcelona", "walking"),
    stops: [
      {
        id: "d4-s1",
        time: "09:45 – 12:15",
        category: { en: "Attraction", zh: "核心景点" },
        icon: "🎟️",
        status: "paid",
        statusText: { en: "Ticket Paid · 10:30", zh: "已购票 · 10:30入场" },
        title: { en: "Sagrada Família (Entry + Audio Guide)", zh: "圣家族大教堂（含官方语音导览）" },
        desc: {
          en: "Taxi north (~12 min) from Kimpton; arrive 10:00 for your 10:30 AM entry to catch morning winter light through the Nativity-side stained glass.",
          zh: "从酒店打车约 12 分钟，10:00 抵达准备 10:30 入场，欣赏冬日上午阳光穿透诞生立面彩绘玻璃的震撼光影。"
        },
        note: {
          en: "Strict 15-min entry grace period! Bring headphones & charged phone. Sagrada app audio guide: use code on digital ticket + email sfapp@getyourguide.com.",
          zh: "⚠️ 仅限 10:30 起 15 分钟内入场！请随身携带耳机与充满电的手机（支持中文语音导览，App 绑定邮箱 sfapp@getyourguide.com）。"
        },
        photo: PHOTOS.sagrada,
        photoCaption: { en: "Sagrada Família — 10:30 AM entry", zh: "圣家族大教堂 · 10:30 入场" },
        codeLabel: { en: "GYG Ref", zh: "电子票号" },
        mapQuery: "Basílica de la Sagrada Família, Carrer de Mallorca 401, Barcelona",
        mapQueryZh: "圣家族大教堂 Sagrada Familia 巴塞罗那",
        websiteUrl: "https://sagradafamilia.org/en/",
        websiteUrlZh: "https://sagradafamilia.org/zh/",
        baikeTitle: "圣家族大教堂",
        ticketLabel: { en: "Open Mobile Tickets", zh: "打开电子门票" },
      },
      {
        id: "d4-s2",
        time: "12:30 – 14:15",
        category: { en: "Dining", zh: "午餐与街景" },
        icon: "🍽️",
        status: "idea",
        statusText: { en: "Light Lunch", zh: "轻食午餐" },
        title: { en: "Light Tapas Lunch in Eixample + La Pedrera Exterior", zh: "扩展区 Tapas 午餐 · 途经米拉之家 (La Pedrera) 外观" },
        desc: {
          en: "Head south along Passeig de Gràcia—try Cervecería Catalana or El Nacional, passing Gaudí's Casa Milà (La Pedrera) exterior on foot.",
          zh: "沿格拉西亚大道南下享用口碑 Tapas（如 Cervecería Catalana 或 El Nacional 美食广场），顺路打卡高迪名作米拉之家外观。"
        },
        mapQuery: "Cerveceria Catalana, Barcelona",
        mapQueryZh: "米拉之家 Casa Mila 巴塞罗那",
        websiteUrl: "https://www.lapedrera.com/en",
        websiteUrlZh: "https://www.lapedrera.com/zh",
        baikeTitle: "米拉之家"
      },
      {
        id: "d4-s3",
        time: "14:30 – 17:15",
        category: { en: "Rest", zh: "午休" },
        icon: "🛋️",
        title: { en: "Walk Downhill to Kimpton for Afternoon Rest", zh: "沿大道悠闲散步回酒店午休" },
        desc: {
          en: "Stroll straight downhill along Passeig de Gràcia and Portal de l'Àngel back to Kimpton Vividora to recharge before the evening.",
          zh: "沿格拉西亚大道和天使门大街一路缓坡走回金普顿酒店，下午回房充分休息养精蓄锐。"
        },
        mapQuery: HOTELS.kimpton.mapQuery,
        mapQueryZh: HOTELS.kimpton.mapQueryZh
      },
      {
        id: "d4-s4",
        time: "17:15 – 19:00",
        category: { en: "Attraction", zh: "核心景点" },
        icon: "🎟️",
        status: "paid",
        statusText: { en: "Gold Ticket · 17:30", zh: "金票已付 · 17:30" },
        title: { en: "Passeig de Gràcia Lights & Casa Batlló Gold Visit", zh: "格拉西亚大道圣诞灯饰 · 巴特罗之家金票参观" },
        desc: {
          en: "Walk 12 min north after sunset to see the holiday lights and illuminated Casa Batlló! Gold Ticket includes Gaudí Cube 360°, Dragon's Rooftop, AR tablet, Concierge Room & private residence (~1h 15m).",
          zh: "日落后向北步行 12 分钟欣赏璀璨圣诞灯饰与亮灯的巴特罗之家！金票含高迪360°魔方、龙脊天台、AR导览平板及私宅展区（约 1小时15分）。"
        },
        photo: PHOTOS.casaBatllo,
        photoCaption: { en: "Casa Batlló — Gold Ticket 5:30 PM", zh: "巴特罗之家 · 17:30 金票入场" },
        codeLabel: { en: "GYG Ref", zh: "电子票号" },
        mapQuery: "Casa Batllo, Passeig de Gracia 43, Barcelona",
        mapQueryZh: "巴特罗之家 Casa Batllo 巴塞罗那",
        websiteUrl: "https://www.casabatllo.es/en/",
        websiteUrlZh: "https://www.casabatllo.es/zh/",
        baikeTitle: "巴特罗之家",
        ticketLabel: { en: "Open Mobile Tickets", zh: "打开电子门票" },
      },
      {
        id: "d4-s5",
        time: "19:15",
        category: { en: "Dining", zh: "晚餐" },
        icon: "🥩",
        status: "booked",
        statusText: { en: "Booked · 3 ppl", zh: "已预订 · 3人" },
        title: { en: "Dinner at SAGARDI Muntaner (Basque Steak)", zh: "晚餐：SAGARDI Muntaner 巴斯克炭烤牛排" },
        desc: {
          en: "À la carte Basque restaurant (not the pintxos bar). Carrer de Muntaner, 72, L'Eixample. Table held 15 minutes past reservation time.",
          zh: "预订为正餐区（非门口站立小食吧），地址 Carrer de Muntaner 72。餐位最多保留 15 分钟。"
        },
        mapQuery: "SAGARDI Muntaner, Carrer de Muntaner 72, Barcelona",
        mapQueryZh: "SAGARDI Muntaner 巴塞罗那",
        websiteUrl: "https://gruposagardi.com/en/restaurante/sagardi-muntaner/",
        phone: "+34937060706",
      }
    ]
  },
  {
    id: "2026-12-22",
    dayNum: 5,
    dow: { en: "Tue", zh: "周二" },
    shortDate: { en: "Dec 22", zh: "12月22日" },
    city: { en: "Barcelona", zh: "巴塞罗那" },
    region: { en: "Barcelona · Park Güell & El Born", zh: "巴塞罗那 · 古埃尔公园与波恩区" },
    title: { en: "El Gordo, Boqueria, Park Güell & El Born", zh: "波盖利亚市场、古埃尔公园、七门海鲜饭与烤乳猪" },
    summary: {
      en: "Morning Christmas Lottery vibes & Boqueria Market, Park Güell timed entry, classic seafood rice at 7 Portes, El Born stroll, and suckling pig dinner.",
      zh: "上午感受西班牙圣诞大乐透氛围并逛波盖利亚市场，11:00 游览古埃尔公园，中午在百年名店 7 Portes 吃海鲜饭，下午漫步波恩区，晚餐品尝传统烤乳猪。"
    },
    heroPhoto: PHOTOS.parkGuell,
    heroCaption: { en: "Park Güell overlooking Barcelona", zh: "古埃尔公园俯瞰巴塞罗那" },
    hotel: HOTELS.kimpton,
    alert: {
      en: "✈️ Reminder: Ryanair FR 3080 online check-in opens TODAY at 09:55 AM CET in the Ryanair app (all 3 travelers; Haiyan does document verification).",
      zh: "✈️ 重要提醒：瑞安航空 FR 3080 将于今天上午 09:55 开放线上值机，请三人都在 App 完成值机（海燕需完成护照核验）。"
    },
    routeUrl: mapsDir(
      "7 Portes, Passeig d'Isabel II 14, Barcelona",
      "Asador de Aranda, Calle Pau Claris 70, Barcelona",
      ["Basilica de Santa Maria del Mar, Barcelona", "Kimpton Vividora Hotel, Barcelona"],
      "walking"
    ),
    routeZh: appleMapsDir("7 Portes, Barcelona", "Asador de Aranda, Calle Pau Claris 70, Barcelona", "walking"),
    stops: [
      {
        id: "d5-s1",
        time: "09:15 – 10:30",
        category: { en: "Market", zh: "美食市场" },
        icon: "🍓",
        title: { en: "El Gordo Lottery Coffee & Mercat de la Boqueria", zh: "看西班牙圣诞彩票直播 · 逛波盖利亚菜市场" },
        desc: {
          en: "Grab coffee & pastries at a local bar with Spain's famous 'El Gordo' Christmas Lottery draw on TV (starts 09:00), then walk 4 min to Mercat de la Boqueria at peak morning energy.",
          zh: "在当地咖啡馆边吃早餐边看西班牙著名的“大胖子”圣诞彩票直播（9点开奖），随后步行 4 分钟逛热闹非凡的波盖利亚市场。"
        },
        photo: PHOTOS.boqueria,
        photoCaption: { en: "Mercat de la Boqueria", zh: "波盖利亚市场" },
        mapQuery: "Mercat de la Boqueria, La Rambla 91, Barcelona",
        mapQueryZh: "波盖利亚市场 Mercat de la Boqueria 巴塞罗那",
        websiteUrl: "https://www.boqueria.barcelona/home",
        baikeTitle: "波盖利亚市场"
      },
      {
        id: "d5-s2",
        time: "10:45 – 12:45",
        category: { en: "Attraction", zh: "核心景点" },
        icon: "🎟️",
        status: "paid",
        statusText: { en: "Ticket Paid · 11:00", zh: "已购票 · 11:00" },
        title: { en: "Park Güell (Timed Entry 11:00 AM)", zh: "古埃尔公园（11:00 定时入场）" },
        desc: {
          en: "Take a taxi to the upper entrance for 11:00 AM entry, walk downhill through the monumental zone, then catch a 15-min taxi south to the harbor.",
          zh: "打车至高处入口 11:00 入园，沿马赛克广场与大蜥蜴雕塑一路下坡游览，结束后打车 15 分钟直奔海港午餐。"
        },
        note: {
          en: "Tickets valid 11:00–11:30 AM. Download your QR ticket before arriving.",
          zh: "门票有效入场时段为 11:00–11:30，请提前保存二维码。"
        },
        photo: PHOTOS.parkGuell,
        photoCaption: { en: "Park Güell — 11:00 AM entry", zh: "古埃尔公园 · 11:00 入场" },
        codeLabel: { en: "Locator", zh: "确认号" },
        mapQuery: "Park Guell, Barcelona",
        mapQueryZh: "古埃尔公园 Park Guell 巴塞罗那",
        websiteUrl: "https://parkguell.barcelona/en",
        baikeTitle: "桂尔公园",
        ticketUrl: "https://www.parkguellonline.cat/pg_gestorReserves/authentication.jsp?nom_cache=PARC&property=PARC&lang=3",
        ticketLabel: { en: "Manage / Tickets", zh: "官网查票" },
      },
      {
        id: "d5-s3",
        time: "13:00 – 14:45",
        category: { en: "Dining", zh: "午餐" },
        icon: "🦐",
        status: "booked",
        statusText: { en: "Confirmed · 3 ppl", zh: "已确认 · 3人" },
        title: { en: "Seafood Rice Lunch at 7 Portes", zh: "午餐：百年名店七门餐厅 (7 Portes) 海鲜饭" },
        desc: {
          en: "Iconic 1836 Barcelona dining room (Comedor tradicional) where Port Vell meets El Born. Passeig d'Isabel II, 14.",
          zh: "始于 1836 年的巴塞罗那传奇老字号（传统餐厅区），紧邻老港与波恩区，必点经典海鲜饭。"
        },
        codeLabel: { en: "CoverManager", zh: "预订号" },
        mapQuery: "7 Portes, Passeig d'Isabel II 14, Barcelona",
        mapQueryZh: "7 Portes 巴塞罗那",
        websiteUrl: "https://7portes.com/en/",
        phone: "+34933193033",
      },
      {
        id: "d5-s4",
        time: "14:45 – 17:00",
        category: { en: "Sightseeing", zh: "老城漫步" },
        icon: "🏛️",
        title: { en: "El Born Walk: Santa Maria del Mar & Passeig del Born", zh: "波恩区漫步：海洋圣母圣殿与波恩大道" },
        desc: {
          en: "Step right behind 7 Portes into El Born to see Basílica de Santa Maria del Mar, Passeig del Born, El Born CCM, or the Picasso Museum while strolling west.",
          zh: "从七门餐厅后方步入文艺的波恩区，参观海洋圣母圣殿（《海上教堂》原型）、波恩大道、或顺路外观毕加索博物馆。"
        },
        mapQuery: "Basilica de Santa Maria del Mar, Barcelona",
        mapQueryZh: "海洋圣母圣殿 Santa Maria del Mar 巴塞罗那",
        websiteUrl: "https://www.santamariadelmarbarcelona.org/en/",
        baikeTitle: "海洋圣母圣殿"
      },
      {
        id: "d5-s5",
        time: "17:00 – 18:50",
        category: { en: "Rest", zh: "休息打包" },
        icon: "🧳",
        title: { en: "Rest & Pack at Kimpton Vividora", zh: "回金普顿酒店休息并提前整理行李" },
        desc: {
          en: "Walk 10 min west to Kimpton to rest and pack tonight so tomorrow's 7:15 AM airport departure is smooth.",
          zh: "步行 10 分钟回酒店休息，提前收拾好行李，明天一早 07:15 需退房赶往机场。"
        },
        mapQuery: HOTELS.kimpton.mapQuery,
        mapQueryZh: HOTELS.kimpton.mapQueryZh
      },
      {
        id: "d5-s6",
        time: "19:15",
        category: { en: "Dining", zh: "晚餐" },
        icon: "🍖",
        status: "booked",
        statusText: { en: "Booked · 3 ppl", zh: "已预订 · 3人" },
        title: { en: "Dinner at Asador de Aranda (Suckling Pig)", zh: "晚餐：Asador de Aranda 传统木火烤乳猪/烤羊" },
        desc: {
          en: "12-min walk to Calle Pau Claris, 70 for Castilian roast suckling lamb/pig.",
          zh: "步行约 12 分钟至 Calle Pau Claris 70，品尝卡斯蒂利亚传统窑烤风味。"
        },
        mapQuery: "Asador de Aranda, Calle Pau Claris 70, Barcelona",
        mapQueryZh: "Asador de Aranda Pau Claris 巴塞罗那",
        websiteUrl: "https://asadordearanda.net/en/",
        phone: "+34933425577",
      }
    ]
  },
  {
    id: "2026-12-23",
    dayNum: 6,
    dow: { en: "Wed", zh: "周三" },
    shortDate: { en: "Dec 23", zh: "12月23日" },
    city: { en: "BCN → Málaga", zh: "巴塞→马拉加" },
    region: { en: "Andalusia · Málaga", zh: "安达卢西亚 · 马拉加" },
    title: { en: "Fly to Málaga, Pick Up Car & Beachfront Lunch", zh: "飞赴马拉加、机场取车、海滨午餐与入住" },
    summary: {
      en: "Morning Ryanair flight from BCN T2 to Málaga, pick up Avis rental car, seaside lunch at Chiringuito Litoral Pacífico, and check into iloftmalaga.",
      zh: "上午乘瑞安航空从 BCN T2 飞往阳光海岸马拉加，机场提车后在海边餐厅吃午餐，将车停入老城外车库并入住圣玛丽亚公寓。"
    },
    heroPhoto: PHOTOS.alcazaba,
    heroCaption: { en: "Welcome to Málaga & Costa del Sol", zh: "欢迎来到马拉加阳光海岸" },
    hotel: HOTELS.iloftmalaga,
    alert: {
      en: "⚠️ TWO CRITICAL REMINDERS: (1) Fly from BCN Terminal 2 (NOT T1), bag drop closes 08:55 AM! (2) Do NOT drive to Calle Santa María in Málaga (camera zone, ~€200 fine)—park at Parking Alcazaba or Plaza de la Marina.",
      zh: "⚠️ 两项关键提醒：(1) 航班在巴塞罗那 T2 航站楼（不是 T1），08:55 停止托运！(2) 切勿开车进马拉加公寓老城步行街（摄像头罚款约 €200），请停 Parking Alcazaba 车库。"
    },
    stops: [
      {
        id: "d6-s1",
        time: "07:15",
        category: { en: "Transit", zh: "出发机场" },
        icon: "🚕",
        title: { en: "Check out Kimpton → Taxi to BCN Terminal 2", zh: "退房打车前往巴塞罗那机场 T2 航站楼" },
        desc: {
          en: "~20–30 min taxi (~€35–40). Aim to arrive at Terminal 2 (check-in T2B, floor 0) by ~07:55 AM. Bag drop closes 08:55 AM.",
          zh: "车程约 20–30 分钟（约 €35–40），争取 07:55 前抵达 T2B 0层办理托运（08:55 截载）。"
        },
        mapQuery: "Barcelona El Prat Airport Terminal 2B",
        mapQueryZh: "巴塞罗那机场 T2 航站楼"
      },
      {
        id: "d6-s2",
        time: "09:55 – 11:40",
        category: { en: "Flight", zh: "航班" },
        icon: "✈️",
        status: "booked",
        statusText: { en: "Seats 21D–F", zh: "座位 21D–F" },
        title: { en: "Ryanair FR 3080 · BCN T2 → Málaga (AGP)", zh: "瑞安航空 FR 3080 · 巴塞罗那 T2 → 马拉加" },
        desc: {
          en: "All 3 together: Raviphol 21F, Jiayu 21E, Haiyan 21D. 20 kg checked bag + Priority & 2 cabin bags each. Bags arrive AGP T3, floor 0.",
          zh: "三人连座：Raviphol 21F、佳瑜 21E、海燕 21D。含每人 20kg 托运与2件随身行李，落地在马拉加 T3 0层取行李。"
        },
        codeLabel: { en: "Ryanair PNR", zh: "瑞安确认号" },
        iata: "FR3080",
        icao: "RYR3080",
        ticketUrl: "https://www.ryanair.com/us/en/check-in",
        ticketLabel: { en: "Ryanair App / Check-in", zh: "瑞安航空值机" }
      },
      {
        id: "d6-s3",
        time: "12:15 – 12:45",
        category: { en: "Car", zh: "机场取车" },
        icon: "🚗",
        status: "booked",
        statusText: { en: "Avis Preferred", zh: "Avis 租车" },
        title: { en: "Pick Up Avis Rental Car at Málaga Airport", zh: "马拉加机场 Avis 柜台提车" },
        desc: {
          en: "Follow 'Car Rental / Alquiler de Coches' signs one level below baggage claim. Compact 4-door (VW Taigo or similar). Bring US license + IDP.",
          zh: "沿“Car Rental / Alquiler de Coches”指示牌下行一层取车，携带美国驾照与 IDP 国际驾照。"
        },
        codeLabel: { en: "Avis Conf", zh: "租车订单号" },
        mapQuery: CAR_RENTAL.pickupQuery,
        mapQueryZh: CAR_RENTAL.pickupQueryZh,
        websiteUrl: CAR_RENTAL.websiteUrl,
        websiteUrlZh: CAR_RENTAL.websiteUrlZh,
        phone: "+34902109384"
      },
      {
        id: "d6-s4",
        time: "14:00",
        category: { en: "Dining", zh: "午餐" },
        icon: "🐟",
        status: "booked",
        statusText: { en: "Booked", zh: "已预订" },
        title: { en: "Lunch at Chiringuito Litoral Pacífico", zh: "午餐：Chiringuito Litoral Pacífico 海滨餐厅" },
        desc: {
          en: "Seaside lunch right by the beach on the way from the airport into Málaga.",
          zh: "从机场驶向市区途中的海滩海鲜烤鱼餐厅，吹着地中海微风享用午餐。"
        },
        mapsUrl: "https://maps.app.goo.gl/tgiP5MkTHnduESyy9",
        mapQuery: "Chiringuito Litoral Pacifico, Malaga",
        mapQueryZh: "Chiringuito Litoral Pacifico 马拉加"
      },
      {
        id: "d6-s5",
        time: "15:45 – 16:30",
        category: { en: "Hotel", zh: "停车与入住" },
        icon: "🅿️",
        status: "paid",
        statusText: { en: "€1,031 Paid", zh: "房费已付" },
        title: { en: "Park at Parking Alcazaba & Check in iloftmalaga", zh: "停入 Alcazaba 车库并入住圣玛丽亚公寓" },
        desc: {
          en: "Drive ~15–20 min to Parking Alcazaba (Plaza de Jesús el Rico 3; 2.10m height limit) or Plaza de la Marina, then walk to 8 Calle Santa María for 16:00 check-in.",
          zh: "开车约 15–20 分钟停至 Parking Alcazaba 车库（限高 2.1米）或 Plaza de la Marina，步行前往公寓办理 16:00 入住。"
        },
        note: {
          en: "Do NOT drive to the apartment! Calle Santa María is a camera-controlled pedestrian zone (~€200 fine). Booking.com €1,031 is already PAID (Dec 7).",
          zh: "切勿驾车开到公寓门口（摄像头罚款约 €200）。€1,031 房费已通过 Booking.com 付清。"
        },
        codeLabel: { en: "Booking.com", zh: "预订号" },
        mapQuery: "Parking Alcazaba, Plaza de Jesus el Rico 3, Malaga",
        mapQueryZh: "Parking Alcazaba 马拉加",
        websiteUrl: HOTELS.iloftmalaga.websiteUrl,
        phone: HOTELS.iloftmalaga.phone
      },
      {
        id: "d6-s6",
        time: "20:00",
        category: { en: "Dining", zh: "晚餐" },
        icon: "🍤",
        status: "idea",
        statusText: { en: "Explore", zh: "老城觅食" },
        title: { en: "Evening Tapas Bar Hopping in Málaga Old Town", zh: "马拉加老城拉里奥斯大街赏灯 & Tapas 串店" },
        desc: {
          en: "Wander the festive pedestrian streets around Calle Larios & Plaza de la Constitución for Andalusian tapas.",
          zh: "漫步欧洲闻名的拉里奥斯大街圣诞灯光长廊，体验安达卢西亚地道小酒馆。"
        },
        mapQuery: "Calle Marques de Larios, Malaga",
        mapQueryZh: "拉里奥斯大街 Calle Marques de Larios 马拉加",
        websiteUrl: "https://visita.malaga.eu/en/"
      }
    ]
  },
  {
    id: "2026-12-24",
    dayNum: 7,
    dow: { en: "Thu", zh: "周四" },
    shortDate: { en: "Dec 24", zh: "12月24日" },
    city: { en: "Málaga", zh: "马拉加" },
    region: { en: "Málaga · Christmas Eve", zh: "马拉加 · 平安夜" },
    title: { en: "Atarazanas Market, Gibralfaro, Alcazaba & El Pimpi", zh: "阿塔拉萨纳斯市场、双城堡登高与 El Pimpi 午餐" },
    summary: {
      en: "Early morning market visit, taxi up to Gibralfaro Castle, scenic hike down to the 12:30 Alcazaba guided tour, and Christmas Eve lunch at iconic Bodega El Pimpi.",
      zh: "早起逛彩绘玻璃中央菜市场，打车登希布拉尔法罗山顶城堡俯瞰全城，一路下山衔接 12:30 阿尔卡萨巴城堡导览，下午在百年酒馆 El Pimpi 共度平安夜午餐。"
    },
    heroPhoto: PHOTOS.alcazaba,
    heroCaption: { en: "Alcazaba & Gibralfaro overlooking Málaga", zh: "马拉加阿尔卡萨巴城堡全景" },
    hotel: HOTELS.iloftmalaga,
    alert: {
      en: "📞 Reminder by 3:00 PM today: Contact Bubaqia House (Granada) for online registration, ID copies, and San Matías car plate registration!",
      zh: "📞 今日 15:00 前提醒：联系格拉纳达 Bubaqia House 房东提交入住人护照信息并报备租车车牌！"
    },
    routeUrl: mapsDir(
      "Mercado Central de Atarazanas, Malaga",
      "Bodega Bar El Pimpi, Calle Granada 62, Malaga",
      ["Castillo de Gibralfaro, Malaga", "Teatro Romano de Malaga"],
      "walking"
    ),
    routeZh: appleMapsDir("Mercado Central de Atarazanas, Malaga", "Bodega Bar El Pimpi, Malaga", "walking"),
    stops: [
      {
        id: "d7-s1",
        time: "08:00",
        category: { en: "Market", zh: "早市" },
        icon: "🍊",
        title: { en: "Mercado Central de Atarazanas", zh: "阿塔拉萨纳斯中央市场" },
        desc: {
          en: "Go early—Málaga's famous stained-glass food market closes early on Christmas Eve! Great for fresh fruit, jamón, and morning coffee.",
          zh: "平安夜市场会提前收摊，建议早起前往，欣赏精美彩绘玻璃窗，品尝新鲜水果、火腿与早餐咖啡。"
        },
        mapQuery: "Mercado Central de Atarazanas, Malaga",
        mapQueryZh: "阿塔拉萨纳斯市场 Mercado Atarazanas 马拉加",
        websiteUrl: "https://mercadomalaga.es/"
      },
      {
        id: "d7-s2",
        time: "10:00",
        category: { en: "Attraction", zh: "山顶城堡" },
        icon: "🏰",
        title: { en: "Taxi up to Gibralfaro Castle (Castillo de Gibralfaro)", zh: "打车登顶希布拉尔法罗城堡" },
        desc: {
          en: "Save your legs by taking a taxi up to the hilltop fortress for sweeping views over the bullring, harbor, and Alcazaba.",
          zh: "打车直达山顶省去爬坡体力，登城墙俯瞰马拉加斗牛场、海港与地中海全景。"
        },
        mapQuery: "Castillo de Gibralfaro, Malaga",
        mapQueryZh: "希布拉尔法罗城堡 Castillo de Gibralfaro 马拉加",
        websiteUrl: "https://alcazabaygibralfaro.malaga.eu/en/",
        baikeTitle: "希布拉尔法罗城堡"
      },
      {
        id: "d7-s3",
        time: "11:45 – 12:20",
        category: { en: "Sightseeing", zh: "观景步行" },
        icon: "🥾",
        title: { en: "Hike Downhill to Alcazaba Meeting Point", zh: "沿观景步道下山前往罗马剧场集合点" },
        desc: {
          en: "Scenic downhill walk from Gibralfaro to the Roman Theatre on Calle Alcazabilla. Arrive at least 10 minutes before 12:30!",
          zh: "从山顶沿绿树成荫的步道下山至罗马剧场门口，请至少提前 10 分钟到达集合。"
        },
        mapQuery: "Teatro Romano de Malaga, Calle Alcazabilla",
        mapQueryZh: "马拉加罗马剧场 Teatro Romano Malaga"
      },
      {
        id: "d7-s4",
        time: "12:30",
        category: { en: "Attraction", zh: "导览景点" },
        icon: "🎟️",
        status: "paid",
        statusText: { en: "Paid · Guided Tour", zh: "已付款 · 含导览" },
        title: { en: "Alcazaba Guided Tour in English (with Ticket)", zh: "马拉加阿尔卡萨巴城堡英文导览（含门票）" },
        desc: {
          en: "Meet at the GLASS PYRAMID in front of the Roman Theatre on Calle Alcazabilla. Look for the guide with a RED UMBRELLA.",
          zh: "集合点：罗马剧场前方玻璃金字塔（Calle Alcazabilla），寻找撑【红色雨伞】的导游。"
        },
        note: {
          en: "Arrive 10 min early (12:20)! Your guide holds the entrance tickets—late arrivals cannot enter. Call +34 699 756 864 if delayed.",
          zh: "⚠️ 请于 12:20 前抵达！门票由导游统一持有，迟到将无法入内。如有延误请致电 +34 699 756 864。"
        },
        photo: PHOTOS.alcazaba,
        photoCaption: { en: "Alcazaba of Málaga — 12:30 PM tour", zh: "阿尔卡萨巴城堡 · 12:30 导览" },
        codeLabel: { en: "Booking ID", zh: "预订号" },
        mapQuery: "Teatro Romano de Malaga, Calle Alcazabilla",
        mapQueryZh: "阿尔卡萨巴城堡 Alcazaba 马拉加",
        websiteUrl: "https://alcazabaygibralfaro.malaga.eu/en/",
        baikeTitle: "马拉加阿尔卡萨瓦城堡",
        ticketLabel: { en: "Download PDF Ticket", zh: "下载 PDF 电子票" },
        phone: "+34699756864",
      },
      {
        id: "d7-s5",
        time: "14:00",
        category: { en: "Dining", zh: "平安夜午餐" },
        icon: "🍷",
        status: "booked",
        statusText: { en: "Confirmed · 3 ppl", zh: "已确认 · 3人" },
        title: { en: "Christmas Eve Lunch at Bodega Bar El Pimpi", zh: "平安夜午餐：马拉加传奇酒馆 Bodega El Pimpi" },
        desc: {
          en: "Right next to the Alcazaba! Indoor table confirmed for 3 (1h 30m seating; 15-min grace period). €12/person fee if cancelled <4h before.",
          zh: "就在城堡脚下！室内三人桌已确认（用餐 1.5 小时，迟到最多保留 15 分钟）。"
        },
        mapsUrl: "https://maps.app.goo.gl/3363qseRkrY1BaPKA",
        mapQuery: "Bodega Bar El Pimpi, Calle Granada 62, Malaga",
        mapQueryZh: "Bodega Bar El Pimpi 马拉加",
        websiteUrl: "https://www.elpimpi.com/en/",
        phone: "+34952225403",
      },
      {
        id: "d7-s6",
        time: { en: "Evening", zh: "晚间" },
        category: { en: "Rest", zh: "平安夜休闲" },
        icon: "🎄",
        status: "idea",
        statusText: { en: "Open Evening", zh: "自由安排" },
        title: { en: "Relaxed Christmas Eve in Málaga", zh: "悠闲度过马拉加平安夜" },
        desc: {
          en: "No formal dinner plan—enjoy Calle Larios Christmas lights, pick up snacks earlier in the day (many shops/restaurants close early for Nochebuena), or relax at the apartment.",
          zh: "平安夜许多商铺餐厅会早早关门，建议白天提前买好零食饮品，晚间散步看灯或在温馨公寓休息。"
        },
        mapQuery: HOTELS.iloftmalaga.mapQuery,
        mapQueryZh: HOTELS.iloftmalaga.mapQueryZh
      }
    ]
  },
  {
    id: "2026-12-25",
    dayNum: 8,
    dow: { en: "Fri", zh: "周五" },
    shortDate: { en: "Dec 25", zh: "12月25日" },
    city: { en: "Nerja & Frigiliana", zh: "内尔哈与白色小镇" },
    region: { en: "Christmas Day · Costa del Sol East", zh: "圣诞节 · 阳光海岸东线自驾" },
    title: { en: "Maro Cliffs, Frigiliana White Village & Nerja", zh: "马罗海崖古水道、夫里希利亚纳白村与欧洲阳台" },
    summary: {
      en: "East-to-west scenic coastal loop: Aqueduct Águila & Torre de Maro sea cliffs, whitewashed Frigiliana, beachfront paella on Playa Burriana, Balcón de Europa sunset, and dinner at Puerto Cristal.",
      zh: "由东向西不走回头路：探访老鹰古水道桥与马罗海崖瞭望塔，逛西班牙最美白色小镇夫里希利亚纳，在海滩吃柴火海鲜饭，傍晚打卡“欧洲阳台”日落，晚间回马拉加享用圣诞晚餐。"
    },
    heroPhoto: PHOTOS.nerja,
    heroCaption: { en: "Balcón de Europa, Nerja", zh: "内尔哈“欧洲阳台”海景" },
    hotel: HOTELS.iloftmalaga,
    routeUrl: mapsDir(
      "Malaga, Spain",
      "Balcon de Europa, Nerja, Spain",
      ["Acueducto del Aguila, Maro, Spain", "Torre de Maro, Nerja, Spain", "Frigiliana, Spain", "Playa de Burriana, Nerja, Spain"],
      "driving"
    ),
    routeZh: appleMapsDir("Malaga, Spain", "Balcon de Europa, Nerja, Spain", "driving"),
    stops: [
      {
        id: "d8-s1",
        time: "09:15 – 10:10",
        category: { en: "Drive", zh: "自驾" },
        icon: "🚗",
        title: { en: "Drive Málaga East on A-7 to Maro", zh: "沿 A-7 海岸高速自驾直达东端马罗（约 55 分钟）" },
        desc: {
          en: "Head straight to the furthest point east (~55 min along the A-7) to eliminate backtracking up and down the hills.",
          zh: "先开到最东端再逐站往西回程，省去山路折返。"
        },
        mapQuery: "Acueducto del Aguila, Maro, Nerja",
        mapQueryZh: "Acueducto del Aguila Maro Nerja"
      },
      {
        id: "d8-s2",
        time: "10:10 – 11:20",
        category: { en: "Attraction", zh: "海崖古迹" },
        icon: "🌊",
        title: { en: "Aqueduct Águila & Torre de Maro Sea Cliffs", zh: "老鹰古水道桥 & 马罗海崖瞭望塔徒步" },
        desc: {
          en: "Walk the short ravine path beneath the 4-tier 19th-century Mudéjar brick arches of Aqueduct Águila. Then drive 3 min east to Avenida Larga in Maro and walk the 10–12 min (~500m) coastal path to the 16th-century Torre de Maro Watchtower overlooking Acantilados de Maro-Cerro Gordo.",
          zh: "先走近欣赏19世纪四层红砖拱券水道桥；再向东开3分钟步行约 500 米（10–12分钟）抵达 16 世纪马罗海崖瞭望塔，俯瞰湛蓝悬崖海湾。"
        },
        note: {
          en: "Wear closed-toe shoes for the short gravel descent to Torre de Maro.",
          zh: "海崖步道有一段碎石下坡，请穿包头防滑运动鞋。"
        },
        mapQuery: "Torre de Maro, Nerja, Spain",
        mapQueryZh: "Torre de Maro Nerja 内尔哈",
        websiteUrl: "https://esnerja.com/en/things-to-do/torre-de-maro-a-complete-defensive-system"
      },
      {
        id: "d8-s3",
        time: "11:45 – 13:15",
        category: { en: "Sightseeing", zh: "白色小镇" },
        icon: "🏘️",
        title: { en: "Frigiliana White Village (Pueblo Blanco)", zh: "夫里希利亚纳白色山城 (Frigiliana)" },
        desc: {
          en: "Drive 15 min uphill to Frigiliana while morning light is crisp. Wander the mosaic-pebble lanes of the Moorish quarter above the Church of San Antonio.",
          zh: "驱车上山 15 分钟抵达西班牙最美白色村庄之一，在晨光中漫步摩尔老城区的鹅卵石花砖阶梯小巷与手工艺小店。"
        },
        photo: PHOTOS.frigiliana,
        photoCaption: { en: "Whitewashed Moorish lanes of Frigiliana", zh: "夫里希利亚纳白色小镇花巷" },
        mapQuery: "Frigiliana, Malaga, Spain",
        mapQueryZh: "夫里希利亚纳 Frigiliana 西班牙",
        websiteUrl: "https://www.turismofrigiliana.es/en/",
        baikeTitle: "夫里希利亚纳"
      },
      {
        id: "d8-s4",
        time: "13:30 – 15:30",
        category: { en: "Dining", zh: "海滩午餐" },
        icon: "🥘",
        status: "idea",
        statusText: { en: "Beach Lunch", zh: "海滨推荐" },
        title: { en: "Beachfront Chiringuito Lunch on Playa Burriana", zh: "布里亚纳海滩午餐：Ayo 柴火海鲜饭或炭烤沙丁鱼" },
        desc: {
          en: "Drive 15 min straight downhill to Nerja's Burriana Beach for wood-fired seafood paella at Ayo or grilled sardine espetos at Moreno Restaurant.",
          zh: "驱车下山 15 分钟至内尔哈布里亚纳海滩，在沙滩排档 Ayo 吃大锅木柴海鲜饭，或在 Moreno 吃炭烤沙丁鱼串。"
        },
        mapQuery: "Merendero Ayo, Playa de Burriana, Nerja",
        mapQueryZh: "Playa de Burriana Nerja 内尔哈海滩",
        websiteUrl: "https://www.ayonerja.com/"
      },
      {
        id: "d8-s5",
        time: "15:30 – 17:15",
        category: { en: "Sightseeing", zh: "日落观景" },
        icon: "🌅",
        title: { en: "Balcón de Europa Sunset Stroll", zh: "“欧洲阳台”地中海日落漫步" },
        desc: {
          en: "Golden-hour Mediterranean views from Plaza Balcón de Europa and the Playa de la Calahonda steps. Optional stop at Nerja Museum on Plaza de España.",
          zh: "傍晚在悬崖观景台“欧洲阳台”与 Calahonda 海湾台阶欣赏金色地中海日落，时间充裕可顺逛内尔哈博物馆。"
        },
        photo: PHOTOS.nerja,
        photoCaption: { en: "Mediterranean views from Balcón de Europa", zh: "内尔哈欧洲阳台海景" },
        mapQuery: "Balcon de Europa, Nerja, Spain",
        mapQueryZh: "欧洲阳台 Balcon de Europa Nerja",
        websiteUrl: "https://www.andalucia.org/en/nerja",
        baikeTitle: "内尔哈"
      },
      {
        id: "d8-s6",
        time: "17:15 – 18:15",
        category: { en: "Drive", zh: "返程自驾" },
        icon: "🚗",
        title: { en: "Return Drive to Málaga (A-7 West)", zh: "沿 A-7 高速返回马拉加（约 55 分钟）" },
        desc: {
          en: "Easy 55-minute highway drive back to your Málaga parking garage.",
          zh: "一路平顺高速西行返回马拉加车库。"
        },
        mapQuery: "Parking Alcazaba, Malaga",
        mapQueryZh: "Parking Alcazaba 马拉加"
      },
      {
        id: "d8-s7",
        time: "20:30",
        category: { en: "Dining", zh: "圣诞晚餐" },
        icon: "🍽️",
        status: "booked",
        statusText: { en: "Confirmed · 3 ppl", zh: "已确认 · 3人" },
        title: { en: "Christmas Dinner at Puerto Cristal Restaurante", zh: "圣诞节晚餐：Puerto Cristal 餐厅" },
        desc: {
          en: "C. José Denis Belgrano, 7, 29015 Málaga. Confirmed for 3 guests at 20:30.",
          zh: "位于马拉加市中心，已确认 20:30 三人圣诞晚餐。"
        },
        codeLabel: { en: "Res #", zh: "预订号" },
        mapsUrl: "https://maps.app.goo.gl/1Jvbzkh6BVethkSc7",
        mapQuery: "Puerto Cristal Restaurante, Calle Jose Denis Belgrano 7, Malaga",
        mapQueryZh: "Puerto Cristal Restaurante 马拉加",
        phone: "+34951120477",
      }
    ]
  },
  {
    id: "2026-12-26",
    dayNum: 9,
    dow: { en: "Sat", zh: "周六" },
    shortDate: { en: "Dec 26", zh: "12月26日" },
    city: { en: "Ronda & Setenil", zh: "龙达悬崖城" },
    region: { en: "Andalusia · Dramatic Gorges", zh: "安达卢西亚 · 悬崖峡谷一日游" },
    title: { en: "Day Trip to Ronda & Setenil de las Bodegas", zh: "私奔之城龙达新桥、古斗牛场与巨石洞穴镇" },
    summary: {
      en: "Iconic Puente Nuevo cliff bridge, historic Plaza de Toros, lunch with a view at Arrabal, and cave-houses tucked under boulders in Setenil de las Bodegas.",
      zh: "上午打卡悬崖百米深谷上的龙达新桥与西班牙最古老斗牛场，中午在观景餐厅 Arrabal 用餐，下午探访藏在巨石之下的奇观小镇塞特尼尔，傍晚安全走内陆高速返回马拉加。"
    },
    heroPhoto: PHOTOS.ronda,
    heroCaption: { en: "Puente Nuevo gorge bridge in Ronda", zh: "龙达新桥与悬崖峡谷" },
    hotel: HOTELS.iloftmalaga,
    routeUrl: mapsDir(
      "Malaga, Spain",
      "Setenil de las Bodegas, Spain",
      ["Parking Plaza del Socorro, Ronda, Spain", "Puente Nuevo, Ronda, Spain", "Arrabal Restaurante, Ronda, Spain"],
      "driving"
    ),
    routeZh: appleMapsDir("Malaga, Spain", "Setenil de las Bodegas, Spain", "driving"),
    stops: [
      {
        id: "d9-s1",
        time: "08:30 – 10:00",
        category: { en: "Drive", zh: "自驾" },
        icon: "🚗",
        title: { en: "Drive Málaga → Ronda (via A-357 & A-367)", zh: "自驾马拉加 → 龙达（经 A-357/A-367，约 1.5 小时）" },
        desc: {
          en: "Take A-357 west toward Ardales, merging onto A-367 into Ronda (~1h 30m). Park underground at Parking Plaza del Socorro (central & easy).",
          zh: "走较平缓的内陆公路前往龙达，车停市中心地下车库 Parking Plaza del Socorro（好停且距景点近）。"
        },
        mapQuery: "Parking Plaza del Socorro, Ronda, Spain",
        mapQueryZh: "Parking Plaza del Socorro 龙达 Ronda"
      },
      {
        id: "d9-s2",
        time: "10:00 – 11:30",
        category: { en: "Attraction", zh: "核心景点" },
        icon: "🌉",
        title: { en: "Puente Nuevo & Mirador de La Hoya del Tajo", zh: "龙达新桥 & 峡谷仰拍观景台" },
        desc: {
          en: "Walk 5 min to Puente Nuevo, then follow the footpath down to Mirador de La Hoya del Tajo for the classic upward view of the bridge and cliffs in morning light.",
          zh: "步行 5 分钟即达跨越百米深渊的龙达新桥，顺山道下到峡谷观景台拍出经典仰视明信片机位。"
        },
        photo: PHOTOS.ronda,
        photoCaption: { en: "Puente Nuevo, Ronda", zh: "龙达新桥" },
        mapQuery: "Mirador La Hoya del Tajo, Ronda, Spain",
        mapQueryZh: "龙达新桥 Puente Nuevo Ronda",
        websiteUrl: "https://www.turismoderonda.es/en/",
        baikeTitle: "龙达新桥"
      },
      {
        id: "d9-s3",
        time: "11:30 – 13:00",
        category: { en: "Sightseeing", zh: "古迹漫步" },
        icon: "🏛️",
        title: { en: "Plaza de Toros Bullring & La Ciudad Old Town", zh: "龙达皇家斗牛场 & 老城区漫步" },
        desc: {
          en: "Tour Ronda's historic Plaza de Toros, then cross Puente Nuevo into La Ciudad to wander cobbled streets, Palacio de Mondragón, and Puerta de Almocábar.",
          zh: "参观现代斗牛发源地——龙达古老石造斗牛场，随后跨过新桥逛老城鹅卵石街巷与蒙德拉贡宫。"
        },
        mapQuery: "Plaza de Toros de la Real Maestranza de Caballeria de Ronda",
        mapQueryZh: "龙达斗牛场 Plaza de Toros de Ronda",
        websiteUrl: "https://www.rmcr.org/en/",
        baikeTitle: "龙达斗牛场"
      },
      {
        id: "d9-s4",
        time: "13:00 – 14:30",
        category: { en: "Dining", zh: "观景午餐" },
        icon: "🥘",
        status: "booked",
        statusText: { en: "Confirmed · 3 ppl", zh: "已确认 · 3人" },
        title: { en: "Sit-Down Lunch with a View at Arrabal Restaurante", zh: "午餐：Arrabal 龙达观景餐厅" },
        desc: {
          en: "C. Tenorio, 12, 29400 Ronda. Confirmed for 3 at 13:00 (15-min grace period).",
          zh: "地址 C. Tenorio 12，已确认 13:00 三人位（餐位保留 15 分钟）。"
        },
        mapsUrl: "https://maps.app.goo.gl/ZahPKPLpLQWpjAGW6",
        mapQuery: "Arrabal Restaurante, Calle Tenorio 12, Ronda",
        mapQueryZh: "Arrabal Restaurante 龙达 Ronda",
        phone: "+34951156858",
      },
      {
        id: "d9-s5",
        time: "14:30 – 15:30",
        category: { en: "Sightseeing", zh: "奇观小镇" },
        icon: "🪨",
        title: { en: "Setenil de las Bodegas (Cliff-Overhang Village)", zh: "塞特尼尔巨石小镇 (Setenil de las Bodegas)" },
        desc: {
          en: "Drive 20 min north to Setenil. Park at the edge of town and walk down Calle Cuevas del Sol & Calle Cuevas de la Sombra to see whitewashed homes built directly under massive rock overhangs.",
          zh: "向北驾车 20 分钟抵达奇特的“巨石压顶”山谷小镇！停在镇外步行游览太阳洞穴街与阴影洞穴街，看白房子与咖啡馆嵌在巨岩之下。"
        },
        photo: PHOTOS.setenil,
        photoCaption: { en: "Calle Cuevas del Sol, Setenil de las Bodegas", zh: "塞特尼尔巨石洞穴街" },
        mapQuery: "Calle Cuevas del Sol, Setenil de las Bodegas",
        mapQueryZh: "塞特尼尔 Setenil de las Bodegas 西班牙",
        websiteUrl: "https://turismodesetenil.com/",
        baikeTitle: "塞特尼尔"
      },
      {
        id: "d9-s6",
        time: "15:30 – 17:15",
        category: { en: "Drive", zh: "返程自驾" },
        icon: "🚗",
        title: { en: "Return to Málaga via Inland A-367 & A-357", zh: "经内陆 A-367/A-357 安全返回马拉加" },
        desc: {
          en: "Return through Ardales rather than the steep, curvy coastal A-397—December sunset is ~6:00 PM and the inland highway is much safer at dusk.",
          zh: "12月约 18:00 天黑，走经 Ardales 的内陆公路比陡峭弯多的 A-397 山路安全舒适得多。"
        },
        mapQuery: "Parking Alcazaba, Malaga",
        mapQueryZh: "Parking Alcazaba 马拉加"
      },
      {
        id: "d9-s7",
        time: "20:00",
        category: { en: "Dining", zh: "晚餐" },
        icon: "🐟",
        status: "booked",
        statusText: { en: "Booked", zh: "已预订" },
        title: { en: "Dinner at Pez Lola (Málaga)", zh: "晚餐：Pez Lola 餐厅（马拉加）" },
        desc: {
          en: "Confirmed dinner back in Málaga at 8:00 PM.",
          zh: "回到马拉加后 20:00 享用已预订晚餐。"
        },
        mapsUrl: "https://maps.app.goo.gl/VcU6ygtXrPMFpfSG6",
        mapQuery: "Pez Lola, Malaga",
        mapQueryZh: "Pez Lola 马拉加"
      }
    ]
  },
  {
    id: "2026-12-27",
    dayNum: 10,
    dow: { en: "Sun", zh: "周日" },
    shortDate: { en: "Dec 27", zh: "12月27日" },
    city: { en: "Málaga → Granada", zh: "马拉加→格拉纳达" },
    region: { en: "Andalusia · Granada", zh: "安达卢西亚 · 格拉纳达" },
    title: { en: "Drive to Granada, Basque Lunch & Sunset Mirador", zh: "自驾赴格拉纳达、入住公寓、圣尼古拉斯绝美日落" },
    summary: {
      en: "1.5-hour scenic drive into the Sierra Nevada foothills, lunch at Arri Taska Vaska, check into Bubaqia House, sunset at Mirador de San Nicolás, and Granada tapas hopping.",
      zh: "上午退房驱车 1.5 小时前往雪山脚下的古城格拉纳达，午餐后入住 Bubaqia 家庭套房，傍晚乘小巴登圣尼古拉斯观景台看阿尔罕布拉宫日落，晚上体验免费送 Tapas 的格拉纳达酒馆文化！"
    },
    heroPhoto: PHOTOS.miradorGranada,
    heroCaption: { en: "Alhambra view from Mirador de San Nicolás", zh: "圣尼古拉斯观景台远眺阿尔罕布拉宫" },
    hotel: HOTELS.bubaqia,
    alert: {
      en: "⚠️ Granada San Matías (7:30–22:00) is a camera-controlled access zone! Make sure your license plate is registered with the Bubaqia House host BEFORE driving in.",
      zh: "⚠️ 重要提醒：格拉纳达 San Matías 街区 7:30–22:00 为电子抓拍限行区，驶入前务必确认已向房东报备车牌！"
    },
    stops: [
      {
        id: "d10-s1",
        time: "11:00",
        category: { en: "Drive", zh: "自驾" },
        icon: "🚗",
        title: { en: "Check out iloftmalaga & Drive to Granada (~1h 30m)", zh: "11:00 马拉加退房，自驾前往格拉纳达（约 1.5 小时）" },
        desc: {
          en: "Leave Málaga around 11:00 AM for the ~1.5h drive northeast to Granada.",
          zh: "沿高速向东北开约 1.5 小时抵达格拉纳达。"
        },
        mapsUrl: mapsDir("Malaga, Spain", "Granada, Spain", [], "driving"),
        mapQuery: "Granada, Spain",
        mapQueryZh: "格拉纳达 Granada 西班牙"
      },
      {
        id: "d10-s2",
        time: "13:30",
        category: { en: "Dining", zh: "午餐" },
        icon: "🍽️",
        status: "booked",
        statusText: { en: "Booked", zh: "已预订" },
        title: { en: "Lunch at Arri Taska Vaska", zh: "午餐：Arri Taska Vaska 巴斯克风味餐厅" },
        desc: {
          en: "Confirmed lunch in Granada at 1:30 PM.",
          zh: "格拉纳达已预订 13:30 午餐。"
        },
        mapsUrl: "https://maps.app.goo.gl/pjCdhr1Qbn4fw13S7",
        mapQuery: "Arri Taska Vaska, Granada",
        mapQueryZh: "Arri Taska Vaska 格拉纳达"
      },
      {
        id: "d10-s3",
        time: "15:00",
        category: { en: "Hotel", zh: "入住" },
        icon: "🏨",
        status: "paid",
        statusText: { en: "Paid · Code 48h", zh: "已付款" },
        title: { en: "Check in at Bubaqia House (Family Suite)", zh: "入住格拉纳达 Bubaqia House 两卧家庭套房" },
        desc: {
          en: "C. San Matías 13, 18009 Granada. No front desk—host greets you (access code emailed 48h before). €200 deposit before check-in.",
          zh: "地址 C. San Matías 13，无前台，由房东接待/密码入住（密码提前48小时发送），需 €200 押金。"
        },
        codeLabel: { en: "Expedia", zh: "Expedia 确认号" },
        mapQuery: HOTELS.bubaqia.mapQuery,
        mapQueryZh: HOTELS.bubaqia.mapQueryZh,
        websiteUrl: HOTELS.bubaqia.websiteUrl,
        phone: HOTELS.bubaqia.phone
      },
      {
        id: "d10-s4",
        time: "17:15 – 18:15",
        category: { en: "Sightseeing", zh: "必看日落" },
        icon: "🌅",
        status: "idea",
        statusText: { en: "Must-See Sunset", zh: "必打卡日落" },
        title: { en: "Sunset at Mirador de San Nicolás (Albaicín)", zh: "阿尔拜辛区圣尼古拉斯观景台看日落" },
        desc: {
          en: "Take minibus C31/C32 or a taxi up to the Albaicín viewpoint for iconic golden-hour views of the Alhambra against the Sierra Nevada.",
          zh: "乘 C31/C32 迷你巴士或打车上山，在被克林顿誉为“世界最美日落”的观景台欣赏雪山映衬下的红堡日落。"
        },
        photo: PHOTOS.miradorGranada,
        photoCaption: { en: "Alhambra & Sierra Nevada from Mirador de San Nicolás", zh: "阿尔罕布拉宫与内华达雪山日落" },
        mapQuery: "Mirador de San Nicolas, Granada",
        mapQueryZh: "圣尼古拉斯观景台 Mirador de San Nicolas 格拉纳达",
        websiteUrl: "https://turismo.granada.org/en",
        baikeTitle: "阿尔拜辛"
      },
      {
        id: "d10-s5",
        time: { en: "Evening", zh: "晚间" },
        category: { en: "Dining", zh: "美食体验" },
        icon: "🍢",
        status: "idea",
        statusText: { en: "Tapas Crawl", zh: "免费送小食" },
        title: { en: "Granada Free-Tapas Bar Hopping", zh: "格拉纳达特色 Tapas 串店（点酒送菜）" },
        desc: {
          en: "In Granada, every drink comes with a complimentary tapa! Follow the curated food guide for the best classic bars.",
          zh: "格拉纳达保留着“点一杯饮品免费送一份热菜 Tapas”的传统，推荐在 Calle Navas 一带边逛边吃。"
        },
        mapQuery: "Calle Navas, Granada",
        mapQueryZh: "Calle Navas 格拉纳达",
        websiteUrl: "https://www.willflyforfood.net/granada-food-guide-13-must-eat-tapas-bars-restaurants-in-granada-spain/"
      }
    ]
  },
  {
    id: "2026-12-28",
    dayNum: 11,
    dow: { en: "Mon", zh: "周一" },
    shortDate: { en: "Dec 28", zh: "12月28日" },
    city: { en: "Granada", zh: "格拉纳达" },
    region: { en: "Granada · The Alhambra", zh: "格拉纳达 · 阿尔罕布拉宫" },
    title: { en: "The Alhambra, Nasrid Palaces & Las Tomasas", zh: "阿尔罕布拉宫深度游 · 晚间远眺红堡景观餐厅" },
    summary: {
      en: "Crown jewel of the trip! Full Alhambra & Generalife visit with 1:30 PM Nasrid Palaces slot, Plaza Bib-Rambla Christmas market, and Alhambra-view dinner at Las Tomasas.",
      zh: "此行压轴重头戏！全天深度游览世界文化遗产阿尔罕布拉宫（纳斯里德宫 13:30 准时入场），傍晚逛圣诞广场，晚餐在阿尔拜辛景观名店 Las Tomasas 边看亮灯红堡边用餐。"
    },
    heroPhoto: PHOTOS.alhambra,
    heroCaption: { en: "The Alhambra Palace & Generalife", zh: "阿尔罕布拉宫与花园" },
    hotel: HOTELS.bubaqia,
    alert: {
      en: "🛂 Bring physical PASSPORTS to the Alhambra! Entry to the Nasrid Palaces at 13:30 is strictly timed (arrive at the Nasrid queue by 13:00). Also start online flight check-in for Dec 30 flights tonight/tomorrow!",
      zh: "🛂 务必携带护照原件进入阿尔罕布拉宫！纳斯里德宫 13:30 严格按时入场（请 13:00 提前排队）。今晚至明天开始办理 12月30日 回程航班的网上值机！"
    },
    stops: [
      {
        id: "d11-s1",
        time: "10:00 – 16:00",
        category: { en: "Attraction", zh: "世界遗产" },
        icon: "🎟️",
        status: "paid",
        statusText: { en: "Paid · Nasrid 13:30", zh: "已购票 · 13:30主宫" },
        title: { en: "Alhambra & Generalife (Nasrid Palaces 1:30 PM)", zh: "阿尔罕布拉宫与赫内拉利费花园（纳斯里德宫 13:30）" },
        desc: {
          en: "Take a taxi or Alhambra minibus up the hill. Explore the Alcazaba fortress, Charles V Palace, Generalife gardens, and enter the Nasrid Palaces at your exact 13:30 slot. Expect 3–4 km walking with slopes—wear warm layers!",
          zh: "打车或乘景区小巴上山，依次游览军事要塞、查理五世宫、夏宫花园，并于 13:30 准时进入最精华的纳斯里德宫。全程步行 3–4 公里且山风较冷，请多穿保暖衣物。"
        },
        note: {
          en: "3 Adults PAID. Keep PDF/Passbook tickets handy & bring physical passports!",
          zh: "3位成人门票已付，电子票已备好，切记带护照原件！"
        },
        photo: PHOTOS.alhambra,
        photoCaption: { en: "Alhambra & Generalife — Nasrid Palaces 13:30", zh: "阿尔罕布拉宫 · 纳斯里德宫 13:30" },
        codeLabel: { en: "Order ID", zh: "订单号" },
        mapQuery: "Alhambra, Calle Real de la Alhambra, Granada",
        mapQueryZh: "阿尔罕布拉宫 Alhambra 格拉纳达",
        websiteUrl: "https://www.alhambra-patronato.es/en",
        baikeTitle: "阿尔罕布拉宫",
        ticketUrlZh: "https://tickets.alhambra-patronato.es/en/",
        ticketLabel: { en: "Open PDF/Passbook in Gmail", zh: "官网查票" },
        extraUrl: "http://mapalhambra.com",
        extraLabel: { en: "Alhambra Interactive Map", zh: "宫殿互动地图" },
        phone: "+34858889002"
      },
      {
        id: "d11-s2",
        time: "16:30 – 18:00",
        category: { en: "Market", zh: "广场休闲" },
        icon: "🎄",
        status: "idea",
        statusText: { en: "Idea", zh: "顺路逛逛" },
        title: { en: "Plaza Bib-Rambla Christmas Market & Warm Rest", zh: "比布兰布拉广场圣诞市集 & 回公寓歇脚" },
        desc: {
          en: "Stroll Plaza Bib-Rambla for holiday stalls and churros con chocolate, then warm up at Bubaqia House before dinner.",
          zh: "逛逛市中心圣诞摊位、吃份热腾腾的西班牙油条配热巧克力，随后回公寓暖和休息准备晚餐。"
        },
        mapQuery: "Plaza Bib-Rambla, Granada",
        mapQueryZh: "Plaza Bib-Rambla 格拉纳达",
        websiteUrl: "https://turismo.granada.org/en"
      },
      {
        id: "d11-s3",
        time: "19:30",
        category: { en: "Dining", zh: "景观晚餐" },
        icon: "🍷",
        status: "booked",
        statusText: { en: "Confirmed · 3 ppl", zh: "已确认 · 3人" },
        title: { en: "Dinner at Restaurante Las Tomasas", zh: "晚餐：Las Tomasas 红堡夜景餐厅" },
        desc: {
          en: "Carril de San Agustín, 4, 18010 Granada (in the Albaicín, famous for illuminated Alhambra views). Confirmed for 3 at 19:30 (15-min grace).",
          zh: "坐落于阿尔拜辛山坡，以直面亮灯的阿尔罕布拉宫夜景闻名，已预订 19:30 三人位。"
        },
        mapsUrl: "https://share.google/LJX7SXtUwO7EnwNQw",
        mapQuery: "Restaurante Las Tomasas, Carril de San Agustin 4, Granada",
        mapQueryZh: "Restaurante Las Tomasas 格拉纳达",
        websiteUrl: "https://www.lastomasas.com/en/",
        phone: "+34958224108",
      }
    ]
  },
  {
    id: "2026-12-29",
    dayNum: 12,
    dow: { en: "Tue", zh: "周二" },
    shortDate: { en: "Dec 29", zh: "12月29日" },
    city: { en: "Alcalá de Henares", zh: "阿尔卡拉古镇" },
    region: { en: "Madrid Region · UNESCO Town", zh: "马德里大区 · 世界遗产名城" },
    title: { en: "Drive North to Parador de Alcalá de Henares", zh: "一路北上入住古堡酒店 · 告别晚宴" },
    summary: {
      en: "Scenic 4.5–5 hour drive north through Andalusia & La Mancha, check into the historic Parador near Madrid Airport, and farewell dinner at Casa y Fonda 1888.",
      zh: "上午 10:00 出发穿越橄榄林与拉曼恰平原北上（约 4.5–5 小时），下午入住塞万提斯故乡的国营古堡酒店，晚间享用西班牙告别大餐。"
    },
    heroPhoto: PHOTOS.alcala,
    heroCaption: { en: "Historic Alcalá de Henares", zh: "塞万提斯故乡 · 阿尔卡拉古镇" },
    hotel: HOTELS.parador,
    alert: {
      en: "✈️ Online check-in TODAY for all 3 flights home tomorrow: Jiayu Aer Lingus, Haiyan Cathay + seats, Raviphol China Eastern MU710 (from ~10:30 AM CET).",
      zh: "✈️ 今日完成明日三趟回国航班的网上值机与选座：海燕国泰航空 CX372、佳瑜爱尔兰航空、Raviphol 东航 MU710（10:30起开放）。"
    },
    routeUrl: mapsDir("Granada, Spain", "Parador de Alcala de Henares, Calle Colegios 8", ["Ubeda, Jaen, Spain"], "driving"),
    routeZh: appleMapsDir("Granada, Spain", "Parador de Alcala de Henares, Calle Colegios 8", "driving"),
    stops: [
      {
        id: "d12-s1",
        time: "10:00",
        category: { en: "Drive", zh: "长途自驾" },
        icon: "🚗",
        title: { en: "Leave Granada (~10:00 AM; Checkout by 12:00)", zh: "约 10:00 离开格拉纳达向北自驾（约 4.5–5 小时）" },
        desc: {
          en: "~4.5–5 h driving plus breaks. Start by 10 AM so you arrive well before sunset (~5:55 PM) and avoid driving in the dark.",
          zh: "含途中休息约 5 小时，上午 10 点出发可在 17:55 日落前从容抵达，避免开夜车。"
        },
        mapsUrl: mapsDir("Bubaqia House, Granada", "Parador de Alcala de Henares, Calle Colegios 8", [], "driving"),
        mapQuery: "Parador de Alcala de Henares, Calle Colegios 8",
        mapQueryZh: "Parador de Alcala de Henares 阿尔卡拉"
      },
      {
        id: "d12-s2",
        time: "12:30 – 13:30",
        category: { en: "Dining", zh: "途中午餐" },
        icon: "🫒",
        status: "idea",
        statusText: { en: "Road Trip Stop", zh: "沿途歇脚" },
        title: { en: "Lunch Stop: Úbeda / Baeza, Despeñaperros or Valdepeñas", zh: "沿途午餐：乌韦达文艺复兴古城或拉曼恰公路驿站" },
        desc: {
          en: "Break up the drive with a Renaissance-town stop in Úbeda/Baeza or a classic Castilian roadside venta in Despeñaperros or Valdepeñas.",
          zh: "可在世界遗产文艺复兴小镇乌韦达/巴埃萨、或传统卡斯蒂利亚公路餐馆歇脚吃午餐。"
        },
        mapQuery: "Ubeda, Jaen, Spain",
        mapQueryZh: "乌韦达 Ubeda 西班牙",
        websiteUrl: "https://www.andalucia.org/en/ubeda",
        baikeTitle: "乌韦达"
      },
      {
        id: "d12-s3",
        time: "15:30",
        category: { en: "Hotel", zh: "古堡酒店" },
        icon: "🏨",
        status: "booked",
        statusText: { en: "2 Twin Rooms", zh: "2间双床房" },
        title: { en: "Check in at Parador de Alcalá de Henares", zh: "入住阿尔卡拉帕拉多尔古堡酒店" },
        desc: {
          en: "C/ Colegios 8, 28801 Alcalá de Henares (check-in from 2:00 PM). Room A (Raviphol, 2 adults) & Room B (Haiyan, 1 guest). Parking ~€18/night.",
          zh: "14:00 起可入住。A房（Raviphol/佳瑜）与 B房（海燕）两间标准双床房，酒店车库停车约 €18/晚。"
        },
        photo: PHOTOS.alcala,
        photoCaption: { en: "Alcalá de Henares — Birthplace of Cervantes", zh: "塞万提斯故乡 · 阿尔卡拉" },
        codeLabel: { en: "Room A (United)", zh: "A房确认号" },
        mapQuery: HOTELS.parador.mapQuery,
        mapQueryZh: HOTELS.parador.mapQueryZh,
        websiteUrl: HOTELS.parador.websiteUrl,
        baikeTitle: "埃纳雷斯堡",
        phone: HOTELS.parador.phone
      },
      {
        id: "d12-s4",
        time: "20:00",
        category: { en: "Dining", zh: "告别晚餐" },
        icon: "🥂",
        status: "booked",
        statusText: { en: "Confirmed · 3 ppl", zh: "已确认 · 3人" },
        title: { en: "Farewell Dinner at Casa y Fonda 1888", zh: "告别晚宴：Casa y Fonda 1888（塞万提斯广场）" },
        desc: {
          en: "Plaza Cervantes, 8, Alcalá de Henares. Confirmed for 3 at 20:00 (15-min grace period). Pack tonight for the 6:15 AM departure!",
          zh: "位于塞万提斯广场 8 号，已确认 20:00 三人晚餐。今晚整理好全部行李，明早 06:15 准时出发去机场！"
        },
        mapsUrl: "https://share.google/VldnebSjGG70I8061",
        mapQuery: "Casa y Fonda 1888, Plaza Cervantes 8, Alcala de Henares",
        mapQueryZh: "Casa y Fonda 1888 Alcala de Henares",
        websiteUrl: "https://www.casayfonda.com/",
        phone: "+34910888700",
      }
    ]
  },
  {
    id: "2026-12-30",
    dayNum: 13,
    dow: { en: "Wed", zh: "周三" },
    shortDate: { en: "Dec 30", zh: "12月30日" },
    city: { en: "MAD Departure", zh: "马德里返程" },
    region: { en: "Madrid Barajas · Fly Home", zh: "马德里巴拉哈斯机场 · 返程" },
    title: { en: "Airport Drop-Off, Car Return & Flights Home", zh: "送机、还车与三人各自踏上归途" },
    summary: {
      en: "Early 6:15 AM start! Drop Jiayu & Haiyan at MAD T4, Raviphol returns Avis at MAD T1, then all three fly home across three continents.",
      zh: "早 06:15 准时从酒店出发！先送佳瑜和海燕到马德里机场 T4 出发层，Raviphol 前往 T1 还车，随后三人各自搭乘洲际航班平安返程。"
    },
    heroPhoto: PHOTOS.alcala,
    heroCaption: { en: "Safe travels home!", zh: "一路平安，旅途愉快！" },
    hotel: null,
    alert: {
      en: "⏰ 6:15 AM sharp departure from Parador! Drop Jiayu & Haiyan at T4 Departures (2nd floor) first, then Raviphol returns Avis at T1 Parking P1 by ~7:15 AM.",
      zh: "⏰ 06:15 准时从酒店出发！约 06:45 先送佳瑜与海燕到马德里 T4 出发层（2层），随后 Raviphol 于 07:15 前至 T1 P1 停车场还车。"
    },
    routeUrl: mapsDir(
      "Parador de Alcala de Henares",
      "Avis Madrid Barajas Airport T1 Parking P1",
      ["Madrid Barajas Airport Terminal 4 Departures"],
      "driving"
    ),
    routeZh: appleMapsDir("Parador de Alcala de Henares", "Madrid Barajas Airport Terminal 4", "driving"),
    stops: [
      {
        id: "d13-s1",
        time: "06:15 – 06:45",
        category: { en: "Drive", zh: "送机" },
        icon: "🚗",
        title: { en: "Leave Parador → Drop Jiayu & Haiyan at MAD T4", zh: "06:15 离开酒店 → 06:45 送佳瑜和海燕到马德里 T4 出发层" },
        desc: {
          en: "Leave at 6:15 AM (~30 min drive). Drop Jiayu and Haiyan together at Madrid-Barajas Terminal 4 Departures (2nd floor) around 6:45 AM.",
          zh: "车程约 30 分钟，直接送达 T4 航站楼 2 层出发落客区。"
        },
        mapQuery: "Adolfo Suarez Madrid-Barajas Airport Terminal 4 Departures",
        mapQueryZh: "马德里巴拉哈斯机场 T4 航站楼",
        websiteUrl: "https://www.aena.es/en/adolfo-suarez-madrid-barajas.html"
      },
      {
        id: "d13-s2",
        time: "07:15",
        category: { en: "Car", zh: "机场还车" },
        icon: "🔑",
        status: "booked",
        statusText: { en: "Return Full Tank", zh: "满油还车" },
        title: { en: "Raviphol: Return Avis Car at MAD T1 Parking P1", zh: "Raviphol：马德里机场 T1 P1 停车场 Avis 还车" },
        desc: {
          en: "Return to 'Madrid Apt T1 Hall Service, Parking P1 Rent A Car' by ~7:15 AM (booked 9:00 AM, full-to-full fuel). Free airport shuttle connects T1 & T4 if needed.",
          zh: "约 07:15 前满油还车至 T1 航站楼 P1 租车区。T1 与 T4 之间有免费机场摆渡车。"
        },
        codeLabel: { en: "Avis Conf", zh: "租车订单号" },
        mapQuery: CAR_RENTAL.returnQuery,
        mapQueryZh: CAR_RENTAL.returnQueryZh,
        phone: "+34902200162"
      },
      {
        id: "d13-s3",
        time: "10:30",
        category: { en: "Flight", zh: "Raviphol 航班" },
        icon: "✈️",
        status: "booked",
        statusText: { en: "Raviphol · T1", zh: "Raviphol · T1" },
        title: { en: "Raviphol: China Eastern MU 710 (MAD T1 → PVG → BKK)", zh: "Raviphol：东航 MU 710（马德里 T1 → 上海浦东 → 曼谷）" },
        desc: {
          en: "Check in at MAD T1 by ~7:30 AM. Business Class, 2 × 32 kg. Connects to MU541 (PVG 08:35 → BKK 12:20 Dec 31).",
          zh: "约 07:30 在 T1 办理值机，公务舱含 2×32kg 托运，经上海转 MU541 飞曼谷。"
        },
        codeLabel: { en: "PNR", zh: "预订号" },
        iata: "MU710",
        icao: "CES710",
        mapQuery: "Madrid Barajas Airport Terminal 1",
        mapQueryZh: "马德里机场 T1 航站楼"
      },
      {
        id: "d13-s4",
        time: "10:40",
        category: { en: "Flight", zh: "佳瑜航班" },
        icon: "✈️",
        status: "booked",
        statusText: { en: "Jiayu · T4", zh: "佳瑜 · T4" },
        title: { en: "Jiayu: Aer Lingus EI 593 (MAD T4 → DUB → ORD → SFO)", zh: "佳瑜：爱尔兰航空 EI 593（马德里 T4 → 都柏林 → 芝加哥 → 旧金山）" },
        desc: {
          en: "Check-in T4 2nd floor, desks 763–765; ask to tag bag through to SFO! In Dublin stay airside: 'Flight Connections' → T2 → security → US Preclearance. Lands SFO 12:09 AM Thu Dec 31 (ride home needed).",
          zh: "T4 二层 763–765 柜台值机（确认行李直挂 SFO）；都柏林走转机通道至 T2 完成美国预清关。12月31日凌晨 00:09 落地旧金山（需安排接机）。"
        },
        codeLabel: { en: "BYOjet Ref", zh: "预订号" },
        iata: "EI593",
        icao: "EIN593",
        mapQuery: "Madrid Barajas Airport Terminal 4",
        mapQueryZh: "马德里机场 T4 航站楼"
      },
      {
        id: "d13-s5",
        time: "11:20",
        category: { en: "Flight", zh: "海燕航班" },
        icon: "✈️",
        status: "booked",
        statusText: { en: "Haiyan · T4S", zh: "海燕 · T4S" },
        title: { en: "Haiyan: Cathay Pacific CX 372 (MAD T4S → HKG → XIY)", zh: "海燕：国泰航空 CX 372（马德里 T4S → 香港 → 西安）" },
        desc: {
          en: "Check in at T4 (counters close 10:20 AM!), then take airport train to T4S gates (close 15 min before). Business Light, 2 × 32 kg. Connects to CX946 (HKG 11:05 → XIY 14:40 Dec 31).",
          zh: "在 T4 办理值机（10:20 截载！），过安检后乘机场捷运小火车前往 T4S 卫星厅登机（起飞前15分钟关闭登机口）。公务舱含 2×32kg 托运，经香港转 CX946 于 12月31日 14:40 抵达西安 T5。"
        },
        codeLabel: { en: "Cathay PNR", zh: "国泰预订号" },
        iata: "CX372",
        icao: "CPA372",
        mapQuery: "Madrid Barajas Airport Terminal 4",
        mapQueryZh: "马德里机场 T4 航站楼"
      }
    ]
  }
];

const CHECKLIST = [
  {
    id: "c1",
    when: { en: "Before Dec 18", zh: "12月18日前" },
    text: {
      en: "TAP online check-in & seats. Share Haiyan's BCN T1 meeting point and contact info.",
      zh: "完成葡萄牙航空线上值机与选座；与海燕确认巴塞罗那 T1 接机汇合点与联系方式。"
    }
  },
  {
    id: "c2",
    when: { en: "Before Dec 18", zh: "12月18日前" },
    text: {
      en: "Contact iloftmalaga host (+34 684 01 66 27): confirm early check-in (3–4 PM), €200 deposit handling, and nearest parking garage (note: €1,031 rental is now PAID via Booking.com!).",
      zh: "联系马拉加公寓房东（+34 684 01 66 27）：确认 15:00–16:00 提前入住、€200 押金方式及最近车库（€1,031 房费已付清）。"
    }
  },
  {
    id: "c3",
    when: { en: "Before Dec 18", zh: "12月18日前" },
    text: {
      en: "Pack essentials: US license + IDP (Raviphol), physical booking card (INNSiDE), Euros in cash, card travel notices, eSIM/data, offline Google Maps, cold-weather layers, headphones for Sagrada audio guide, and Haiyan's medications in carry-on.",
      zh: "随身物品核对：护照、美国驾照+IDP国际驾照、预订所用实体卡、欧元现金、流量卡/漫游、离线地图、保暖衣物、圣家堂导览用耳机、以及海燕的常用药物（放随身行李）。"
    }
  },
  {
    id: "c4",
    when: { en: "~Dec 18", zh: "约 12月18日" },
    text: {
      en: "Haiyan online check-in for China Eastern MU2167 (~24h before departure).",
      zh: "海燕办理东方航空 MU2167 / MU249 网上值机（起飞前约24小时）。"
    }
  },
  {
    id: "c5",
    when: { en: "From Dec 22, 09:55 AM CET", zh: "12月22日 09:55 起" },
    text: {
      en: "Ryanair FR 3080 check-in for all 3 in the Ryanair app (Haiyan does document verification). Closes Dec 23 at 07:55 AM.",
      zh: "在瑞安航空 App 为三人办理 FR 3080 线上值机（海燕需做护照核验），12月23日 07:55 截止。"
    }
  },
  {
    id: "c6",
    when: { en: "By Dec 24, 3:00 PM CET", zh: "12月24日 15:00 前" },
    text: {
      en: "Bubaqia House (Granada): contact property (+34 958 393 844), complete online registration, send ID copies, and register rental car license plate for the San Matías camera zone.",
      zh: "联系格拉纳达 Bubaqia House（+34 958 393 844）：完成线上住客登记、上传护照并报备租车车牌（避开限行区抓拍）。"
    }
  },
  {
    id: "c7",
    when: { en: "Dec 28–29", zh: "12月28日–29日" },
    text: {
      en: "Online check-in for flights home: Jiayu Aer Lingus, Haiyan Cathay Pacific + seats, Raviphol China Eastern MU710 (from ~Dec 29 10:30 AM CET).",
      zh: "办理回程航班网上值机：海燕国泰航空选座值机、佳瑜爱尔兰航空、Raviphol 东航 MU710（29日10:30起）。"
    }
  },
  {
    id: "c8",
    when: { en: "Before Dec 30", zh: "12月30日前" },
    text: {
      en: "Arrange Jiayu's SFO airport pickup for 12:09 AM Thu Dec 31 (EI7141).",
      zh: "安排佳瑜 12月31日凌晨 00:09 落地旧金山（EI7141）的接机。"
    }
  }
];
