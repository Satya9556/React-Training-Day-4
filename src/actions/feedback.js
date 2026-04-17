export async function submitFeedback(formData) {
  const message = formData.get("message");

  // simulate delay (like API)
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (!message || message.trim() === "") {
    return {
      success: false,
      error: "Feedback cannot be empty",
    };
  }

  return {
    success: true,
    data: message,
  };
}