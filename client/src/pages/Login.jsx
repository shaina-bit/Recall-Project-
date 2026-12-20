import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { BookOpen, ArrowRight, Sparkles } from "lucide-react";

function Login({ onSwitch, onSuccess }) {
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await login({ email, password });
      onSuccess();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to log in. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <section className="auth-art-panel">
          <button
            type="button"
            className="auth-brand"
            onClick={() => window.location.reload()}
            aria-label="Recall home"
          >
            <BookOpen size={29} />
            <span>
              recall<span className="brand-dot">.</span>
            </span>
          </button>

          <div className="auth-art-content">
            <span className="auth-eyebrow">
              <Sparkles size={15} /> YOUR LITTLE WORLD
            </span>

            <h1>
              Good things
              <br />
              are worth
              <br />
              <em>remembering.</em>
            </h1>

            <p>
              Your favourite discoveries, little obsessions and brilliant ideas
              are right where you left them.
            </p>

            <div className="auth-illustration">
              <div className="auth-sticker sticker-one">
                <BookOpen size={34} />
                <span>one more chapter</span>
              </div>

              <div className="auth-sticker sticker-two">
                <span>♡</span>
                <small>your favourites</small>
              </div>

              <div className="auth-circle">
                <BookOpen size={54} />
                <strong>recall.</strong>
              </div>

              <span className="auth-sparkle">✳</span>
              <span className="auth-heart">♡</span>
            </div>
          </div>

          <p className="auth-panel-footer">MADE OF LITTLE THINGS ♡</p>
        </section>

        <section className="auth-form-panel">
          <div className="auth-form-top">
            <span>ALREADY HAVE A LITTLE SPACE HERE?</span>
            <button type="button" onClick={onSwitch}>
              Create account <ArrowRight size={15} />
            </button>
          </div>

          <div className="auth-form-content">
            <span className="auth-eyebrow">WELCOME BACK ✦</span>
            <h2>Pick up where you left off.</h2>
            <p className="auth-description">
              Your little universe is waiting for you.
            </p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />

              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              {error && (
                <p className="auth-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? "Logging in..." : "Let's go back"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <p className="auth-switch">
              New to Recall?{" "}
              <button type="button" onClick={onSwitch}>
                Create your own space.
              </button>
            </p>
          </div>

          <span className="auth-bottom-note">
            A LITTLE PLACE FOR EVERYTHING WORTH REMEMBERING.
          </span>
        </section>
      </div>
    </main>
  );
}

export default Login;
