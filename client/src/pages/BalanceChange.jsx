
import { balanceChange } from "../data/balanceChange";

function UpdateSection({ section }) {
  return (
    <div className="update-section">
      <h3>{section.title}</h3>
      <ul>
        {section.items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function UpdateCard({ update }) {
  return (
    <section className="class-section">
      <header className="class-head">
        <h2>{update.date}</h2>
        <span className="class-meta">
          {update.sections.length} sections
        </span>
      </header>

      {update.sections.map((s, i) => (
        <UpdateSection key={i} section={s} />
      ))}
    </section>
  );
}

export default function BalanceChange() {
  return (
    <div className="page page-xl">
      <h1>Balance Changes</h1>
      <p className="dash-sub">
        Game updates, balance changes and new content.
      </p>

{[...balanceChange].reverse().map((update) => (
  <UpdateCard key={update.id} update={update} />
))}
    </div>
  );
}
