function FeedbackList({ feedbacks }) {
  return (
    <ul>
      {feedbacks.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export default FeedbackList;