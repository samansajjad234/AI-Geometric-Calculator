import { useState } from "react";
import { askImage } from "../services/api";

function ImageUpload() {
  const [image, setImage] = useState(null); // preview URL
  const [base64Image, setBase64Image] = useState(null); // data sent to backend
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(URL.createObjectURL(file));
    setAnswer("");

    const reader = new FileReader();
    reader.onloadend = () => {
      setBase64Image(reader.result); // e.g. "data:image/png;base64,...."
    };
    reader.readAsDataURL(file);
  };

  const handleSolve = async () => {
    if (!base64Image) {
      alert("Please upload an image first.");
      return;
    }

    setLoading(true);
    setAnswer("");

    const result = await askImage(base64Image, question);

    setAnswer(result);
    setLoading(false);
  };

  return (
    <div className="image-upload">
      <h2>📷 Upload Geometry Image</h2>

      <input type="file" accept="image/*" onChange={handleImage} />

      {image && (
        <div style={{ marginTop: "20px" }}>
          <img src={image} alt="Preview" width="300" />
        </div>
      )}

      {image && (
        <div className="image-upload-controls">
          <textarea
            rows="2"
            placeholder="Optional: add a specific question about this image..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <button onClick={handleSolve} disabled={loading}>
            {loading ? "Analyzing..." : "Solve from Image"}
          </button>
        </div>
      )}

      {answer && (
        <div className="image-upload-answer">
          <strong>AI:</strong>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default ImageUpload;