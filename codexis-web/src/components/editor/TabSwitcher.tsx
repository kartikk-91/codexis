interface TabSwitcherProps {
  activeTab: "editor" | "preview";
  onChange: (tab: "editor" | "preview") => void;
}

const TabSwitcher = ({ activeTab, onChange }: TabSwitcherProps) => {
  return (
    <div className="flex bg-[#0f172a] border-b border-[#1e293b]">
      <button
        className={`flex-1 py-2 text-center text-sm font-medium ${
          activeTab === "editor"
            ? "bg-[#1e293b] text-white"
            : "bg-[#0f172a] text-gray-400"
        }`}
        onClick={() => onChange("editor")}
      >
        Editor
      </button>
      <button
        className={`flex-1 py-2 text-center text-sm font-medium ${
          activeTab === "preview"
            ? "bg-[#1e293b] text-white"
            : "bg-[#0f172a] text-gray-400"
        }`}
        onClick={() => onChange("preview")}
      >
        Preview
      </button>
    </div>
  );
};

export default TabSwitcher;
