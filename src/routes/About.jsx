export default function About() {
  return (
    <section className="container about">
      <div className="about-hero">
        <h1>About <span className="grad">Movix</span></h1>
        <p>
          Movix는 TMDB 데이터를 바탕으로 <strong>영화 검색</strong>·<strong>트렌드 탐색</strong>·
          <strong>Watchlist 즐겨찾기</strong>를 빠르게 할 수 있는 경량 웹 앱이에요.
        </p>
      </div>

      <div className="about-cards">
        <article className="about-card">
          <div className="about-emoji">🎬</div>
          <h3>트렌딩</h3>
          <p>주간 인기작을 한눈에. 카드 클릭으로 상세 모달에서 핵심 정보 확인.</p>
        </article>
        <article className="about-card">
          <div className="about-emoji">🔍</div>
          <h3>검색</h3>
          <p>제목 기반 빠른 검색. 반응형 그리드로 결과를 꽉 채워서 보여줘요.</p>
        </article>
        <article className="about-card">
          <div className="about-emoji">⭐</div>
          <h3>Watchlist</h3>
          <p>LocalStorage에 저장·삭제. 토스트 알림으로 상태를 바로 피드백.</p>
        </article>
        <article className="about-card">
          <div className="about-emoji">⚡</div>
          <h3>경량 설계</h3>
          <p>Vite + React + 순수 CSS. 필요한 것만 최소로 구성해 로딩이 빨라요.</p>
        </article>
      </div>

      <div className="about-stack">
        <h2>Tech Stack</h2>
        <ul className="tags">
          <li>React</li><li>Vite</li><li>React Router</li>
          <li>TMDB API</li><li>CSS Grid</li><li>LocalStorage</li>
        </ul>
      </div>

      <div className="about-credits">
        <h2>Credits</h2>
        <p>
          만든이: <strong>주환</strong><br/>
          GitHub: <a href="https://github.com/Hwan4234" target="_blank" rel="noreferrer noopener">github.com/Hwan</a>
        </p>
      </div>

      <p className="about-note">
        ※ 본 사이트는 <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer noopener">TMDB</a> API를 사용합니다.  
        TMDB와 직접적인 제휴/보증 관계는 없습니다.
      </p>
    </section>
  );
}
