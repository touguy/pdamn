# PDAM 모던 아키텍처 마이그레이션 결과 요약

사용자님의 요청에 따라, 로컬 도커 및 DB 환경 없이 전체 코드 구조(Backend & Frontend)의 마이그레이션 뼈대와 실질적인 기능 로직 생성을 완료했습니다. 

## 📁 1. 백엔드 (Backend - NestJS) 수정 내역

기존 `db.ddl`의 스키마와 레거시 로직을 바탕으로 다음과 같은 파일들이 신규 생성/수정 되었습니다.

```text
backend/src/
├── main.ts                                      # (수정) 글로벌 예외 필터, 유효성 파이프라인, Swagger 설정 연동
├── app.module.ts                                # (수정) DB 연결 및 분리된 단위 모듈(Auth, Deploy, ApproveLine) 의존성 주입
├── config/
│   └── database.config.ts                       # (신규) 클래스 형태의 TypeORM Postgres 설정 파일
├── common/filters/
│   └── http-exception.filter.ts                 # (신규) 전역 에러 핸들링 필터
├── entities/                                    # (신규) db.ddl DDL을 매핑한 TypeORM 도메인 엔티티
│   ├── approve-line-template.entity.ts
│   ├── code-info.entity.ts
│   ├── code-type.entity.ts
│   ├── deploy-request.entity.ts
│   ├── modify-log.entity.ts
│   └── user.entity.ts
├── auth/                                        # (신규) 인증 코어
│   ├── auth.module.ts, auth.controller.ts, auth.service.ts
│   └── strategies/
│       ├── gitea.strategy.ts                    # (신규) passport-oauth2 기반 Gitea 로그인 콜백 로직
│       └── jwt.strategy.ts                      # (신규) Access Token 검증
├── deploy-request/                              # (신규) 배포 요청 시스템
│   ├── deploy-request.module.ts, .controller.ts, .service.ts
│   └── dto/create-deploy-request.dto.ts         # (신규) Swagger 설명과 유효성 검증 포팅
└── approve-line/
    └── approve-line.module.ts                   # (신규) 결재 라인 모듈 뼈대
```

## 📁 2. 프론트엔드 (Frontend - Next.js) 수정 내역

최신 Next.js App Router 아키텍처를 기반으로 시각적이고 동적인 느낌(Glassmorphism)을 주는 파일들이 신규 생성/수정 되었습니다.

```text
frontend/src/
├── lib/
│   └── axios.ts                                 # (신규) 401 발생 시 HttpOnly 쿠키 기반 /auth/refresh 토큰 자동 갱신 인터셉터
├── components/
│   └── DeployRequestModal.tsx                   # (신규) 배포 요청을 위한 모던 폼 모달
├── app/
│   ├── globals.css                              # (수정) Tailwind v4 테마 변수, 유틸클래스(.glass-panel) 및 트랜지션 애니메이션 정의
│   ├── layout.tsx                               # (수정) 글로벌 Inter 폰트 설정 및 다크모드 대응 배경색상 설정
│   ├── login/
│   │   ├── page.tsx                             # (신규) Gitea OAuth로 라우팅하는 미려한 로그인 대문 화면
│   │   └── callback/page.tsx                    # (신규) 로그인 완료 후 토큰을 localStorage에 임시 저장하고 대시보드로 브릿지하는 화면
│   └── dashboard/
│       ├── layout.tsx                           # (신규) 상단 프로필 헤더 및 로그아웃 버튼이 포함된 공통 레이아웃
│       └── page.tsx                             # (신규) Deploy Request 관리 및 필터를 볼 수 있는 메인 Mock Table 화면
```

## 💡 주요 구현 포인트 요약

- **모든 엔티티 분리**: 이전 방식의 Map 반환과 다르게 강력한 타입 세이프티를 보장합니다.
- **쿠키 기반 자동 갱신(Auth)**: JWT Access Token을 메모리에 두고, 보안성이 높은 HttpOnly 리프레시 토큰을 이용해 프론트 인스턴스에서 조용히 토큰 갱신 처리를 구현했습니다.
- **Tailwind v4 디자인 체계**: `globals.css`에서 `:root` 대신 최신 Next.js의 테마 문법을 결합하여 강력한 Glassmorphism 카드 인터페이스를 만들었습니다.
- **API 미연동 모의 디자인**: 아직 DB가 작동하지 않는 상황을 고려해 `dashboard/page.tsx` 내부에서는 API 호출 실패 시 Mock 데이터를 기본으로 보여주도록 폴백을 설정했습니다.

> [!NOTE]
> 이제 컨테이너(Docker)와 Gitea, DB 연동이 준비되면 즉각적으로 통신 점검을 시작할 수 있는 상태입니다!
