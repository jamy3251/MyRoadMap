# MyRoadMap

AI 기반 맞춤 학습 로드맵 생성 웹 애플리케이션

## 기능

- 목표(취업, 학습 등)를 입력하면 AI가 단계별 학습 로드맵을 자동 생성
- 현재 수준과 목표 기간에 맞춘 맞춤형 커리큘럼
- 단계별 진행률 추적 및 체크리스트
- 추천 학습 리소스 제공

## 기술 스택

- **Frontend:** React + Vite
- **Backend:** Express.js
- **AI:** Claude API (Anthropic)

## 시작하기

### 1. 의존성 설치

```bash
npm run install:all
```

### 2. 환경변수 설정

`.env.example`을 `.env`로 복사하고 Anthropic API 키를 입력하세요:

```bash
cp .env.example .env
```

```
ANTHROPIC_API_KEY=your_api_key_here
```

API 키는 [Anthropic Console](https://console.anthropic.com/)에서 발급받을 수 있습니다.

### 3. 실행

```bash
npm run dev
```

- 프론트엔드: http://localhost:5173
- 백엔드 API: http://localhost:3001

## 프로젝트 구조

```
MyRoadMap/
├── client/              # React 프론트엔드
│   ├── src/
│   │   ├── components/  # React 컴포넌트
│   │   ├── styles/      # CSS 스타일
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── index.html
├── server/              # Express 백엔드
│   └── server.js        # API 서버
├── .env.example         # 환경변수 예시
└── package.json
```
