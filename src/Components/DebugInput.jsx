import { useState } from "react";

function DebugInput() {
  const [text, setText] = useState("");

  return (
    <div style={{ padding: "20px", background: "#fff", color: "#000" }}>
      <h3>Debug Test Box</h3>
      <textarea
        rows="4"
        style={{ width: "100%" }}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here to test..."
      />
      <p>You typed: {text}</p>
    </div>
  );
}

export default DebugInput;
