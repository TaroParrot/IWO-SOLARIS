export default function AuthLayout({ title, intro, footer, children }) {
  return (
    <section className="auth">
      <aside className="auth-side">
        <div className="auth-sun" aria-hidden="true" />
        <p className="auth-brand">Solaris - IWO</p>
        <h1 className="auth-headline">{title}</h1>
        <p className="auth-intro">{intro}</p>
      </aside>

      <div className="auth-main">
        <div className="auth-panel">
          {children}
          <p className="auth-footer">{footer}</p>
        </div>
      </div>
    </section>
  );
}