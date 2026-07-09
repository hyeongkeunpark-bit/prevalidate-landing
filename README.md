# prevalidate-landing

> **prevalidate** 플러그인의 랜딩 베이스 — [astrodeck](https://github.com/holger1411/astrodeck)(MIT) 포크를 **검증용으로 슬림화 + 신청 폼 내장**.

## 무엇이 다른가 (vanilla astrodeck 대비)
- **슬림화**: 랜딩 3종(`templates/startup·saas·portfolio`)과 공용 컴포넌트만 남김. blog·docs·login·changelog·content·sections·pages 등 제거 → 빌드 빠름.
- **신청 폼 내장**: `Signup.astro` — 모든 CTA("신청하기")가 `#signup` 폼으로 연결. 이름·연락처·메모 수집.
- **구글시트 연동**: 폼 제출 → 내 구글시트에 행 추가 → 그 시트가 신청자 **리스트/대시보드**. (`google-sheet/`)

## 쓰는 법
```bash
npm install
cp .env.example .env      # PUBLIC_SIGNUP_ENDPOINT 채우기 (아래)
npm run build && npm run preview
# 랜딩: http://localhost:4321/templates/{startup|saas|portfolio}/
```
보통은 직접 쓰기보다 **`prevalidate` 플러그인의 `/landing` 스킬**이 이 레포를 클론해서 데이터·브랜딩·엔드포인트를 채워 줍니다.

## 신청자 받기 (구글시트)
`google-sheet/SETUP.md` 참고 — 구글시트 + Apps Script 붙여넣기 + 웹앱 배포 → URL을 `.env` 의 `PUBLIC_SIGNUP_ENDPOINT` 에.
- 미설정이어도 폼은 동작(감사 메시지)하되 저장은 안 됨.
- 폼은 `mode:'no-cors'` POST라 서버·비밀키 불필요.

## 랜딩 3종
| 경로 | 룩 | 언제 |
|---|---|---|
| `/templates/startup/` | Startup/Product Launch | 신규 검증용(경쟁비교·얼리어답터) — 기본 |
| `/templates/saas/` | SaaS | 구독·가격 티어 중심 |
| `/templates/portfolio/` | Agency | 서비스·에이전시 |

## 라이선스
[MIT](LICENSE). astrodeck(© holger1411, MIT)에서 파생 — 원본 라이선스·저작권 유지.
