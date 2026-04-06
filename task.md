# 마이그레이션 작업 목록

## 초기화 (Foundation)
- [x] 기존 소스 코드 보관/삭제 정리 (`src`, `build.gradle` 등)
- [x] Backend (NestJS) 프로젝트 생성
- [x] Frontend (Next.js) 프로젝트 생성
- [x] 전역 환경변수 (.env) 및 기본 구성

## Backend (NestJS, PostgreSQL)
- [x] PostgreSQL 기반 신규 Entity 설계 및 생성 (`User`, `DeployRequest`, `ApproveLineTemplate`, `CodeType` 등)
- [x] TypeORM 연결 및 연동 설정 (app.module.ts)
- [x] Passport, OAuth2(Gitea 전략) 및 JWT 발급/검증 (HttpOnly Cookie, Session DB 기반) 구조 구현
- [x] 예외 필터(Exception Filter), ValidationPipe 글로벌 적용
- [x] Swagger API 문서화 설정
- [x] DeployRequest 비즈니스 로직(Service/Controller) 포팅

## Frontend (Next.js)
- [x] TailwindCSS 전역 스타일, 디자인 시스템 적용
- [x] Axios Interceptor (액세스 토큰, HTTPOnly 쿠키 기반 인증 리프레시 구현)
- [x] Gitea 기반 로그인 플로우 및 화면 UI 디자인 구현
- [x] 대시보드 메인 화면 구현 (배포 요청 데이터 연동 테이블 모의 뷰)
- [x] 모달 컴포넌트 개발 (결재선 지정 및 배포 상세 모달)
