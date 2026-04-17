import { useState } from "react";
import { submitFeedback } from "../actions/feedback";

function FeedbackForm({ onAdd }) {
  const [status, setStatus] = useState(""); // "", "loading", "success", "error"
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus("loading");
    setError("");

    const formData = new FormData(e.target);

    const result = await submitFeedback(formData);

    if (!result.success) {
      setStatus("error");
      setError(result.error);
    } else {
      setStatus("success");
      onAdd(result.data); // send to parent
      e.target.reset();
    }

    setStatus("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea name="message" placeholder="Enter feedback" />

      {status === "error" && (
        <p style={{ color: "red" }}>{error}</p>
      )}

      {status === "success" && (
        <p style={{ color: "green" }}>Feedback submitted!</p>
      )}

      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}

export default FeedbackForm;