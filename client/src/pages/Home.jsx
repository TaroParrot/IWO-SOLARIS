import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <div className="sun" aria-hidden="true" />
      <h1 className="hero-title">Solaris - IWO</h1>
      <div className="hero-actions">
        <Link to="/about" className="btn btn-outline">About us</Link>
        <Link to="/signup" className="btn btn-solid">Sign up</Link>
      </div>
    </section>
  );
}