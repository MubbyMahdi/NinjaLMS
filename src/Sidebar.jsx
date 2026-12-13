import React from "react";

const Sidebar = ({ activePage, setActivePage }) => {
  const menuItems = [
    { name: "Dashboard", icon: "🏠" },
    { name: "My Courses", icon: "📚" },
    { name: "Completed Courses", icon: "🎓" },
    { name: "Learning Progress", icon: "📊" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-10">Ninja LMS</h2>

      <nav className="space-y-3">
        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActivePage(item.name)}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${
              activePage === item.name
                ? "bg-blue-600 text-white"
                : "text-gray-300 hover:bg-gray-800"
            }`}
          >
            {item.icon} {item.name}
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
