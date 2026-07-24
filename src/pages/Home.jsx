import { useState } from "react";
import Header from "../Components/Header";
import Sidebar from "../Components/Sidebar";
import GeometryCanvas from "../Components/GeometryCanvas";
import AIChat from "../Components/AIChat";
import ImageUpload from "../Components/ImageUpload";
import Calculator from "../Components/Calculator";

function Home() {
  const [activeTab, setActiveTab] = useState("chat");

  return (
    <div className="home-container">
      <div className="left-panel">
        <GeometryCanvas />
      </div>

      <div className="right-panel">
        <Header />
        <Sidebar activeTab={activeTab} onSelect={setActiveTab} />

        {activeTab === "chat" && <AIChat />}
        {activeTab === "image" && <ImageUpload />}
        {activeTab === "calculator" && <Calculator />}
      </div>
    </div>
  );
}

export default Home;