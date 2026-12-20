import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { BookOpen, ArrowRight, Sparkles } from "lucide-react";

function Signup({ onSwitch, onSuccess }) {
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      await signup({ name, email, password });
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create your account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-shell">
        <section className="auth-art-panel signup-art">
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
              <Sparkles size={15} /> A SPACE THAT'S ALL YOURS
            </span>

            <h1>
              A little
              <br />
              space for
              <br />
              <em>big thoughts.</em>
            </h1>

            <p>
              Start collecting the books, songs, ideas and discoveries that make
              your world yours.
            </p>

            <div className="auth-illustration">
              <div className="auth-sticker sticker-one">
                <span>✦</span>
                <small>new beginnings</small>
              </div>

              <div className="auth-sticker sticker-two">
                <BookOpen size={31} />
                <small>made for you</small>
              </div>

              <div className="auth-circle">
                <Sparkles size={48} />
                <strong>your world.</strong>
              </div>

              <span className="auth-sparkle">✳</span>
              <span className="auth-heart">♡</span>
            </div>
          </div>

          <p className="auth-panel-footer">MADE OF LITTLE THINGS ♡</p>
        </section>

        <section className="auth-form-panel">
          <div className="auth-form-top">
            <span>ALREADY PART OF RECALL?</span>
            <button type="button" onClick={onSwitch}>
              Log in <ArrowRight size={15} />
            </button>
          </div>

          <div className="auth-form-content">
            <span className="auth-eyebrow">LET'S MAKE IT YOURS ✦</span>
            <h2>Create your little universe.</h2>
            <p className="auth-description">
              A home for everything worth remembering.
            </p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="signup-name">What should we call you?</label>
              <input
                id="signup-name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                minLength={2}
                maxLength={50}
                autoComplete="name"
                required
              />

              <label htmlFor="signup-email">Email address</label>
              <input
                id="signup-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />

              <label htmlFor="signup-password">Create a password</label>
              <input
                id="signup-password"
                type="password"
                placeholder="At least 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                maxLength={72}
                autoComplete="new-password"
                required
              />

              {error && (
                <p className="auth-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="auth-submit" disabled={loading}>
                {loading ? "Creating your space..." : "Create my space"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <p className="auth-switch">
              Already have an account?{" "}
              <button type="button" onClick={onSwitch}>
                Log in.
              </button>
            </p>
          </div>

          <span className="auth-bottom-note">
            YOUR MEMORIES. YOUR LITTLE UNIVERSE.
          </span>
        </section>
      </div>
    </main>
  );
}

export default Signup;
