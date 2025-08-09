# Movix - Movie Discovery App

**Movix**는 최신 영화와 인기 영화를 검색, 탐색하고, 나만의 **Watchlist**를 관리할 수 있는 웹 애플리케이션입니다.  
TMDB API를 기반으로 제작되었으며, 반응형 UI와 직관적인 인터페이스를 제공합니다.

## ✨ 주요 기능

- **최신 영화 탐색**  
  홈 화면에서 현재 개봉 중이거나 인기 있는 최신 영화를 확인할 수 있습니다.  
  OTT 스타일의 섹션 헤더와 `NEW` 배지로 최신 콘텐츠를 강조합니다.

- **영화 검색**  
  상단 검색창에서 영화 제목을 입력해 TMDB API로 실시간 검색.

- **Watchlist (즐겨찾기)**  
  마음에 드는 영화를 Watchlist에 추가/삭제 가능.  
  Watchlist 상태 변경 시 실시간 Toast 알림 제공.

- **About 페이지**  
  앱 소개, 기술 스택, 크레딧 및 제작 의도 소개.

- **반응형 디자인**  
  모바일, 태블릿, 데스크톱에서 최적화된 UI.

## 🛠 기술 스택

- **Frontend:** React + Vite
- **Styling:** CSS (Custom), 반응형 그리드 레이아웃
- **API:** [TMDB API](https://www.themoviedb.org/documentation/api)
- **State Management:** React Hooks (Custom Hook for Watchlist)
- **Icons:** SVG 및 React Components

---

## 📂 프로젝트 구조
src/
 ├── api/
 │    ├── client.js      # API 호출 공통 함수
 │    └── tmdb.js        # TMDB API 관련 함수
 ├── components/
 │    ├── MovieCard.jsx
 │    ├── Header.jsx
 │    ├── Sidebar.jsx
 │    ├── MovixLogo.jsx
 │    └── Toast.jsx
 ├── routes/
 │    ├── Home.jsx
 │    ├── Watchlist.jsx
 │    └── About.jsx
 ├── hooks/
 │    └── useWatchlist.js
 ├── App.jsx
 ├── main.jsx
 └── styles/
      └── main.css

설치 및 실행

1. 패키지 설치
npm install

2. 환경 변수 설정
.env 파일 생성 후 TMDB API Key 입력
VITE_TMDB_KEY=당신의_API_KEY

3. 개발 서버 실행
npm run dev
