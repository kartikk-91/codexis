import Editor from "@monaco-editor/react";

interface EditorPaneProps {
  language: string;
  value: string;
  fontSize: number;
  onChange: (value: string | undefined) => void;
}

const CodeEditorPane = ({ language, value, fontSize, onChange }: EditorPaneProps) => {
  const handleBeforeMount = (monaco: any) => {
    monaco.editor.defineTheme("night-owl", {
      base: "vs-dark",
      inherit: true,
      rules: [
        { token: "", foreground: "d6deeb", background: "011627" },
        { token: "comment", foreground: "637777", fontStyle: "italic" },
        { token: "string", foreground: "ecc48d" },
        { token: "number", foreground: "f78c6c" },
        { token: "keyword", foreground: "c792ea" },
        { token: "type", foreground: "82aaff" },
        { token: "function", foreground: "82aaff" },
        { token: "variable", foreground: "addb67" },
      ],
      colors: {
        "editor.background": "#011627",
        "editor.foreground": "#d6deeb",
        "editorCursor.foreground": "#80a4c2",
        "editor.lineHighlightBackground": "#2c3043",
        "editorLineNumber.foreground": "#5a7796",
        "editor.selectionBackground": "#1d3b53",
        "editor.inactiveSelectionBackground": "#7e57c26b",
      },
    });
  };

  

  return (
    <Editor
      height="100%"
      language={language}
      value={value}
      beforeMount={handleBeforeMount}
      theme="night-owl"
      onChange={onChange}
      options={{
        fontSize,
        minimap: { enabled: false },
        wordWrap: "on",
        wrappingIndent: "same",
      }}
    />
  );
};

export default CodeEditorPane;
