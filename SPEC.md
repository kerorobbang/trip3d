# Trip3D 플랫폼 규격 (spec `trip3d/1`)

여행 일정을 **엔진(index.html)** 과 **프로젝트 파일(projects/*.js)** 로 분리한 웹 3D GIS 플래너의 규격이다.
도시가 바뀌어도 엔진은 그대로 두고, 프로젝트 파일 하나만 새로 만들어 끼우면 된다.

---

## 1. 폴더 구조

```
Travel/
├─ index.html                  엔진: 지도 · 일정 · 시간축 · 비용 화면 (수정 불필요)
├─ SPEC.md                     이 문서
├─ schema/
│  └─ trip-project.schema.json 프로젝트 파일 검증용 JSON Schema (draft 2020-12)
└─ projects/
   ├─ registry.js             불러올 프로젝트 id 목록
   ├─ template.js             새 도시 템플릿
   └─ fukuoka-onsen-2027.js    프로젝트 예시
```

- 프로젝트 파일은 `.js` 래퍼 안에 순수 JSON 객체를 넣는다: `TRIP3D.register({ ... });`
  → 브라우저가 `file://` 로 열어도 CORS 제약 없이 로드된다 (JSON `fetch` 는 file:// 에서 차단됨).
- 앱의 "공유 → JSON 내보내기 / 프로젝트 파일(.js)" 은 같은 객체를 그대로 내보낸다. JSON 을 "파일 불러오기"로 넣어도 동일하게 동작한다.

## 2. 새 도시 추가 절차

1. `projects/template.js` 를 복사해 `projects/<id>.js` 로 저장 (예: `osaka-kyoto-2027.js`).
2. 파일 안의 `id` 를 파일명과 같게 바꾸고, `days`, `currency`, `stations`, `stops`, `legs`, `extras` 를 채운다.
3. `projects/registry.js` 의 `TRIP3D.files` 배열에 id 추가.
4. `index.html` 새로고침 → 상단 프로젝트 선택에서 전환.

화면에서 고친 내용은 브라우저 저장소에 프로젝트별로 저장된다(`trip3d:p:<id>`). 원본 파일에 반영하려면 "프로젝트 파일(.js)" 로 내보내 `projects/` 의 파일을 교체한다.

## 3. 좌표 · 시간 규약

| 항목 | 규약 |
|---|---|
| 좌표계 | WGS84 (EPSG:4326), 십진 도 |
| `stops[].lat / lng` | 이름 있는 필드 (순서 혼동 방지) |
| `stations` 값, `legs[].via` 의 좌표 배열 | GeoJSON 순서 `[lng, lat]` |
| 날짜 | `days[]` 에 현지 날짜 `YYYY-MM-DD`, 각 장소는 `day` (0부터 시작하는 인덱스) |
| 시각 | 현지 시각 `HH:MM` (24시간). `arr` 도착, `dep` 출발, `dep ≥ arr` |
| 자정 넘김 | 구간(leg)의 출발 장소가 day *d* 의 마지막, 도착 장소가 day *d+1* 의 첫 장소면 야간 구간으로 처리 (야간 페리, 야간 버스 등) |
| 시간축 범위 | 하루 06:00–24:00 표시 |

## 4. 프로젝트 객체

| 필드 | 형식 | 필수 | 설명 |
|---|---|---|---|
| `spec` | `"trip3d/1"` | ● | 규격 버전 |
| `id` | string `[a-z0-9-]` | ● | 파일명과 동일 |
| `title` | string | ● | 프로젝트 이름 |
| `region` | `{name, country, tz}` | | 표시용 지역명, ISO 3166 국가코드, IANA 시간대 |
| `days` | string[] | ● | 여행 날짜 목록 |
| `party` | integer ≥1 | | 인원 (1인당 비용 × 인원) |
| `currency` | `{local, home, fx, fxNote}` | | ISO 4217 코드. `fx[코드]` = 해당 통화 1단위의 home 통화 가치 |
| `stations` | `{key: [lng,lat]}` | | 노선 경유점(역·항로점) 사전. `legs[].via` 에서 key 로 참조 |
| `stops` | Stop[] | ● | 장소 방문 기록 (같은 숙소를 여러 번 방문하면 각각 기록) |
| `legs` | Leg[] | ● | 연속된 두 장소 사이 이동 |
| `extras` | Extra[] | | 장소/구간에 붙지 않는 비용 (보험, eSIM, 패스 등) |
| `overview` | `{memo, dayTitles[], dayNotes[], done{}}` | | 개요 탭: 여행 메모, 날짜별 제목·메모, 체크리스트 완료 상태(key = `l:from>to`, `s:stopId`, `x:extraId`) |
| `meta` | object | | 자유 메모 |

### Stop

| 필드 | 형식 | 설명 |
|---|---|---|
| `id` | string | 프로젝트 안에서 고유 |
| `day` | integer | `days` 인덱스 |
| `name` | string | 표시 이름 |
| `cat` | enum | `stay` 숙소 · `sight` 관광 · `shop` 쇼핑 · `food` 식당 · `transit` 교통 거점 · `via` 경유지 |
| `lat`, `lng` | number | 위치 |
| `arr`, `dep` | `HH:MM` | 도착 · 출발 |
| `note` | string | 메모 (예약번호, 운영시간 등) |
| `cost` | Cost | 이 장소에서 쓰는 비용 (입장료, 숙박비, 식비) |

### Leg

| 필드 | 형식 | 설명 |
|---|---|---|
| `from`, `to` | stop id | 같은 날 연속된 두 장소, 또는 야간 구간 |
| `mode` | enum | `walk` 도보 · `bus` 버스 · `rail` 지하철·철도 · `taxi` 택시·차량 · `ferry` 페리 · `flight` 항공 |
| `via` | (string \| [lng,lat])[] | `rail`·`ferry` 의 경유점. 문자열은 `stations` key |
| `note` | string | 노선명 · 환승 · 하차역 등 "중간 정보" |
| `cost` | Cost | 운임 |

형상 생성 규칙: `rail`·`ferry` 는 `[from, ...via, to]` 직선 연결, `flight` 는 호(arc) 자동 생성,
`walk`·`bus`·`taxi` 는 OSRM(FOSSGIS) 도로 경로를 받아 캐시하고, 실패하면 직선으로 표시한다.

### Cost

| 필드 | 형식 | 설명 |
|---|---|---|
| `amt` | number ≥0 | 금액 |
| `cur` | ISO 4217 | 통화 (local 또는 home) |
| `per` | `person` \| `group` | 1인당 또는 일행 전체 |
| `est` | boolean | `true` 예상치 / `false` 출처 확인·예약 확정 |
| `type` | enum | 선택. 분류 덮어쓰기: `transport` · `lodging` · `admission` · `food` · `shopping` · `other` (기본값은 `cat` 에서 추정) |
| `src` | string | 금액 출처 |
| `link` | URL | 예약/조회 링크 (없으면 엔진이 검색 링크 생성) |
| `note` | string | 설명 |

### Extra
`Cost` 필드 + `id`, `label`, `type`, `day`(정수 또는 `null` = 여행 전).

## 5. 비용 계산

```
home 금액 = amt × fx[cur] (cur 가 home 이면 1) × (per = person ? party : 1)
```
분류 기본값: `stay→lodging`, `sight→admission`, `food→food`, `shop→shopping`, `transit→transport`, 모든 leg → `transport`.
비용 화면은 총액 · 1인당 · 하루 평균 · 확정 비율, 분류별/일자별 막대, 항목 표(금액·기준·상태 수정, 조회 링크)를 보여준다.

## 6. 표현 규약 (심볼)

| 대상 | 표현 |
|---|---|
| 도보 | 청록 점선 (#0891b2), 어두운 외곽 |
| 버스 | 주황 실선 (#d97706), 흰 외곽 |
| 지하철·철도 | 빨강 굵은 선 + 흰 점선 중앙 (#e11d48), 역 점 |
| 택시·차량 | 검정 실선 (#1f2937) |
| 페리 | 남색 긴 점선 (#1e40af) |
| 항공 | 회색 점선 호 (#475569) |
| 핀 | 분류별 색·아이콘, 그날 순서 번호, 같은 좌표는 하나로 합침 |
| 날짜 | "색: 날짜" 모드에서 D1 #ef4444 · D2 #2563eb · D3 #16a34a · D4 #f59e0b · D5 #a855f7 … |
| 진행 상태 | 지난 구간 50% 투명, 선택하지 않은 날짜 15% |

## 7. 지도 데이터 스택 (API 키 불필요)

| 레이어 | 소스 | 대체 |
|---|---|---|
| 벡터 기본도 + 3D 건물 | OpenFreeMap (liberty, OpenMapTiles 스키마) | OSM 래스터 타일 |
| 위성영상 | Esri World Imagery | – |
| 지형 DEM / 음영기복 | AWS Terrain Tiles (Terrarium 인코딩, z≤15) | 지형 없이 표시 |
| 도로 경로 | FOSSGIS OSRM (routed-foot / routed-car) | 직선 |
| 렌더러 | MapLibre GL JS 5.24.1 | – |

개인 계획용 수준의 호출량을 전제로 한다. 공개 배포 시에는 각 서비스 이용 약관과 출처 표기를 확인하고, 상용 키 기반 소스로 바꾼다.

## 8. 주변 찾기 (추천)

장소 팝업의 "주변 찾기" 또는 상단 "주변 찾기"(지도 중심)로 실행한다. 분류: 식당 · 카페 · 술집 · 숙소 · 관광 · 편의점, 반경 300 m–3 km.

| 소스 | 조건 | 제공 정보 | 정렬 |
|---|---|---|---|
| OpenStreetMap (Overpass API) | 기본, 키 불필요. 결과 7일 캐시 | 이름(한/영/현지), 종류·요리, 영업시간 태그 | 거리순 |
| Google Places API (New) `places:searchNearby` | 사용자가 API 키 입력 시 (브라우저에만 저장) | 평점, 리뷰 수, 가격대, 영업 중 여부, 구글맵 링크 | 추천순 = 평점 × log₁₀(리뷰 수 + 10), 상위 3곳 중 4.0점·50건 이상에 "추천" |
| 구글맵 검색 링크 | 항상 | 구글맵 앱/웹에서 같은 주변 검색 | – |

"+ 일정에 추가" 는 기준 장소의 출발 시각 + 도보 시간으로 도착 시각을 채워 장소 편집 창을 연다. API 키는 프로젝트 파일·공유 링크에 저장하지 않는다.

## 9. 확장 로드맵

1. 정적 호스팅 (Cloudflare Pages 등) → 폰·동행자가 URL로 접근, 공유 링크 활성화
2. Supabase (Postgres + Realtime) → 프로젝트 테이블에 같은 JSON 저장, 동행자 실시간 공동 편집
3. Google Places (장소 검색) · Google Routes (대중교통 경로·소요시간) 연동
4. 항공·숙소 가격 API 연동으로 `est` 금액 자동 갱신
