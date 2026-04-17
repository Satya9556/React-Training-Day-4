import { useState } from "react";
import FeedbackForm from "./components/FeedbackForm";
import FeedbackList from "./components/FeedbackList";

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const addFeedback = (newFeedback) => {
    setFeedbacks((prev) => [...prev, newFeedback]);
  };

  return (
    <div>
      <h2>Feedback App</h2>

      <FeedbackForm onAdd={addFeedback} />

      <FeedbackList feedbacks={feedbacks} />
    </div>
  );
}

export default App;