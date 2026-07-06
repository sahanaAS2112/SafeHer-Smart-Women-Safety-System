import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SOSHistory from "./pages/SOSHistory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Core Gateway Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        
        {/* History Route */}
        <Route path="/history" element={<SOSHistory />} />
        
        {/* Future Scalability Placeholders */}
        {/* <Route path="/profile" element={<Profile />} /> */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
