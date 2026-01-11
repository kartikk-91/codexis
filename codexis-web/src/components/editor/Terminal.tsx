import { useRef, useEffect, useState, useContext } from "react";
import { Trash2, TerminalSquare, Nut as InputIcon } from "lucide-react";
import { CodeEditorContext } from "@/contexts/CodeEditorContext";

const Terminal = () => {
  const context = useContext(CodeEditorContext);

  if (!context) {
    throw new Error("Terminal must be used within a CodeEditorContextProvider");
  }

  const { input, setInput, output, setOutput } = context;

  const [activeTab, setActiveTab] = useState<"input" | "output">("output");
  const logEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [output]);

  const handleClear = () => {
    setOutput("");
  };

  const outputLines = output ? output.split("\n") : [];
  const shellPrompt = "C:\\Users\\codexis>";

  return (
    <div className="h-full w-full bg-gradient-to-b from-[#0d1117] to-[#141414] flex flex-col border-l border-[#1f2937]">
      {/* Header with Tabs */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#1f2937] bg-[#0d1117]/80 backdrop-blur-sm">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("output")}
            className={`text-sm px-3 py-1.5 rounded-md transition-colors duration-200 flex items-center gap-1
              ${
                activeTab === "output"
                  ? "bg-[#1f2937] text-white shadow-sm"
                  : "text-white/50 hover:text-white hover:bg-[#1f2937]/50"
              }`}
          >
            <TerminalSquare size={14} /> Output
          </button>
          <button
            onClick={() => setActiveTab("input")}
            className={`text-sm px-3 py-1.5 rounded-md transition-colors duration-200 flex items-center gap-1
              ${
                activeTab === "input"
                  ? "bg-[#1f2937] text-white shadow-sm"
                  : "text-white/50 hover:text-white hover:bg-[#1f2937]/50"
              }`}
          >
            <InputIcon size={14} /> Input
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleClear}
            className="text-xs text-white/40 hover:text-red-400 transition"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Tabs Content */}
      <div
        className="flex-1 overflow-auto p-4 text-sm font-mono text-white/80 custom-scrollbar"
      >
        {activeTab === "output" ? (
          outputLines.length === 0 ? (
            <div className="text-white/30">No output yet.</div>
          ) : (
            outputLines.map((line, idx) => (
              <div key={idx} className="whitespace-pre-wrap">
                <span className="text-[#58a6ff]">{shellPrompt}</span> {line}
              </div>
            ))
          )
        ) : (
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter standard input (stdin)..."
            className="w-full h-full bg-[#0d1117] text-white p-3 rounded-md resize-none outline-none border border-[#1f2937] focus:border-[#58a6ff]/50"
          />
        )}
        <div ref={logEndRef} />
      </div>

      {/* Scrollbar Style */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #2d3748;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
      `}</style>
    </div>
  );
};

export default Terminal;
