import PreviewHeader from "./PreviewHeader";

interface PreviewPaneProps {
  srcDoc: string;
}

const PreviewPane = ({ srcDoc }: PreviewPaneProps) => {
  return (
    <div className="bg-[#0e0e0e] min-w-[360px] h-full flex flex-col border-l border-[#1f1f1f]">
      <PreviewHeader />
      <iframe
        srcDoc={srcDoc}
        title="Live Preview"
        className="flex-1 w-full bg-white"
        sandbox="allow-scripts allow-same-origin"
      />
    </div>
  );
};

export default PreviewPane;
