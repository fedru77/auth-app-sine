# Auth App

회원가입, 로그인, 프로필 조회를 제공하는 풀스택 인증 예제입니다.  
프론트엔드는 바닐라 HTML/CSS/JavaScript, 백엔드는 Node.js + Express, 데이터베이스는 SQLite를 사용했습니다.  
배포는 Nginx 리버스 프록시와 Docker Compose를 기준으로 구성했고, 실제 도메인 연결 및 HTTPS 적용 절차까지 포함합니다.

## 선택한 스택

- 프론트엔드: HTML / CSS / JavaScript
- 백엔드: Node.js 20 / Express
- 인증: JWT
- DB: SQLite
- 프록시: Nginx
- 배포: Docker Compose

## 요구사항 대응

- 회원가입: `POST /api/signup`
- 로그인: `POST /api/login`
- 로그인 후 프로필 페이지 표시: `GET /api/profile`
- BaaS 미사용: Firebase, Supabase 없이 직접 구현
- Nginx 리버스 프록시 적용
- 실제 도메인 연결 가능하도록 `server_name` 템플릿화
- HTTPS 적용 가능하도록 SSL 인증서 마운트 구조 제공

## 프로젝트 구조

```text
auth-app/
├─ backend/
│  ├─ Dockerfile
│  ├─ package.json
│  └─ server.js
├─ frontend/
│  ├─ app.js
│  ├─ index.html
│  └─ styles.css
├─ nginx/
│  └─ default.conf.template
├─ ssl/
├─ .env.example
├─ .gitignore
└─ docker-compose.yml
```

## 로컬 실행

### 1. 환경변수 준비

`.env.example`을 복사해서 `.env` 파일을 만듭니다.

```env
DOMAIN=example.com
JWT_SECRET=change-this-to-a-long-random-secret
```

### 2. 도메인 설정

실제 서버 배포 시:

- `DOMAIN` 값을 구매한 도메인으로 변경
- DNS A 레코드를 서버 공인 IP로 연결

로컬 테스트만 할 경우에는 다음처럼 실행해도 됩니다.

```env
DOMAIN=localhost
JWT_SECRET=local-dev-secret
```

### 3. 인증서 준비

실서버에서는 `ssl/` 폴더에 다음 파일을 넣습니다.

- `fullchain.pem`
- `privkey.pem`

예시는 Let's Encrypt + Certbot 기준입니다.

### 4. 실행

```bash
docker compose up --build -d
```

### 5. 접속

- 로컬 테스트: `https://localhost`
- 실서버: `https://구매한-도메인`

## API 명세

### 회원가입

`POST /api/signup`

```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "12345678"
}
```

### 로그인

`POST /api/login`

```json
{
  "email": "test@example.com",
  "password": "12345678"
}
```

### 프로필 조회

`GET /api/profile`

헤더:

```text
Authorization: Bearer <token>
```

## 배포 절차

1. 클라우드 서버나 VPS를 준비합니다.
2. 실제 도메인을 구매합니다.
3. 도메인의 DNS A 레코드를 서버 IP에 연결합니다.
4. 서버에서 80, 443 포트를 엽니다.
5. Let's Encrypt로 인증서를 발급받아 `ssl/`에 반영합니다.
6. `.env`에 실제 `DOMAIN`, 강한 `JWT_SECRET`을 넣습니다.
7. `docker compose up --build -d`로 실행합니다.

## 왜 이 스택을 선택했는가

- 바닐라 프론트엔드는 요구사항 범위가 작아서 가장 빠르고 단순합니다.
- Express는 인증 API 구현이 쉽고 자료가 많아 과제 제출용으로 안정적입니다.
- SQLite는 별도 DB 서버 없이도 직접 구현 요건을 충족합니다.
- Nginx는 정적 파일 서빙, `/api` 프록시, HTTP→HTTPS 리다이렉트를 한 번에 처리하기 좋습니다.
- Docker Compose를 쓰면 재현성과 배포 설명이 쉬워집니다.

## 제출 전에 확인할 것

- `JWT_SECRET`을 기본값 그대로 두지 않기
- `DOMAIN`을 실제 구매한 도메인으로 바꾸기
- `ssl/`에 실제 인증서 넣기
- 회원가입, 로그인, 프로필 조회가 정상 동작하는지 확인하기

## 확장 아이디어

- 비밀번호 정책 강화
- 로그아웃 서버 처리
- Refresh Token 도입
- Rate limiting 추가
- SQLite 대신 PostgreSQL로 확장
