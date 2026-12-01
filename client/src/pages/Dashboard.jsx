import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { menu, requiresLogin } from "../menu.js";

function Group({ item, level = 0 }) {
  const { user, loading } = useAuth();
  const Heading = level === 0 ? "h2" : "h3";

  return (
    <section className={`dash-group dash-level-${level}`}>
      <Heading>{item.label}</Heading>
      <ul>
        {item.children.map((child) =>
          child.children ? (
            <li key={child.label}>
              <Group item={child} level={level + 1} />
            </li>
          ) : (
            <li key={child.path}>
              <Link to={`/dashboard/${child.path}`}>
                {child.label}
                {!loading && !user && requiresLogin(child.path) && (
                  <span className="lock" role="img" aria-label="Login required" title="Login required">
                    🔒
                  </span>
                )}
              </Link>
            </li>
          )
        )}
      </ul>
    </section>
  );
}

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page page-wide">
      <h1>{user ? `Welcome, ${user.name}` : "Dashboard"}</h1>
      <p className="dash-sub">
        {user ? `You are logged in as ${user.email}.` : "Browse everything below."}
      </p>

      <div className="dash-grid">
        {menu.map((item) => (
          <Group key={item.label} item={item} />
        ))}
      </div>
    </div>
  );
}