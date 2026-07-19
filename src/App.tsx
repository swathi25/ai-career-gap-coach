import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import CareerForm from "./Pages/CareerForm";
import Dashboard from "./Pages/Dashboard";
import CareerGapExplanation from "./Pages/CareerGapExplanation";
import Focus from "./Pages/Focus";
import ResumeTips from "./Pages/ResumeTips";
import InterviewPrep from "./Pages/InterviewPrep";
import LearningRoadmap from "./Pages/LearningRoadmap";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/career-form" element={<CareerForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/career-gap-explanation"
          element={<CareerGapExplanation />}
        />
        <Route path="/focus" element={<Focus />} />
        <Route path="/resume-tips" element={<ResumeTips />} />
        <Route path="/interview-prep" element={<InterviewPrep />} />
        <Route path="/roadmap" element={<LearningRoadmap />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
