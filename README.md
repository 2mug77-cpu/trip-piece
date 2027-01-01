# 여행 한 조각 · Trip Piece

> 가볍게 떠나, 깊게 쉬고 오는 일본·동남아 여행 노트

일본·태국·베트남 여행의 **숙소 동네, 공항 이동, 계절과 준비물**을 정리한 정적 여행 가이드 사이트입니다.
GitHub Pages(`main` 브랜치 `/` 루트)로 배포하며, 빌드 도구 없이 HTML·CSS·JS만으로 동작합니다.

- 라이브 주소: https://2mug77-cpu.github.io/trip-piece/
- 저장소: https://github.com/2mug77-cpu/trip-piece

## 페이지 구성

| 경로 | 설명 |
| --- | --- |
| `index.html` | 히어로 배너, 국가 필터(전체·일본·태국·베트남), 가이드 카드 3편, 예약 준비 5가지, 편집 원칙 |
| `posts/japan-guide.html` | 도쿄·오사카·교토 3박 4일 숙소 지역 비교 & 첫 여행 준비 체크리스트 |
| `posts/thailand-guide.html` | 방콕·치앙마이 4박 5일 숙소 동네 가이드 & 공항 이동·투어 정리 |
| `posts/vietnam-guide.html` | 다낭·나트랑·푸꾸옥 3박 4일 비교 — 누구에게 어디가 맞을까? |
| `links.html` | 인스타그램 프로필용 링크 모음 — 다낭 숙소 비교 가이드, 여행 준비물(쿠팡 파트너스), 국가별 여행 가이드 바로가기 |
| `about.html` | 블로그 소개와 편집 기준 |
| `disclosure.html` | 제휴 마케팅 고지 (한국어 + English Disclosure) |
| `privacy.html` | 개인정보처리방침 (한국어 + English Summary) |
| `404.html` | GitHub Pages 사용자 지정 404 페이지 |
| `sitemap.xml`, `robots.txt` | 검색엔진 색인용 |
| `assets/style.css` | 디자인 시스템 (색상·타이포·레이아웃·반응형) |
| `assets/site.js` | 국가 필터 (의존성 없음) |
| `assets/images/*.jpg` | 에디토리얼 여행 커버 이미지 4종 (hero, japan, thailand, vietnam) |
| `assets/favicon.svg` | 파비콘 |
| `config/travelpayouts-slots.json` | 제휴 링크 슬롯 목록과 Travelpayouts 연동 상태·교체 절차 |

## 디자인 토큰

| 역할 | 색상 |
| --- | --- |
| 배경 | `#FAF8F4` |
| 카드 | `#FFFFFF` |
| 메인 포인트 (딥 오션 틸) | `#134E4A` |
| 서브 포인트 (웜 테라코타) | `#C2410C` |
| 본문 텍스트 | `#1C1917` / `#57534E` |
| 폰트 | Pretendard (jsDelivr CDN, 시스템 폰트 폴백) |

모바일·데스크톱 반응형이며, 키보드 포커스 스타일과 `prefers-reduced-motion`을 지원합니다.

## 제휴 링크(Travelpayouts) 연동 구조

모든 제휴 CTA 버튼은 다음 형태를 갖춥니다.

```html
<a class="btn btn-aff btn-block"
   href="https://klook.tpk.lu/vyH8xMTx"
   target="_blank"
   rel="sponsored noopener noreferrer"
   data-tp-partner="klook"
   data-tp-slot="index-prep-klook">클룩에서 투어·티켓 보기 ↗</a>
```

- `data-tp-partner`: `agoda` · `klook` · `tripcom` · `esim`
- `data-tp-slot`: 페이지별 · 버튼별 고유 ID (총 16개)
- **적용 현황 (2026-12-26)**: Travelpayouts(marker `830019`, trs `625280`)에서 발급받은 제휴 링크를 **Klook · Airalo(eSIM) 슬롯 8개**에 적용했습니다(`rel="sponsored noopener noreferrer"`). **Agoda · Trip.com 슬롯 8개**는 트래픽 조건(최근 3개월 월 방문자 1,000명 이상) 미충족으로 제휴 승인 전이며, 각 브랜드 공식 홈페이지로 연결됩니다.
- 슬롯별 상태·링크·subID와 교체 절차는 [`config/travelpayouts-slots.json`](config/travelpayouts-slots.json)에 정리되어 있습니다.
- 4개 주요 페이지(`index.html`, `posts/*.html`)에는 Travelpayouts Drive 스크립트(`https://tpembars.com/NjI1Mjgw.js?t=625280`)가 설치되어 있습니다.

## 로컬 미리보기

```bash
# 저장소 루트에서
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000/ 열기
```

## 정보 정확성 원칙

- 숙소 지역·공항 이동·계절·입국 제도는 공개된 공식 자료를 바탕으로 정리했습니다.
- 변동되는 **가격·요금표·환율**은 단정해 적지 않고, 예약 페이지에서 최신 요금을 확인하도록 안내합니다.
- 운영 정보는 바뀔 수 있으므로 각 글 하단에 기준 시점(2026년 12월)을 표시합니다.

## 개인정보 · 브랜드 원칙

- 사이트에는 운영자의 실명, 개인 이메일, 연락처를 공개하지 않습니다.
- 회원가입·댓글·문의 양식 등 개인정보 입력 기능을 두지 않습니다.
- 제휴 마케팅 고지 문구:

> ※ 본 페이지에는 제휴 마케팅 링크 안내가 포함될 수 있으며, 예약 발생 시 일정액의 수수료를 제공받을 수 있습니다.

## 라이선스

콘텐츠와 이미지의 권리는 여행 한 조각 · Trip Piece에 있습니다.
