/* 새 도시 템플릿 · 복사 → id/파일명 변경 → registry.js 에 등록 */
TRIP3D.register({
 "spec": "trip3d/1",
 "id": "city-yyyy",
 "title": "도시 n박 n일",
 "region": {
  "name": "도시",
  "country": "XX",
  "tz": "Area/City"
 },
 "days": [
  "2027-01-01",
  "2027-01-02"
 ],
 "party": 2,
 "currency": {
  "local": "JPY",
  "home": "KRW",
  "fx": {
   "JPY": 8.47
  }
 },
 "stations": {
  "stA": [
   0.0,
   0.0
  ],
  "stB": [
   0.0,
   0.0
  ]
 },
 "stops": [
  {
   "id": "s1",
   "day": 0,
   "name": "공항",
   "cat": "transit",
   "lat": 0.0,
   "lng": 0.0,
   "arr": "10:00",
   "dep": "10:30",
   "note": ""
  },
  {
   "id": "s2",
   "day": 0,
   "name": "숙소",
   "cat": "stay",
   "lat": 0.0,
   "lng": 0.0,
   "arr": "11:30",
   "dep": "11:30",
   "note": "",
   "cost": {
    "amt": 0,
    "cur": "JPY",
    "per": "group",
    "est": true
   }
  }
 ],
 "legs": [
  {
   "from": "s1",
   "to": "s2",
   "mode": "rail",
   "via": [
    "stA",
    "stB"
   ],
   "note": "노선명",
   "cost": {
    "amt": 0,
    "cur": "JPY",
    "per": "person",
    "est": true
   }
  }
 ],
 "extras": []
});
