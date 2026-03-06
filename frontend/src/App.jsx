import Meeting from "./module/meeting/MeetingContext";
import { useEffect } from "react";
import "./App.css";
import MeetingPage from "./module/meeting/MeetingPage";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import MeetingContext from "./module/meeting/MeetingContext";
import ActiveMeeting from "./module/meeting/components/ActiveMeeting";
import AuthPage from "./module/auth/AuthPage";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
      <MeetingContext>
        <Routes>
          <Route path="/" element={<MeetingPage />} />
          <Route path="/meeting/:id" element={<ActiveMeeting />} />
        </Routes>
      </MeetingContext>
    </BrowserRouter>
  );
}
export default App;
