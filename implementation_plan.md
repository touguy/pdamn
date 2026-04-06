# PDAM 레거시(Java/JSP) 시스템 현대화 전환 계획

본 문서는 기존 Spring Boot, MyBatis, JSP 기반의 레거시 PDAM 프로젝트를 Next.js(App Router)와 NestJS 기반의 현대적인 분리형(MSA 지향) 아키텍처로 마이그레이션하기 위한 설계 및 구현 계획입니다.

## 아키텍처 비판 및 개선 제안 (Clean Architecture 관점)

기존 시스템의 가장 큰 문제점은 다음과 같습니다.
1. **강한 결합도(Tight Coupling)**: Controller와 Mapper가 DB 쿼리 결과(Map 형태)에 직접 의존하며, 도메인 모델이 부재합니다(JqGrid 등을 위한 UI 의존적 응답).
2. **JSP 종속성 및 세션 관리 한계**: JSP 스크립틀릿(`< %= request.getRemoteUser() % >` 등)이 비즈니스(또는 보안) 로직을 처리하며 프론트엔드와 백엔드의 생명주기가 결합되어 있습니다.
3. **사용자 관리 부재**: 자체적인 User 테이블 없이 Gitea API나 Spring Security의 In-Memory 인증에 의존하고 있어, 확장이 어렵고 세밀한 통제가 불가능합니다.

**💡 개선 모델 제안:**
- **Layered / Clean Architecture 적용**: NestJS를 기반으로 `Controller -> Service -> Repository (TypeORM)` 구조로 책임을 명확히 분리하고, 강타입(TypeScript) 도메인 엔티티를 도입합니다.
- **Stateless & 토큰 기반 인증**: Gitea OAuth2를 통해 로그인하되, Access Token은 보안상 메모리(상태)로 관리하고, Refresh Token은 HttpOnly 쿠키와 DB의 Session 정보로 병행 검증하여 만료/탈취에 대응합니다.
- **RESTful 표준화 및 DTO 도입**: UI 컴포넌트(JqGrid 등)에 의존적인 응답 캡슐화를 제거하고, Request/Response DTO 유효성 검사 패키지(`class-validator`)를 적용한 순수 OpenAPI 규격으로 개편합니다.

---

## 🛑 사용자 검토 및 피드백 필요 (User Review Required)

> [!WARNING]
> 전체 시스템을 재작성하는 규모이므로, 다음의 결정 사항들에 대해 확인이 필요합니다.
> 1. **모노레포 vs 멀티레포 구성**: 현재 제공된 디렉토리에 `frontend/`, `backend/` 두 개의 하위 디렉토리를 생성하여 모노레포 형태로 구성해도 괜찮을까요?
> 2. **기존 코드 삭제 여부**: 기존의 `src`, `build.gradle` 등의 백업/유지가 필요한지, 아니면 전부 덮어써도(삭제) 되는지 알려주시기 바랍니다.
> 3. **ORM 전략 수정**: 기존 `db.ddl`을 보면 `gitapp` 스키마 안에서 함수와 View를 사용합니다. TypeORM에서는 엔티티 기반 생성이 권장되므로, 데이터베이스 함수들(`gitapp.getcode` 등)은 애플리케이션 레벨의 로직으로 올리거나 뷰(ViewEntity)로 풀어내는 방식으로 완화하는 것을 제안합니다. 동의하시나요?

---

## 제안하는 변경 사항 (Proposed Changes)

### 1. Database & TypeORM Entities (PostgreSQL)
기존 MariaDB/PostgreSQL 혼용 형태의 DDL을 완전한 PostgreSQL 객체 지향 엔티티로 변환합니다.

- `User` (신규): `id`, `username`, `gitea_user_id`, `profile_img`, `email`, `role`, `refresh_token`
- `DeployRequest`: 기존 `deploy_request_info` 대체, PR 및 Deploy 상태 관리
- `ApproveLineTemplate`: 기존 결재선 지정 기능 대응
- `ModifyLog`: 변경 이력 관리 (audit log)
- `CodeInfo` & `CodeType`: 상태 코드 관리

### 2. Backend (NestJS)

#### [NEW] `backend/src/auth/`
Gitea OAuth2 기반 인증 구현 (`passport-oauth2` 활용), JWT 발급 로직. 리프레시 토큰은 사용자의 브라우저 HttpOnly 쿠키로 전송되며 백엔드 User/Session 테이블에 해시되어 저장됩니다.

#### [NEW] `backend/src/deploy-request/`
기존 `AsDeployRequestService`, `AsDeployRequestController`, `AsDeployRequestMapper` 코드를 NestJS Service와 TypeORM Repository로 포팅. Business Logic과 DTO 유효성 검증 로직 추가.

#### [NEW] `backend/src/approve-line/`
JSP 내의 jqGrid와 강결합 되어있던 데이터 변환 및 스크립틀릿 로직을 온전한 백엔드 JSON REST API로 분리.

### 3. Frontend (Next.js 14)

#### [NEW] `frontend/src/app/(auth)/login/page.tsx`
아름답게 스타일링된(Tailwind CSS, Glassmorphism 적용) 로그인 페이지 구축, Gitea 서버 연동.

#### [NEW] `frontend/src/app/dashboard/page.tsx`
배포 요청(Deploy Request) 및 결재 현황을 한눈에 볼 수 있는 대시보드 페이지 구현.
- Axios 인스턴스를 통한 API Fetching 및 401/403 에러 발생 시 자동 갱신(Refresh 토큰 사용) 훅 구현.
- jqGrid를 대체할 현대적인 React Table 컴포넌트 개발.

---

## 구현 단계 (Execution Plan)

1. **프로젝트 초기화 (Foundation)**:
   - `frontend` (Next.js) 및 `backend` (NestJS) 프로젝트 의존성 설치 및 생성.
   - 환경 변수(`.env`) 세팅 가이드 작성 (Gitea Client ID/Secret, Database URL 등).
2. **백엔드 구축 (Backend)**:
   - TypeORM 연결 설정 및 Entity 작성 (DB Schema DDL 변환 포함).
   - Gitea OAuth 인증 및 JWT 전략, Exception Filter 구현.
3. **API 개발 (API & Migration)**:
   - 배포 관리 프로세스와 관련된 핵심 서비스(DeployRequest, Code) 개발.
   - Swagger(OpenAPI) 문서 자동 생성 연동 리팩토링.
4. **프론트엔드 개발 (Frontend)**:
   - Tailwind 기반의 디자인 시스템 및 글로벌 스타일링 정의.
   - 로그인 기능, Axios Interceptor 구현.
   - 배포 관리 대시보드 컴포넌트(리스트, 모달 뷰어) 구현.

---

## 확인 계획 (Verification Plan)

### Automated & Manual Tests
- **Backend**: NestJS 서버 구동 후 `http://localhost:3000/api` 접속하여 Swagger UI를 통해 모든 엔드포인트 명세 확인. DB 접속 및 DDL 정상 생성 확인 여부(synchronize를 통한 기초 검증).
- **Frontend**: Next.js 서버 구동 후 `http://localhost:3001`에서 로그인 플로우가 정상적으로 넘어가는지 검증 (Gitea Application 사전 등록 필요 안내). 토큰 발행 후 메모리 보유 및 HttpOnly Cookie 저장 상태 개발자 도구 확인.
