function Sidebar({ activeTab, onSelect }) {
  const tabs = [
    { id: "chat", label: "🤖 AI Chat" },
    { id: "image", label: "📷 Image Upload" },
    { id: "calculator", label: "🧮 Calculator" },
  ];

  return (
    <div className="sidebar-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`sidebar-tab ${activeTab === tab.id ? "sidebar-tab-active" : ""}`}
          onClick={() => onSelect(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default Sidebar;