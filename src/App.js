import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MobileLayout } from "./components/layout/MobileLayout";
import { BottomNav } from "./components/layout/BottomNav";

import { Dashboard } from "./pages/Dashboard";

import { Login } from "./pages/Login";

import { Records } from "./pages/Records";

import { Profile } from "./pages/Profile";
import { Settings } from "./pages/Settings";

function App() {
  return (
    <Router>
      <MobileLayout>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/records" element={<Records />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>

        {/* Render Bottom Nav conditionally based on route in a real app,
            but for now we show it everywhere except login logic we can add later */}
        <Routes>
          <Route path="/" element={<BottomNav />} />
          <Route path="/records" element={<BottomNav />} />
          <Route path="/profile" element={<BottomNav />} />
          <Route path="/settings" element={<BottomNav />} />
        </Routes>
      </MobileLayout>
    </Router>
  );
}

export default App;
