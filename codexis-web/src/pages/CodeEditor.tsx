import  { useState } from "react";
import ToolBar from "@/components/editor/ToolBar";
import Terminal from "@/components/editor/Terminal";
import LanguageSidebar from "@/components/editor/SideBar";
import { useCodeEditor } from "@/hooks/useCodeEditor";
import CodeEditorPane from "@/components/editor/CodeEditorPane";

const CodeEditor = () => {
  const { currentLanguage, codeByLanguage, updateCode, fontSize } = useCodeEditor();
  const [activeTab, setActiveTab] = useState<"editor" | "terminal">("editor");

  const handleEditorChange = (value: string | undefined) => {
    updateCode(currentLanguage, value || "");
  };

  return (
    <div className="bg-[#0d0d0d] h-screen min-h-screen pt-16 text-white font-inter">
      <ToolBar />

      <div className="w-full h-full flex flex-col lg:flex-row">
        <LanguageSidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="h-full w-full flex-1 bg-[#0e0e0e] flex flex-col md:flex-row">
     
          <div
            className={`h-full w-full md:w-[65%] bg-[#081229] backdrop-blur-lg border-r border-[#1f1f1f] overflow-auto ${
              activeTab === "editor" ? "block" : "hidden md:block"
            }`}
          >
            <div className="text-white/70 h-[5%] text-sm px-4 flex items-center">
              Code Editor Area ({currentLanguage})
            </div>
            <div className="h-[95%] w-full">
              <CodeEditorPane
                language={currentLanguage}
                value={codeByLanguage[currentLanguage]}
                onChange={handleEditorChange}
                fontSize={fontSize}
              />
            </div>
          </div>

          <div
            className={`h-full w-full md:w-[35%] bg-[#0e0e0e] overflow-auto ${
              activeTab === "terminal" ? "block" : "hidden md:block"
            }`}
          >
            <Terminal />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
