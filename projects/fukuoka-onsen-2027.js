/* Trip3D project file · spec trip3d/1 · SPEC.md 참고
   이 파일을 projects/ 에 두고 registry.js 의 files 목록에 id 를 추가하면 앱에 나타납니다. */
TRIP3D.register({
 "spec": "trip3d/1",
 "id": "fukuoka-onsen-2027",
 "title": "후쿠오카·유후인·벳푸 4박 5일",
 "region": {
  "name": "후쿠오카 · 오이타",
  "country": "JP",
  "tz": "Asia/Tokyo"
 },
 "days": [
  "2027-01-14",
  "2027-01-15",
  "2027-01-16",
  "2027-01-17",
  "2027-01-18"
 ],
 "party": 2,
 "currency": {
  "local": "JPY",
  "home": "KRW",
  "fx": {
   "JPY": 8.47
  },
  "fxNote": "한국수출입은행 매매기준율 2026-10-08 (100엔=847.46원)"
 },
 "stations": {
  "nakasu": [
   130.4055,
   33.5946
  ],
  "gion": [
   130.4128,
   33.5935
  ],
  "hakata": [
   130.4199,
   33.5898
  ],
  "higashihie": [
   130.4333,
   33.5855
  ],
  "fukuokakuko": [
   130.4467,
   33.5897
  ],
  "tenjin": [
   130.399,
   33.5913
  ],
  "akasaka": [
   130.3871,
   33.5891
  ],
  "ohorikoen": [
   130.3785,
   33.5866
  ],
  "nTenjin": [
   130.3991,
   33.5878
  ],
  "yakuin": [
   130.4027,
   33.5823
  ],
  "ohashi": [
   130.4278,
   33.5596
  ],
  "zasshonokuma": [
   130.4583,
   33.5417
  ],
  "futsukaichi": [
   130.5181,
   33.5036
  ],
  "dazaifu": [
   130.5338,
   33.5193
  ],
  "tosu": [
   130.5225,
   33.3782
  ],
  "kurume": [
   130.532,
   33.3195
  ],
  "yoshii": [
   130.755,
   33.338
  ],
  "hita": [
   130.9405,
   33.3206
  ],
  "amagase": [
   131.17,
   33.277
  ],
  "yufuinSt": [
   131.3567,
   33.2632
  ],
  "beppu": [
   131.5005,
   33.2793
  ],
  "usa": [
   131.356,
   33.528
  ],
  "nakatsu": [
   131.188,
   33.599
  ],
  "yukuhashi": [
   130.983,
   33.729
  ],
  "kokura": [
   130.8826,
   33.8866
  ],
  "kurosaki": [
   130.765,
   33.865
  ],
  "akama": [
   130.57,
   33.807
  ],
  "kashii": [
   130.444,
   33.66
  ]
 },
 "stops": [
  {
   "id": "a1",
   "day": 0,
   "name": "김해공항 국제선",
   "cat": "transit",
   "lat": 35.174,
   "lng": 128.948,
   "arr": "06:30",
   "dep": "08:00",
   "note": "2시간 전 도착 · 08:00 출발 (항공편 확인)"
  },
  {
   "id": "a2",
   "day": 0,
   "name": "후쿠오카공항 국제선",
   "cat": "transit",
   "lat": 33.585,
   "lng": 130.457,
   "arr": "09:00",
   "dep": "09:40",
   "note": "입국심사 · 세관"
  },
  {
   "id": "a3",
   "day": 0,
   "name": "호텔 (하카타역 앞)",
   "cat": "stay",
   "lat": 33.5915,
   "lng": 130.419,
   "arr": "10:05",
   "dep": "10:25",
   "note": "짐 맡기기 · 체크인 15시",
   "cost": {
    "amt": 14000,
    "cur": "JPY",
    "per": "group",
    "est": true,
    "note": "1박 · 2인 1실"
   }
  },
  {
   "id": "a4",
   "day": 0,
   "name": "쿠시다 신사",
   "cat": "sight",
   "lat": 33.593,
   "lng": 130.4106,
   "arr": "10:45",
   "dep": "11:15",
   "note": "",
   "cost": {
    "amt": 0,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "note": "무료"
   }
  },
  {
   "id": "a5",
   "day": 0,
   "name": "캐널시티 하카타",
   "cat": "shop",
   "lat": 33.5897,
   "lng": 130.4111,
   "arr": "11:25",
   "dep": "13:00",
   "note": "점심",
   "cost": {
    "amt": 1500,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "type": "food",
    "note": "점심"
   }
  },
  {
   "id": "a6",
   "day": 0,
   "name": "텐진 지하상가",
   "cat": "shop",
   "lat": 33.5905,
   "lng": 130.3995,
   "arr": "13:20",
   "dep": "15:00",
   "note": ""
  },
  {
   "id": "a7",
   "day": 0,
   "name": "후쿠오카 타워",
   "cat": "sight",
   "lat": 33.5933,
   "lng": 130.3515,
   "arr": "15:30",
   "dep": "17:30",
   "note": "전망대 · 일몰",
   "cost": {
    "amt": 1000,
    "cur": "JPY",
    "per": "person",
    "est": false,
    "src": "Trip.com 가이드 (2026-07), 성인"
   }
  },
  {
   "id": "a8",
   "day": 0,
   "name": "나카스 야타이",
   "cat": "food",
   "lat": 33.5917,
   "lng": 130.406,
   "arr": "17:55",
   "dep": "19:30",
   "note": "포장마차 · 현금 준비",
   "cost": {
    "amt": 3000,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "id": "a9",
   "day": 0,
   "name": "호텔 (하카타역 앞)",
   "cat": "stay",
   "lat": 33.5915,
   "lng": 130.419,
   "arr": "19:45",
   "dep": "19:45",
   "note": ""
  },
  {
   "id": "b1",
   "day": 1,
   "name": "호텔 (하카타역 앞)",
   "cat": "stay",
   "lat": 33.5915,
   "lng": 130.419,
   "arr": "09:00",
   "dep": "09:00",
   "note": "체크아웃 · 큰 짐 들고 이동"
  },
  {
   "id": "b2",
   "day": 1,
   "name": "유후인역",
   "cat": "transit",
   "lat": 33.2632,
   "lng": 131.3567,
   "arr": "11:20",
   "dep": "11:30",
   "note": ""
  },
  {
   "id": "b3",
   "day": 1,
   "name": "유노쓰보 거리",
   "cat": "shop",
   "lat": 33.265,
   "lng": 131.363,
   "arr": "11:45",
   "dep": "13:30",
   "note": "점심 · 거리 먹거리",
   "cost": {
    "amt": 2000,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "type": "food"
   }
  },
  {
   "id": "b4",
   "day": 1,
   "name": "긴린코 호수",
   "cat": "sight",
   "lat": 33.2667,
   "lng": 131.3701,
   "arr": "13:45",
   "dep": "14:30",
   "note": "아침 물안개 명소",
   "cost": {
    "amt": 0,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "note": "무료"
   }
  },
  {
   "id": "b5",
   "day": 1,
   "name": "료칸 (유후인 온천)",
   "cat": "stay",
   "lat": 33.269,
   "lng": 131.368,
   "arr": "14:45",
   "dep": "14:45",
   "note": "노천탕 · 가이세키 저녁",
   "cost": {
    "amt": 28000,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "note": "1박 2식 · 1인"
   }
  },
  {
   "id": "c1",
   "day": 2,
   "name": "료칸 (유후인 온천)",
   "cat": "stay",
   "lat": 33.269,
   "lng": 131.368,
   "arr": "10:00",
   "dep": "10:00",
   "note": "체크아웃"
  },
  {
   "id": "c2",
   "day": 2,
   "name": "유후인역 버스센터",
   "cat": "via",
   "lat": 33.2635,
   "lng": 131.3575,
   "arr": "10:15",
   "dep": "10:30",
   "note": "벳푸행 버스"
  },
  {
   "id": "c3",
   "day": 2,
   "name": "우미지옥",
   "cat": "sight",
   "lat": 33.3166,
   "lng": 131.4725,
   "arr": "11:20",
   "dep": "12:10",
   "note": "지옥 순례 공통권",
   "cost": {
    "amt": 2200,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "note": "지옥 순례 공통권"
   }
  },
  {
   "id": "c4",
   "day": 2,
   "name": "가마도지옥",
   "cat": "sight",
   "lat": 33.3152,
   "lng": 131.4762,
   "arr": "12:20",
   "dep": "13:00",
   "note": "",
   "cost": {
    "amt": 0,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "note": "공통권 포함"
   }
  },
  {
   "id": "c5",
   "day": 2,
   "name": "토리텐 점심 (벳푸역)",
   "cat": "food",
   "lat": 33.2785,
   "lng": 131.502,
   "arr": "13:30",
   "dep": "14:30",
   "note": "닭튀김 정식",
   "cost": {
    "amt": 1500,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "id": "c6",
   "day": 2,
   "name": "다케가와라 온천",
   "cat": "sight",
   "lat": 33.281,
   "lng": 131.504,
   "arr": "14:45",
   "dep": "16:00",
   "note": "모래찜질 온천",
   "cost": {
    "amt": 1500,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "id": "c7",
   "day": 2,
   "name": "온천 호텔 (벳푸)",
   "cat": "stay",
   "lat": 33.2802,
   "lng": 131.4985,
   "arr": "16:15",
   "dep": "16:15",
   "note": "대욕장 · 저녁",
   "cost": {
    "amt": 18000,
    "cur": "JPY",
    "per": "group",
    "est": true,
    "note": "1박 조식 · 2인 1실"
   }
  },
  {
   "id": "d1",
   "day": 3,
   "name": "온천 호텔 (벳푸)",
   "cat": "stay",
   "lat": 33.2802,
   "lng": 131.4985,
   "arr": "09:00",
   "dep": "09:00",
   "note": "체크아웃"
  },
  {
   "id": "d2",
   "day": 3,
   "name": "호텔 (하카타역 앞)",
   "cat": "stay",
   "lat": 33.5915,
   "lng": 130.419,
   "arr": "11:10",
   "dep": "11:30",
   "note": "짐 맡기기",
   "cost": {
    "amt": 14000,
    "cur": "JPY",
    "per": "group",
    "est": true,
    "note": "1박 · 2인 1실"
   }
  },
  {
   "id": "d3",
   "day": 3,
   "name": "다자이후 텐만구",
   "cat": "sight",
   "lat": 33.5215,
   "lng": 130.5349,
   "arr": "12:20",
   "dep": "14:30",
   "note": "점심 · 우메가에모치",
   "cost": {
    "amt": 1500,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "type": "food",
    "note": "점심·간식 (참배 무료)"
   }
  },
  {
   "id": "d4",
   "day": 3,
   "name": "텐진 지하상가",
   "cat": "shop",
   "lat": 33.5905,
   "lng": 130.3995,
   "arr": "15:15",
   "dep": "17:30",
   "note": "쇼핑",
   "cost": {
    "amt": 10000,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "note": "쇼핑 예산"
   }
  },
  {
   "id": "d5",
   "day": 3,
   "name": "이치란 본점 (나카스)",
   "cat": "food",
   "lat": 33.5931,
   "lng": 130.4044,
   "arr": "17:45",
   "dep": "18:45",
   "note": "라멘",
   "cost": {
    "amt": 1300,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "id": "d6",
   "day": 3,
   "name": "호텔 (하카타역 앞)",
   "cat": "stay",
   "lat": 33.5915,
   "lng": 130.419,
   "arr": "19:00",
   "dep": "19:00",
   "note": ""
  },
  {
   "id": "e1",
   "day": 4,
   "name": "호텔 (하카타역 앞)",
   "cat": "stay",
   "lat": 33.5915,
   "lng": 130.419,
   "arr": "09:00",
   "dep": "09:00",
   "note": "체크아웃 · 짐 보관"
  },
  {
   "id": "e2",
   "day": 4,
   "name": "오호리 공원",
   "cat": "sight",
   "lat": 33.586,
   "lng": 130.3765,
   "arr": "09:30",
   "dep": "10:40",
   "note": "호수 산책로",
   "cost": {
    "amt": 0,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "note": "무료"
   }
  },
  {
   "id": "e3",
   "day": 4,
   "name": "후쿠오카성터",
   "cat": "sight",
   "lat": 33.5848,
   "lng": 130.383,
   "arr": "10:50",
   "dep": "11:30",
   "note": "마이즈루 공원",
   "cost": {
    "amt": 0,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "note": "무료"
   }
  },
  {
   "id": "e4",
   "day": 4,
   "name": "아뮤플라자 하카타",
   "cat": "shop",
   "lat": 33.5904,
   "lng": 130.4212,
   "arr": "11:55",
   "dep": "14:30",
   "note": "점심 · 쇼핑 · 호텔에서 짐 찾기",
   "cost": {
    "amt": 10000,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "note": "쇼핑 예산"
   }
  },
  {
   "id": "e5",
   "day": 4,
   "name": "후쿠오카공항 국제선",
   "cat": "transit",
   "lat": 33.585,
   "lng": 130.457,
   "arr": "15:00",
   "dep": "17:30",
   "note": "출국 수속 · 항공편 시각은 예약 기준으로 수정"
  },
  {
   "id": "e6",
   "day": 4,
   "name": "김해공항 국제선",
   "cat": "transit",
   "lat": 35.174,
   "lng": 128.948,
   "arr": "18:30",
   "dep": "18:30",
   "note": "입국"
  }
 ],
 "legs": [
  {
   "from": "a1",
   "to": "a2",
   "mode": "flight",
   "note": "김해 → 후쿠오카 약 1시간",
   "cost": {
    "amt": 150000,
    "cur": "KRW",
    "per": "person",
    "est": true,
    "note": "편도 예상 · 항공권 조회로 확인"
   }
  },
  {
   "from": "a2",
   "to": "a3",
   "mode": "bus",
   "note": "국제선 터미널 → 하카타역 직행버스",
   "cost": {
    "amt": 310,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "from": "a3",
   "to": "a4",
   "mode": "walk",
   "note": ""
  },
  {
   "from": "a4",
   "to": "a5",
   "mode": "walk",
   "note": ""
  },
  {
   "from": "a5",
   "to": "a6",
   "mode": "walk",
   "note": "나카강 건너 텐진까지"
  },
  {
   "from": "a6",
   "to": "a7",
   "mode": "bus",
   "note": "니시테쓰 버스 · 후쿠오카 타워 방면",
   "cost": {
    "amt": 260,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "from": "a7",
   "to": "a8",
   "mode": "taxi",
   "note": "",
   "cost": {
    "amt": 2500,
    "cur": "JPY",
    "per": "group",
    "est": true
   }
  },
  {
   "from": "a8",
   "to": "a9",
   "mode": "rail",
   "note": "지하철 공항선 2정거장",
   "via": [
    "nakasu",
    "gion",
    "hakata"
   ],
   "cost": {
    "amt": 210,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "from": "b1",
   "to": "b2",
   "mode": "rail",
   "note": "JR 특급 유후인노모리 (전석 지정석 · 사전 예약)",
   "via": [
    "hakata",
    "tosu",
    "kurume",
    "yoshii",
    "hita",
    "amagase",
    "yufuinSt"
   ],
   "cost": {
    "amt": 6130,
    "cur": "JPY",
    "per": "person",
    "est": false,
    "src": "Ekitan (2026-03 기준), 성인 하카타–유후인",
    "link": "https://www.jrkyushu.co.jp/korean/train/yufuin_no_mori.html"
   }
  },
  {
   "from": "b2",
   "to": "b3",
   "mode": "walk",
   "note": ""
  },
  {
   "from": "b3",
   "to": "b4",
   "mode": "walk",
   "note": ""
  },
  {
   "from": "b4",
   "to": "b5",
   "mode": "walk",
   "note": ""
  },
  {
   "from": "c1",
   "to": "c2",
   "mode": "walk",
   "note": ""
  },
  {
   "from": "c2",
   "to": "c3",
   "mode": "bus",
   "note": "유후인 → 벳푸 노선버스 · 산길 약 50분",
   "cost": {
    "amt": 1100,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "from": "c3",
   "to": "c4",
   "mode": "walk",
   "note": ""
  },
  {
   "from": "c4",
   "to": "c5",
   "mode": "bus",
   "note": "칸나와 → 벳푸역 노선버스",
   "cost": {
    "amt": 400,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "from": "c5",
   "to": "c6",
   "mode": "walk",
   "note": ""
  },
  {
   "from": "c6",
   "to": "c7",
   "mode": "walk",
   "note": ""
  },
  {
   "from": "d1",
   "to": "d2",
   "mode": "rail",
   "note": "JR 특급 소닉 · 약 2시간",
   "via": [
    "beppu",
    "usa",
    "nakatsu",
    "yukuhashi",
    "kokura",
    "kurosaki",
    "akama",
    "kashii",
    "hakata"
   ],
   "cost": {
    "amt": 6500,
    "cur": "JPY",
    "per": "person",
    "est": true,
    "note": "공식가 JR큐슈 확인 (재판매 사이트는 10,090엔)"
   }
  },
  {
   "from": "d2",
   "to": "d3",
   "mode": "rail",
   "note": "지하철 → 텐진 → 니시테쓰 다자이후선",
   "via": [
    "hakata",
    "gion",
    "nakasu",
    "nTenjin",
    "yakuin",
    "ohashi",
    "zasshonokuma",
    "futsukaichi",
    "dazaifu"
   ],
   "cost": {
    "amt": 680,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "from": "d3",
   "to": "d4",
   "mode": "rail",
   "note": "니시테쓰, 텐진 하차",
   "via": [
    "dazaifu",
    "futsukaichi",
    "zasshonokuma",
    "ohashi",
    "yakuin",
    "nTenjin"
   ],
   "cost": {
    "amt": 420,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "from": "d4",
   "to": "d5",
   "mode": "walk",
   "note": ""
  },
  {
   "from": "d5",
   "to": "d6",
   "mode": "rail",
   "note": "지하철 공항선",
   "via": [
    "nakasu",
    "gion",
    "hakata"
   ],
   "cost": {
    "amt": 210,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "from": "e1",
   "to": "e2",
   "mode": "rail",
   "note": "공항선 오호리코엔역",
   "via": [
    "hakata",
    "gion",
    "nakasu",
    "tenjin",
    "akasaka",
    "ohorikoen"
   ],
   "cost": {
    "amt": 260,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "from": "e2",
   "to": "e3",
   "mode": "walk",
   "note": ""
  },
  {
   "from": "e3",
   "to": "e4",
   "mode": "rail",
   "note": "아카사카역 → 하카타역",
   "via": [
    "akasaka",
    "tenjin",
    "nakasu",
    "gion",
    "hakata"
   ],
   "cost": {
    "amt": 260,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "from": "e4",
   "to": "e5",
   "mode": "rail",
   "note": "공항선 → 국내선역, 국제선 터미널까지 무료 셔틀버스",
   "via": [
    "hakata",
    "higashihie",
    "fukuokakuko"
   ],
   "cost": {
    "amt": 260,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  },
  {
   "from": "e5",
   "to": "e6",
   "mode": "flight",
   "note": "김해행 약 1시간",
   "cost": {
    "amt": 150000,
    "cur": "KRW",
    "per": "person",
    "est": true,
    "note": "편도 예상 · 항공권 조회로 확인"
   }
  }
 ],
 "extras": [
  {
   "id": "x1",
   "label": "여행자 보험",
   "type": "other",
   "day": null,
   "amt": 15000,
   "cur": "KRW",
   "per": "person",
   "est": true
  },
  {
   "id": "x2",
   "label": "eSIM / 데이터 로밍",
   "type": "other",
   "day": null,
   "amt": 15000,
   "cur": "KRW",
   "per": "person",
   "est": true
  },
  {
   "id": "x3",
   "label": "아침 · 간식 · 음료 (5일)",
   "type": "food",
   "day": null,
   "amt": 7500,
   "cur": "JPY",
   "per": "person",
   "est": true
  },
  {
   "id": "x4",
   "label": "교통카드 충전 여유분",
   "type": "transport",
   "day": null,
   "amt": 2000,
   "cur": "JPY",
   "per": "person",
   "est": true
  }
 ],
 "meta": {
  "author": "Baek",
  "note": "좌표·노선 형상은 근사값, 금액은 est:true면 예상치"
 }
});
