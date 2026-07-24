import { useEffect, useRef } from "react";

function GeometryCanvas() {
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    const scriptId = "geogebra-deploy-script";

    function initApplet() {
      const params = {
        appName: "geometry",
        width: 900,
        height: 650,
        showToolBar: true,
        showAlgebraInput: true,
        showMenuBar: false,
        appletOnLoad: (api) => {
          // Expose the GeoGebra API globally so other components
          // (like AIChat) can read canvas data on demand.
          window.ggbApplet = api;
        },
      };

      const applet = new window.GGBApplet(params, true);
      applet.inject("ggb-element");
    }

    if (window.GGBApplet) {
      initApplet();
    } else if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://www.geogebra.org/apps/deployggb.js";
      script.onload = initApplet;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="geometry-canvas">
      <h2>GeoGebra Geometry Canvas</h2>
      <div id="ggb-element"></div>
    </div>
  );
}

export default GeometryCanvas;