// Safely turn any error value (string, object, or nested Groq error) into
// a plain string so React never tries to render an object directly.
function toSafeString(value) {
  if (typeof value === "string") return value;
  if (!value) return "Kuch ghalat ho gaya.";
  try {
    return JSON.stringify(value);
  } catch {
    return "Kuch ghalat ho gaya.";
  }
}

export async function askAI(question) {
  try {
    const response = await fetch("http://localhost:5000/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: question,
      }),
    });

    const data = await response.json();

    if (data.answer) {
      return data.answer;
    }

    return toSafeString(data.error);
  } catch (error) {
    console.error(error);
    return "Server se response nahi mila.";
  }
}

// Sends a base64 image (and an optional text question) to the backend
// for the AI to analyze and solve.
export async function askImage(base64Image, question = "") {
  try {
    const response = await fetch("http://localhost:5000/ask-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image: base64Image,
        question: question,
      }),
    });

    const data = await response.json();

    if (data.answer) {
      return data.answer;
    }

    return toSafeString(data.error);
  } catch (error) {
    console.error(error);
    return "Server se response nahi mila.";
  }
}