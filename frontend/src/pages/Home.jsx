import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="eyebrow">MediaWatch</div>
        <h1 className="hero-title">Understand the language behind the news.</h1>
        <p className="hero-copy">
          Paste an article, post, or headline. MediaWatch points out emotional
          wording and framing to help you read it more carefully.
        </p>
        <button className="button-primary" onClick={() => navigate("/analyze")}>
          Analyze a text
        </button>
      </section>
    </main>
  );
}
