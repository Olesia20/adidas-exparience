import "./HomePage.css";

function HomePage() {
  return (
    <main className="homepage">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">ADIDAS ORIGINAL CAMPAIGN</p>

          <h1>
            STYLE
            <br />
            REFRESH SALE
          </h1>

          <p className="hero-description">A fresh start. A new perspective.</p>

          <a href="#" className="hero-button">
            SHOP NOW
          </a>
        </div>

        <div className="hero-pagination">
          <span className="active">01</span>
          <span>02</span>
          <span>03</span>
          <span>04</span>
        </div>

        <p className="hero-category">STYLE REFRESH</p>
      </section>
    </main>
  );
}

export default HomePage;
