// Reads the current GeoGebra canvas (via window.ggbApplet) and returns
// a plain-text summary of all objects drawn, so it can be sent to the AI
// along with the user's typed question.
export function getGeometryData() {
  if (!window.ggbApplet) {
    return null;
  }

  try {
    const names = window.ggbApplet.getAllObjectNames();

    if (!names || names.length === 0) {
      return null;
    }

    const lines = names.map((name) => {
      const type = window.ggbApplet.getObjectType(name);
      const def = window.ggbApplet.getCommandString(name) || "";
      const value = window.ggbApplet.getValueString(name) || "";
      return `${name} (${type}): ${def}${value ? " = " + value : ""}`.trim();
    });

    return lines.join("\n");
  } catch (err) {
    console.error("Error reading GeoGebra canvas data:", err);
    return null;
  }
}