import { useEffect, useMemo, useState } from "react";
import {
  BarChart3,
  Check,
  Clipboard,
  ExternalLink,
  Link2,
  LogIn,
  LogOut,
  Plus,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { api } from "./api";

function navigate(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function Brand({ compact = false, link = true }) {
  const content = (
    <>
      <div className="brand-mark">
        <Link2 size={17} strokeWidth={2.5} />
      </div>

      <div className="brand-text">
        <span className="brand-name">ShortURL</span>
        {!compact && (
          <span className="brand-tagline">
            Simple links. Clear analytics.
          </span>
        )}
      </div>
    </>
  );

  if (link) {
    return (
      <button className="brand brand-button" onClick={() => navigate("/")}>
        {content}
      </button>
    );
  }

  return <div className="brand">{content}</div>;
}

/* =========================
   HOME
========================= */

function Home() {
  return (
    <div className="home-page">
      <header className="site-header">
        <div className="site-header-inner">
          <Brand />

          <nav className="site-nav">
            <button onClick={() => navigate("/login")}>Sign in</button>

            <button
              className="nav-signup"
              onClick={() => navigate("/register")}
            >
              Create account
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section className="home-hero">
          <div className="home-hero-content">
            <div className="home-label">
              <Link2 size={14} />
              SIMPLE LINK MANAGEMENT
            </div>

            <h1>
              Short links.
              <br />
              <span>Clear results.</span>
            </h1>

            <p className="home-description">
              Turn long URLs into short, shareable links and keep track of
              every click from one simple dashboard.
            </p>

            <div className="home-actions">
              <button
                className="home-primary"
                onClick={() => navigate("/register")}
              >
                Get started
                <span>→</span>
              </button>

              <button
                className="home-secondary"
                onClick={() => navigate("/login")}
              >
                Sign in
              </button>
            </div>
          </div>

          <div className="home-preview">
            <div className="preview-header">
              <div className="preview-brand">
                <div className="preview-mark">
                  <Link2 size={15} />
                </div>
                <strong>ShortURL</strong>
              </div>

              <span>Dashboard</span>
            </div>

            <div className="preview-body">
              <div className="preview-heading">
                <span>Your links</span>
                <small>2 links</small>
              </div>

              <div className="preview-link-card">
                <div className="preview-link-icon">
                  <Link2 size={15} />
                </div>

                <div className="preview-link-content">
                  <strong>shorturl.app/abc123</strong>
                  <span>https://leetcode.com/</span>
                </div>

                <span className="preview-clicks">12 clicks</span>
              </div>

              <div className="preview-link-card">
                <div className="preview-link-icon">
                  <Link2 size={15} />
                </div>

                <div className="preview-link-content">
                  <strong>shorturl.app/x7k91p</strong>
                  <span>https://youtube.com/</span>
                </div>

                <span className="preview-clicks">8 clicks</span>
              </div>
            </div>
          </div>
        </section>

        <section className="home-features">
          <div className="feature-card">
            <div className="feature-icon">
              <Link2 size={18} />
            </div>

            <div>
              <h3>Shorten any URL</h3>
              <p>Generate compact links that are easier to share.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <TrendingUp size={18} />
            </div>

            <div>
              <h3>Track clicks</h3>
              <p>See how many times your shortened links are opened.</p>
            </div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <BarChart3 size={18} />
            </div>

            <div>
              <h3>Manage everything</h3>
              <p>Keep all your shortened links together in one place.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

/* =========================
   AUTH
========================= */

function Auth({ initialMode = "login", onAuth }) {
  const [mode, setMode] = useState(initialMode);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setMode(initialMode);
    setError("");
  }, [initialMode]);

  const switchMode = () => {
    const nextMode = mode === "login" ? "register" : "login";

    setMode(nextMode);
    setError("");

    navigate(nextMode === "login" ? "/login" : "/register");
  };

  const submit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data =
        mode === "login"
          ? await api.login({
              email: form.email,
              password: form.password,
            })
          : await api.register(form);

      localStorage.setItem("shorturl_token", data.token);
      localStorage.setItem("shorturl_user", JSON.stringify(data.user));

      onAuth(data.user);

      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <header className="auth-topbar">
        <Brand />

        <button
          className="auth-home-link"
          onClick={() => navigate("/")}
        >
          ← Back to home
        </button>
      </header>

      <main className="auth-main">
        <div className="auth-card">
          <div className="auth-card-header">
            <div className="auth-card-icon">
              {mode === "login" ? (
                <LogIn size={19} />
              ) : (
                <Link2 size={19} />
              )}
            </div>

            <span className="auth-kicker">
              {mode === "login" ? "Welcome back" : "Get started"}
            </span>

            <h1>
              {mode === "login"
                ? "Sign in to ShortURL"
                : "Create your account"}
            </h1>

            <p>
              {mode === "login"
                ? "Continue managing your shortened links."
                : "Create an account and start shortening links."}
            </p>
          </div>

          <form onSubmit={submit} className="auth-form">
            {mode === "register" && (
              <label className="auth-field">
                <span>Name</span>

                <input
                  required
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      name: e.target.value,
                    })
                  }
                />
              </label>
            )}

            <label className="auth-field">
              <span>Email</span>

              <input
                required
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
              />
            </label>

            <label className="auth-field">
              <span>Password</span>

              <input
                required
                minLength="6"
                type="password"
                placeholder="At least 6 characters"
                value={form.password}
                onChange={(e) =>
                  setForm({
                    ...form,
                    password: e.target.value,
                  })
                }
              />
            </label>

            {error && <div className="auth-error">{error}</div>}

            <button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : mode === "login"
                ? "Sign in"
                : "Create account"}
            </button>
          </form>

          <div className="auth-switch">
            {mode === "login" ? (
              <>
                <span>Don't have an account?</span>
                <button onClick={switchMode}>Create one</button>
              </>
            ) : (
              <>
                <span>Already have an account?</span>
                <button onClick={switchMode}>Sign in</button>
              </>
            )}
          </div>

          <div className="auth-note">
            <Check size={14} />
            Your links and click statistics are saved to your account.
          </div>
        </div>
      </main>
    </div>
  );
}

/* =========================
   DASHBOARD
========================= */

function StatCard({ icon, label, value, helper }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className="stat-icon">{icon}</div>
        <span>{label}</span>
      </div>

      <div className="stat-value">{value}</div>

      <p>{helper}</p>
    </div>
  );
}

function Dashboard({ user, onLogout }) {
  const token = localStorage.getItem("shorturl_token");

  const [urls, setUrls] = useState([]);
  const [originalUrl, setOriginalUrl] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  const load = async () => {
    try {
      setUrls(await api.urls(token));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const stats = useMemo(
    () => ({
      total: urls.length,
      clicks: urls.reduce((sum, u) => sum + u.clicks, 0),
    }),
    [urls]
  );

  const shorten = async (e) => {
    e.preventDefault();

    setError("");
    setCreating(true);

    try {
      await api.createUrl(token, originalUrl);

      setOriginalUrl("");
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setCreating(false);
    }
  };

  const remove = async (id) => {
    try {
      await api.deleteUrl(token, id);

      setUrls((current) =>
        current.filter((u) => u._id !== id)
      );
    } catch (e) {
      setError(e.message);
    }
  };

  const copy = async (url) => {
    await navigator.clipboard.writeText(url);

    setCopied(url);

    setTimeout(() => {
      setCopied("");
    }, 1400);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <Brand compact />

          <div className="account-area">
            <div className="avatar">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="account-copy">
              <strong>{user.name}</strong>
              <span>Personal workspace</span>
            </div>

            <button
              onClick={onLogout}
              className="logout-button"
              title="Logout"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard">
        <section className="hero-section">
          <div>
            <div className="eyebrow">
              <Link2 size={14} />
              Your link workspace
            </div>

            <h1>
              Make every link <span>count.</span>
            </h1>

            <p>
              Create short URLs, share them anywhere, and keep track of
              every click.
            </p>
          </div>
        </section>

        <section className="shorten-card">
          <div className="shorten-heading">
            <div className="shorten-icon">
              <Link2 size={20} />
            </div>

            <div>
              <h2>Shorten a URL</h2>
              <p>
                Paste a long link below and we'll create a compact one.
              </p>
            </div>
          </div>

          <form onSubmit={shorten} className="shorten-form">
            <div className="url-input-wrap">
              <Link2 size={18} />

              <input
                required
                type="url"
                placeholder="https://example.com/your-long-link"
                value={originalUrl}
                onChange={(e) =>
                  setOriginalUrl(e.target.value)
                }
              />
            </div>

            <button
              className="primary-button shorten-button"
              disabled={creating}
            >
              <Plus size={18} />

              {creating ? "Creating..." : "Shorten URL"}
            </button>
          </form>

          {error && (
            <p className="form-error dashboard-error">
              {error}
            </p>
          )}
        </section>

        <section className="stats-grid">
          <StatCard
            icon={<Link2 size={18} />}
            label="Total links"
            value={stats.total}
            helper="Links you've created"
          />

          <StatCard
            icon={<TrendingUp size={18} />}
            label="Total clicks"
            value={stats.clicks}
            helper="Across all your links"
          />
        </section>

        <section className="links-section">
          <div className="section-header">
            <div>
              <div className="section-title">
                <BarChart3 size={18} />
                Your links
              </div>

              <p>Manage and track your shortened URLs.</p>
            </div>

            {urls.length > 0 && (
              <span className="link-count">
                {urls.length}{" "}
                {urls.length === 1 ? "link" : "links"}
              </span>
            )}
          </div>

          {loading ? (
            <div className="empty-state">
              <div className="loader" />
              <p>Loading your links...</p>
            </div>
          ) : urls.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <Link2 size={22} />
              </div>

              <h3>No links yet</h3>

              <p>
                Your shortened URLs will appear here once you
                create your first one.
              </p>
            </div>
          ) : (
            <div className="links-list">
              {urls.map((u) => (
                <article
                  key={u._id}
                  className="link-row"
                >
                  <div className="link-main">
                    <div className="link-title-line">
                      <a
                        href={u.shortUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="short-link"
                      >
                        {u.shortUrl}
                        <ExternalLink size={14} />
                      </a>
                    </div>

                    <p
                      className="original-link"
                      title={u.originalUrl}
                    >
                      {u.originalUrl}
                    </p>

                    <span className="created-date">
                      Created{" "}
                      {new Date(
                        u.createdAt
                      ).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <div className="link-actions">
                    <span className="click-badge">
                      <TrendingUp size={14} />
                      {u.clicks}{" "}
                      {u.clicks === 1 ? "click" : "clicks"}
                    </span>

                    <button
                      onClick={() => copy(u.shortUrl)}
                      className="action-button"
                      title="Copy short URL"
                    >
                      {copied === u.shortUrl ? (
                        <Check size={17} />
                      ) : (
                        <Clipboard size={17} />
                      )}

                      <span>
                        {copied === u.shortUrl
                          ? "Copied"
                          : "Copy"}
                      </span>
                    </button>

                    <button
                      onClick={() => remove(u._id)}
                      className="action-button delete-action"
                      title="Delete link"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

/* =========================
   APP ROUTING
========================= */

export default function App() {
  const getPath = () => window.location.pathname;

  const [path, setPath] = useState(getPath());

  const [user, setUser] = useState(() =>
    JSON.parse(
      localStorage.getItem("shorturl_user") || "null"
    )
  );

  useEffect(() => {
    const handleNavigation = () => {
      setPath(getPath());
    };

    window.addEventListener("popstate", handleNavigation);

    return () => {
      window.removeEventListener(
        "popstate",
        handleNavigation
      );
    };
  }, []);

  /*
    Keep the browser URL and the rendered page synchronized.
  */

  useEffect(() => {
    if (
      user &&
      (path === "/login" || path === "/register")
    ) {
      navigate("/dashboard");
    }

    if (!user && path === "/dashboard") {
      navigate("/login");
    }
  }, [user, path]);

  const logout = () => {
    localStorage.removeItem("shorturl_token");
    localStorage.removeItem("shorturl_user");

    setUser(null);

    navigate("/");
  };

  /*
    Logged-in user
  */

  if (user) {
    if (path === "/") {
      return <Home />;
    }

    if (path === "/login" || path === "/register") {
      return (
        <Dashboard
          user={user}
          onLogout={logout}
        />
      );
    }

    if (path === "/dashboard") {
      return (
        <Dashboard
          user={user}
          onLogout={logout}
        />
      );
    }

    return (
      <Dashboard
        user={user}
        onLogout={logout}
      />
    );
  }

  /*
    Logged-out user
  */

  if (path === "/register") {
    return (
      <Auth
        initialMode="register"
        onAuth={setUser}
      />
    );
  }

  if (path === "/login") {
    return (
      <Auth
        initialMode="login"
        onAuth={setUser}
      />
    );
  }

  if (path === "/dashboard") {
    return (
      <Auth
        initialMode="login"
        onAuth={setUser}
      />
    );
  }

  return <Home />;
}