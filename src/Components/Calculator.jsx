import { useState } from "react";

const SHAPES_2D = {
  square: {
    label: "Square",
    fields: ["side"],
    compute: ({ side }) => ({
      "Area": side * side,
      "Perimeter": 4 * side,
    }),
  },
  rectangle: {
    label: "Rectangle",
    fields: ["length", "width"],
    compute: ({ length, width }) => ({
      "Area": length * width,
      "Perimeter": 2 * (length + width),
    }),
  },
  circle: {
    label: "Circle",
    fields: ["radius"],
    compute: ({ radius }) => ({
      "Area": Math.PI * radius * radius,
      "Circumference": 2 * Math.PI * radius,
    }),
  },
  triangle: {
    label: "Triangle (3 sides)",
    fields: ["sideA", "sideB", "sideC"],
    compute: ({ sideA, sideB, sideC }) => {
      const s = (sideA + sideB + sideC) / 2;
      const area = Math.sqrt(s * (s - sideA) * (s - sideB) * (s - sideC));
      return {
        "Area": area,
        "Perimeter": sideA + sideB + sideC,
      };
    },
  },
};

const SHAPES_3D = {
  cube: {
    label: "Cube",
    fields: ["side"],
    compute: ({ side }) => ({
      "Volume": side ** 3,
      "Surface Area": 6 * side * side,
    }),
  },
  cuboid: {
    label: "Cuboid",
    fields: ["length", "width", "height"],
    compute: ({ length, width, height }) => ({
      "Volume": length * width * height,
      "Surface Area": 2 * (length * width + width * height + height * length),
    }),
  },
  sphere: {
    label: "Sphere",
    fields: ["radius"],
    compute: ({ radius }) => ({
      "Volume": (4 / 3) * Math.PI * radius ** 3,
      "Surface Area": 4 * Math.PI * radius * radius,
    }),
  },
  cylinder: {
    label: "Cylinder",
    fields: ["radius", "height"],
    compute: ({ radius, height }) => ({
      "Volume": Math.PI * radius * radius * height,
      "Surface Area": 2 * Math.PI * radius * (radius + height),
    }),
  },
  cone: {
    label: "Cone",
    fields: ["radius", "height"],
    compute: ({ radius, height }) => {
      const slant = Math.sqrt(radius * radius + height * height);
      return {
        "Volume": (1 / 3) * Math.PI * radius * radius * height,
        "Surface Area": Math.PI * radius * (radius + slant),
      };
    },
  },
};

function Calculator() {
  const [mode, setMode] = useState("2d"); // "2d" or "3d"
  const [shapeKey, setShapeKey] = useState("square");
  const [inputs, setInputs] = useState({});
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const shapeSet = mode === "2d" ? SHAPES_2D : SHAPES_3D;
  const shape = shapeSet[shapeKey] || shapeSet[Object.keys(shapeSet)[0]];

  const handleModeChange = (newMode) => {
    setMode(newMode);
    const firstShape = Object.keys(newMode === "2d" ? SHAPES_2D : SHAPES_3D)[0];
    setShapeKey(firstShape);
    setInputs({});
    setResults(null);
    setError("");
  };

  const handleShapeChange = (key) => {
    setShapeKey(key);
    setInputs({});
    setResults(null);
    setError("");
  };

  const handleInputChange = (field, value) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  };

  const handleCalculate = () => {
    setError("");

    const values = {};
    for (const field of shape.fields) {
      const num = parseFloat(inputs[field]);
      if (isNaN(num) || num <= 0) {
        setError(`Please enter a valid positive number for "${field}".`);
        setResults(null);
        return;
      }
      values[field] = num;
    }

    setResults(shape.compute(values));
  };

  return (
    <div className="calculator">
      <h2>🧮 Geometry Calculator</h2>

      <div className="calculator-mode-row">
        <button
          className={mode === "2d" ? "calc-mode-active" : ""}
          onClick={() => handleModeChange("2d")}
        >
          2D (Area / Perimeter)
        </button>
        <button
          className={mode === "3d" ? "calc-mode-active" : ""}
          onClick={() => handleModeChange("3d")}
        >
          3D (Volume / Surface Area)
        </button>
      </div>

      <div className="calculator-body">
        <label>Shape</label>
        <select value={shapeKey} onChange={(e) => handleShapeChange(e.target.value)}>
          {Object.entries(shapeSet).map(([key, s]) => (
            <option key={key} value={key}>
              {s.label}
            </option>
          ))}
        </select>

        {shape.fields.map((field) => (
          <div key={field} className="calculator-field">
            <label>{field}</label>
            <input
              type="number"
              value={inputs[field] || ""}
              onChange={(e) => handleInputChange(field, e.target.value)}
              placeholder={`Enter ${field}`}
            />
          </div>
        ))}

        <button className="calculator-calc-btn" onClick={handleCalculate}>
          Calculate
        </button>

        {error && <p className="calculator-error">{error}</p>}

        {results && (
          <div className="calculator-results">
            {Object.entries(results).map(([label, value]) => (
              <p key={label}>
                <strong>{label}:</strong> {value.toFixed(2)}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Calculator;
