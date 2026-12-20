import {
  BookOpen,
  Music2,
  Film,
  Lightbulb,
  Heart,
  ArrowDown,
  Sparkles,
  ArrowUpRight,
  LayoutDashboard,
  Library,
  Tags,
} from "lucide-react";

import useScrollReveal from "../hooks/useScrollReveal";

function Landing({ onSignup, onLogin }) {
  useScrollReveal();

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

      {/* ABOUT SECTION */}
      <section className="landing-about reveal" id="how-it-works">
        <div className="landing-about-heading reveal">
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
          <article className="landing-feature feature-peach reveal reveal-delay-1">
            <span className="feature-number">01 / SAVE</span>
            <BookOpen size={32} />
            <h3>Keep the good stuff.</h3>
            <p>
              Save books, music, films, articles, ideas and all your
              discoveries.
            </p>
            <span className="feature-decoration">♡</span>
          </article>

          <article className="landing-feature feature-lavender reveal reveal-delay-2">
            <span className="feature-number">02 / ORGANIZE</span>
            <Sparkles size={32} />
            <h3>Your kind of organized.</h3>
            <p>
              Sort everything into categories and find it whenever you need it.
            </p>
            <span className="feature-decoration">✳</span>
          </article>

          <article className="landing-feature feature-green reveal reveal-delay-3">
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

      {/* FINAL CTA */}
      <section className="landing-final-cta reveal">
        <span className="landing-eyebrow">YOUR LITTLE CORNER IS WAITING</span>
        <h2>Ready to make room for what matters?</h2>
        <p>Start collecting the little things that make you, you.</p>
        <button className="landing-primary" onClick={onSignup}>
          Create your Recall <ArrowUpRight size={18} />
        </button>
        <span className="final-doodle">✳ ♡ ✦</span>
      </section>

      {/* PRODUCT PREVIEW */}
      <section className="landing-product-preview reveal">
        <div className="preview-heading reveal">
          <span className="landing-eyebrow">
            <Sparkles size={15} /> A PEEK INSIDE YOUR WORLD
          </span>

          <h2>
            Meet your new favourite
            <span> little corner.</span>
          </h2>

          <p>Everything you love, collected in one happy little place.</p>
        </div>

        <div className="preview-window reveal reveal-delay-1">
          <div className="preview-window-top">
            <div className="preview-window-brand">
              <BookOpen size={20} />
              <strong>recall.</strong>
            </div>

            <div className="preview-window-dots">
              <span />
              <span />
              <span />
            </div>

            <span className="preview-window-label">YOUR PERSONAL SPACE ♡</span>
          </div>

          <div className="preview-app">
            <aside className="preview-sidebar">
              <span className="preview-sidebar-title">YOUR SPACE</span>

              <div className="preview-nav active">
                <LayoutDashboard size={15} /> Dashboard
              </div>
              <div className="preview-nav">
                <Library size={15} /> My Library
              </div>
              <div className="preview-nav">
                <Heart size={15} /> Favourites
              </div>
              <div className="preview-nav">
                <Tags size={15} /> Categories
              </div>

              <div className="preview-sidebar-note">
                A little place for everything worth remembering. ♡
              </div>
            </aside>

            <div className="preview-main">
              <div className="preview-main-header">
                <div>
                  <span>YOUR PERSONAL ARCHIVE</span>
                  <h3>Make room for what matters.</h3>
                </div>
                <button type="button" className="preview-add">
                  + Add new
                </button>
              </div>

              <div className="preview-welcome">
                <div>
                  <span>A LITTLE CORNER OF YOUR WORLD ✳</span>
                  <h3>Your mind is full of wonderful things.</h3>
                  <p>Give your favourite discoveries a home.</p>
                </div>
                <span className="preview-welcome-doodle">✳ ♡ ✦</span>
              </div>

              <div className="preview-stats">
                <div className="preview-stat peach">
                  <span>Everything saved</span>
                  <strong>24</strong>
                  <small>Your growing collection</small>
                </div>
                <div className="preview-stat lavender">
                  <span>Completed</span>
                  <strong>12</strong>
                  <small>Things you've explored</small>
                </div>
                <div className="preview-stat green">
                  <span>Favourites</span>
                  <strong>8</strong>
                  <small>Close to your heart ♡</small>
                </div>
              </div>

              <div className="preview-collection-heading">
                <h3>Recently remembered</h3>
                <span>VIEW ALL ↗</span>
              </div>

              <div className="preview-memory-grid">
                <div className="preview-memory memory-peach">
                  <span className="preview-memory-icon">📚</span>
                  <small>BOOK</small>
                  <strong>The Creative Act</strong>
                  <span>Want to read</span>
                </div>

                <div className="preview-memory memory-lavender">
                  <span className="preview-memory-icon">🎵</span>
                  <small>MUSIC</small>
                  <strong>Favourite melodies</strong>
                  <span>Completed</span>
                </div>

                <div className="preview-memory memory-green">
                  <span className="preview-memory-icon">💡</span>
                  <small>IDEA</small>
                  <strong>That 2 AM thought</strong>
                  <span>In progress</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <span className="preview-handwritten">
          looks like home, doesn't it? ♡
        </span>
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
