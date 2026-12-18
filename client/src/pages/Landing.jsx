import {
  BookOpen,
  Music2,
  Film,
  Lightbulb,
  Heart,
  ArrowDown,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

function Landing({ onSignup, onLogin }) {
  return (
    <main className="landing-page">
      <nav className="landing-nav">
        <a href="#home" className="landing-brand">
          <BookOpen size={27} />
          <span>
            recall<span>.</span>
          </span>
        </a>

        <div className="landing-nav-links">
          <a href="#how-it-works">The idea</a>
          <button className="landing-login" onClick={onLogin}>
            Log in
          </button>
          <button className="landing-nav-cta" onClick={onSignup}>
            Get started <ArrowUpRight size={16} />
          </button>
        </div>
      </nav>

      <section className="landing-hero" id="home">
        <div className="landing-hero-copy">
          <span className="landing-eyebrow">
            <Sparkles size={14} /> YOUR PERSONAL LITTLE UNIVERSE
          </span>

          <h1>
            Your brain has a lot going on.
            <span> Let's save some of it.</span>
          </h1>

          <p>
            That book someone recommended. That song you can't stop playing.
            That random idea at 2 AM. Give all your favourite discoveries a
            place to live.
          </p>

          <div className="landing-hero-actions">
            <button className="landing-primary" onClick={onSignup}>
              Open your Recall <ArrowUpRight size={18} />
            </button>
            <a href="#how-it-works" className="landing-secondary">
              Take a little look <ArrowDown size={16} />
            </a>
          </div>

          <div className="landing-note">
            <span>✳</span> A little place for everything worth remembering.
          </div>
        </div>

        <div
          className="landing-art"
          aria-label="Illustrated collection of things to remember"
        >
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />

          <div className="art-card art-book">
            <BookOpen size={43} strokeWidth={1.7} />
            <span>one more chapter</span>
          </div>

          <div className="art-card art-music">
            <Music2 size={38} />
            <span>on repeat ♡</span>
          </div>

          <div className="art-card art-film">
            <Film size={39} />
            <span>movie night!</span>
          </div>

          <div className="art-card art-idea">
            <Lightbulb size={37} />
            <span>what if...?</span>
          </div>

          <div className="art-center">
            <div className="art-center-inner">
              <BookOpen size={65} strokeWidth={1.5} />
              <span>recall.</span>
            </div>
          </div>

          <span className="art-star star-one">✳</span>
          <span className="art-star star-two">✦</span>
          <span className="art-star star-three">✧</span>
          <span className="art-heart">
            <Heart size={29} />
          </span>
          <span className="art-caption">little things, kept close.</span>
        </div>

        <span className="landing-side-note">
          COLLECT YOUR CURIOSITY · KEEP YOUR WONDER
        </span>
      </section>

      <section className="landing-marquee" aria-label="Things you can save">
        <div className="marquee-track">
          <span>BOOKS ✳</span>
          <span>SONGS ♡</span>
          <span>BIG IDEAS ✦</span>
          <span>MOVIES ✳</span>
          <span>RANDOM FINDS ♡</span>
          <span>ARTICLES ✦</span>
          <span>BOOKS ✳</span>
          <span>SONGS ♡</span>
          <span>BIG IDEAS ✦</span>
          <span>MOVIES ✳</span>
          <span>RANDOM FINDS ♡</span>
          <span>ARTICLES ✦</span>
        </div>
      </section>

      <section className="landing-about" id="how-it-works">
        <div className="landing-about-heading">
          <span className="landing-eyebrow">SO, WHAT IS RECALL?</span>
          <h2>
            A home for all the things
            <span> you don't want to forget.</span>
          </h2>
          <p>
            Not another to-do list. Not another folder you'll never open. Just
            your own little archive of everything that makes life interesting.
          </p>
        </div>

        <div className="landing-feature-grid">
          <article className="landing-feature feature-peach">
            <span className="feature-number">01 / SAVE</span>
            <BookOpen size={32} />
            <h3>Keep the good stuff.</h3>
            <p>
              Save books, music, films, articles, ideas and all your
              discoveries.
            </p>
            <span className="feature-decoration">♡</span>
          </article>

          <article className="landing-feature feature-lavender">
            <span className="feature-number">02 / ORGANIZE</span>
            <Sparkles size={32} />
            <h3>Your kind of organized.</h3>
            <p>
              Sort everything into categories and find it whenever you need it.
            </p>
            <span className="feature-decoration">✳</span>
          </article>

          <article className="landing-feature feature-green">
            <span className="feature-number">03 / REMEMBER</span>
            <Heart size={32} />
            <h3>Make it yours.</h3>
            <p>
              Keep favourites close, track what you've explored and build your
              own archive.
            </p>
            <span className="feature-decoration">✦</span>
          </article>
        </div>
      </section>

      <section className="landing-final-cta">
        <span className="landing-eyebrow">YOUR LITTLE CORNER IS WAITING</span>
        <h2>Ready to make room for what matters?</h2>
        <p>Start collecting the little things that make you, you.</p>
        <button className="landing-primary" onClick={onSignup}>
          Create your Recall <ArrowUpRight size={18} />
        </button>
        <span className="final-doodle">✳ ♡ ✦</span>
      </section>

      <footer className="landing-footer">
        <span className="landing-brand">
          <BookOpen size={21} /> recall.
        </span>
        <span>A little place for everything worth remembering.</span>
        <button onClick={onLogin}>Already have an account? Log in</button>
      </footer>
    </main>
  );
}

export default Landing;
