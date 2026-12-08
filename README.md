# 🪙 캐시포텐 (CashPoten)

캐시워크 스타일의 **모바일 리워드 웹앱(PWA)**. 걸음 수를 기록하고, 흔들리는 보물상자를 열고, 출석·퀴즈·룰렛·제휴 미션으로 캐시를 모아 기프티콘으로 교환하는 흐름을 담았습니다.

- 공개 주소: **https://cash-poten.vercel.app**
- 스택: Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 3
- 저장: 브라우저 `localStorage` (서버·DB 없음, 회원가입 없음)

## 중요: 데모 모드

- 실제 기프티콘 발송·현금 지급은 **없습니다**. 상점 교환은 쿠폰 번호를 발급해 `내 쿠폰`에 저장하는 데모입니다.
- **구글 애드센스 코드는 넣지 않았습니다.** 리워드/보상 앱에 애드센스를 붙이면 정책 위반으로 계정 정지 위험이 있어, 대신 제휴(추천) 링크로 트래픽을 연결합니다.
  - 쿠팡파트너스: `https://link.coupang.com/a/jKiWqM2DW8`
  - 차이나포텐: `https://china-poten.vercel.app`
- 걸음 수는 휴대폰 만보기와 연동되지 않습니다. `+1,000보` 버튼, 직접 입력, 자동 걷기 시뮬레이터로 기록합니다(1,000보 = 1캐시, 하루 10캐시까지 + 만보 달성 보너스 10캐시).

## 화면

| 탭 | 내용 |
| --- | --- |
| 홈 `/` | 원형 만보기 게이지, 흔들리는 보물상자(하루 100회, +1캐시), 오늘의 미션 바로가기, 제휴 배너 |
| 미션 `/missions` | 7일 출석체크, 오늘의 상식·경제 퀴즈(+10), 행운 룰렛(1일 3회, 최대 +50), 제휴 추천 미션(베베숲 +30 / 차이나포텐 +20) |
| 상점 `/store` | 스타벅스·CU·GS25·배민·메가커피·올리브영 기프티콘 교환, 쿠폰 발급 |
| 내 정보 `/me` | 보유/누적/사용 캐시, 내 쿠폰함, 적립 내역(최근 30건), PWA 설치 가이드, 데모 캐시 충전, 초기화 |
| 안내 `/privacy` | 개인정보 처리 안내 |

## 데모 캐시 충전

상점 교환 흐름을 기다리지 않고 체험할 수 있도록 `내 정보 → 데모 도구 → 데모 캐시 +1,500 충전` 버튼을 두었습니다. 실제 가치가 없는 테스트용 캐시이며, 하루 적립 한도(보물상자 100 + 걸음 20 + 출석/퀴즈/룰렛/제휴 약 200)와는 별개로 동작합니다.

## 개발

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
npm run build      # next build
```

## PWA

- `public/manifest.webmanifest` (standalone, 테마 `#ffb020`)
- `public/sw.js` — 정적 자산 캐시 + 페이지 네트워크 우선
- 아이콘은 `python3 scripts/make-icons.py`로 생성 (`public/icons`)

## 데이터 모델 (localStorage `cashpoten.state.v1`)

```ts
{
  cash, totalEarned, totalSpent,
  steps: { date, count, rewarded, goalBonus },
  treasure: { date, count },
  attendance: { lastDate, streak, dates[] },
  quiz: { date, choice, solved },
  roulette: { date, spins },
  partners: { [missionId]: "YYYY-MM-DD" },
  coupons: [{ id, itemId, title, brand, code, at }],
  history: [{ id, at, amount, title, kind: "earn" | "spend" }],
  nickname, createdAt
}
```

날짜(`YYYY-MM-DD`, 기기 로컬 시간)가 바뀌면 일일 항목(걸음·보물상자·퀴즈·룰렛)이 자동 초기화됩니다.

## 배포

- GitHub `namchul/cash-poten` (public, main) — Vercel GitHub App에 이 저장소만 추가 승인되어 있어 main 푸시 시 자동 재배포됩니다.
- Vercel 프로젝트 `namchul/cash-poten` (Hobby, Production: https://cash-poten.vercel.app)
- 이 작업 환경의 `gh`/`git push`는 GitHub 연결이 끊겨 있어 REST API(`projects/china-poten-deploy/push_github.py`)로 업로드했습니다.
