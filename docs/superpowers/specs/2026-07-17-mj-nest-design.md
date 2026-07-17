# MJ Nest — 부부 자산관리 앱 설계

## 개요

신혼부부(민식 + 지은)가 함께 자산을 기록하고 관리하기 위한 웹 앱. 현금/예적금, 주식/펀드/ETF, 부동산/실물자산을 수동으로 입력하고, 순자산 대시보드와 시간에 따른 자산 변화 추이를 확인하며, 각 자산이 누구 소유인지(또는 공동 소유인지) 구분해서 볼 수 있다.

## 범위 (MVP)

- 자산 목록/입력 관리 (CRUD)
- 순자산(총자산) 대시보드
- 시간에 따른 자산 변화 추이 차트
- 구성원별(민식/지은) 자산 구분

**범위 밖 (추후 단계)**: 은행/증권사 API 자동 연동(오픈뱅킹, CODEF 등 데이터 연동 서비스), 예산/지출 관리, 다중 통화 환율 자동 변환.

## 사용자

- 민식, 지은 2인. 각자 개별 계정으로 로그인.
- 역할 구분 없음 — 로그인한 두 사람 모두 모든 자산 데이터를 읽고 쓸 수 있는 단일 공유 공간.

## 아키텍처

- **프론트엔드/백엔드**: Next.js 14+ (App Router, TypeScript), Vercel에 배포
- **DB/인증**: Supabase (Postgres + Auth + Row Level Security)
  - 인증: 이메일/비밀번호
  - RLS: 로그인한 사용자(=profiles에 존재하는 두 사람)만 자산 데이터 read/write 가능
- **차트**: Recharts
- **폼 검증**: zod (클라이언트/서버 공유 스키마)

Supabase를 선택한 이유: Postgres(관계형 DB)로 카테고리별/구성원별 집계나 시간에 따른 순자산 추이 같은 쿼리를 SQL로 자연스럽게 처리할 수 있고, 인증과 보안(RLS)이 번들로 제공되어 2인용 소규모 프로젝트에 개발 비용 대비 가장 효율적이다. 무료 티어로 충분히 커버된다.

## 데이터 모델

```
profiles
  id (uuid, = auth.users.id)
  display_name
  created_at

assets
  id (uuid)
  owner_id -> profiles.id
  category (enum: cash, savings, stock, real_estate, other)
  name
  current_value (numeric)
  currency (default 'KRW')
  notes
  created_at
  updated_at

asset_value_history
  id (uuid)
  asset_id -> assets.id
  value (numeric)
  recorded_at (timestamptz)
```

- `category`는 별도 테이블이 아닌 enum으로 단순화한다 (MVP에서 카테고리 커스터마이징은 불필요).
- 자산 값을 수정할 때마다 `asset_value_history`에 변경 이전 값과 시각을 기록한다. 이 히스토리를 근거로 "시간에 따른 순자산 추이" 차트를 만든다 — 별도의 배치 스냅샷 작업 없이 값 변경 이벤트만으로 추이를 재구성한다.

## 페이지 구성

- `/login` — Supabase Auth (이메일/비밀번호)
- `/dashboard` — 순자산 대시보드: 총 자산, 카테고리별 비중(파이차트), 구성원별 비중
- `/assets` — 자산 목록 (테이블), 구성원별/카테고리별 필터
- `/assets/[id]` — 자산 상세: 값 수정, 해당 자산의 값 변화 히스토리
- `/trends` — 전체 순자산 추이 라인차트, 기간 선택, 구성원/카테고리 필터

## 데이터 흐름

- 서버 컴포넌트에서 Supabase 서버 클라이언트로 직접 쿼리 (초기 로드는 SSR)
- 자산 값 수정은 Server Action으로 처리: `assets` 업데이트와 `asset_value_history` insert를 하나의 트랜잭션으로 처리
- 대시보드/추이 차트는 Postgres 집계 쿼리(SUM, GROUP BY category/owner, 날짜별 최신값)로 서버에서 계산 후 클라이언트에 내려줌
- 클라이언트 상태 관리는 최소화한다 — 별도 상태관리 라이브러리 도입 없이 서버 컴포넌트 + Server Action 재검증(`revalidatePath`)으로 충분

## 에러 처리

- 인증되지 않은 사용자가 `/dashboard`, `/assets` 등에 접근하면 미들웨어에서 세션을 확인해 `/login`으로 리다이렉트한다.
- 자산 값 수정 실패 시 Server Action에서 에러를 반환하고 폼에 인라인 에러 메시지를 표시한다. DB 작업은 트랜잭션으로 처리해 부분 반영을 방지한다.
- 숫자 입력값 검증(음수 불가, 빈 값 불가)은 클라이언트와 서버 양쪽에서 동일한 zod 스키마로 확인한다.
- Supabase 연결 실패 등 예기치 못한 에러는 Next.js 에러 바운더리(`error.tsx`)로 잡아 재시도를 안내한다.

## 테스트

2인용 소규모 프로젝트이므로 풀 커버리지보다 핵심 로직 위주로 검증한다.

- 순자산/카테고리별 집계 계산 함수 단위 테스트 (Vitest)
- Server Action(자산 값 수정 시 history 기록 포함) 통합 테스트
- E2E는 생략하고, 주요 플로우(로그인 → 자산 등록 → 대시보드 확인)는 수동으로 확인한다
