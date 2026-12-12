import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Placeholder from "./pages/Placeholder.jsx";
import ClassPage from "./pages/Class.jsx";
import PastSchedule from "./pages/PastSchedule.jsx";
import BalanceChange from "./pages/BalanceChange.jsx";
import Character from "./pages/Character.jsx"
import DivineMountainGuide from "./pages/DivineMountainGuide.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import { leaves, requiresLogin } from "./menu.js";
import AstralArenaGuide from "./pages/AstralArenaGuide.jsx";
import DivineMountainCalculator from "./pages/DivineMountainCalculator.jsx";
import EventAnvil from "./pages/EventAnvil.jsx";
import NecromancerGuide from "./pages/NecromancerGuide.jsx";
import CharacterRanker from "./pages/CharacterRanker.jsx";
import DamageCalculator from "./pages/DamageCalculator.jsx";
import ExpeditionAnvil from "./pages/ExpeditionAnvil.jsx";


// Pages that have real content. Everything else shows a placeholder.
const pages = {
  "general/class": <ClassPage />,
  "general/damage-calculator": <DamageCalculator />,
  "general/past-schedule": <PastSchedule />,
  "general/balance-change": <BalanceChange />,
  "general/character": <Character />,
  "event/divine-mountain/guide": <DivineMountainGuide/>,
  "event/astral-arena/guide": <AstralArenaGuide/>,
  "event/divine-mountain/Calculator": <DivineMountainCalculator/>,
  "resources/event-anvil-resources" : <EventAnvil/>,
  "class-guide/necromancer-guide" : <NecromancerGuide/>,
  "other/character-ranker" : <CharacterRanker/>,
  "resources/expedition-anvil-resources" : <ExpeditionAnvil/>,
};

function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} /> 
          <Route path="/dashboard" element={<Dashboard />} />
          {leaves().map((leaf) => {
            const page = pages[leaf.path] || <Placeholder title={leaf.title || leaf.label} />;
            return (
              <Route
                key={leaf.path}
                path={`/dashboard/${leaf.path}`}
                element={requiresLogin(leaf.path) ? <Protected>{page}</Protected> : page}
              />
            );
          })}
        </Routes>
      </main>
    </>
  );
}