import  { useMemo, useState } from 'react';
import Split from 'react-split';
import Header from '@/components/editor/Header';
import WebToolBar from '@/components/editor/WebToolbar';
import { useWebEditor } from '@/hooks/useWebEditor';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import TabSwitcher from '@/components/editor/TabSwitcher';
import EditorPane from '@/components/editor/EditorPane';
import PreviewPane from '@/components/editor/PreviewPane';
import './split.css';

const WebEditor = () => {
  const { setCurrentLanguage, currentLanguage, codeByLanguage, updateCode, fontSize } =
    useWebEditor();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');

  const handleEditorChange = (value: string | undefined) => {
    updateCode(currentLanguage, value || '');
  };

  const previewContent = useMemo(() => {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <style>
        html, body {
          margin: 0;
          padding: 0;
          height: 100%;
          background: #0d0d0d;
          color: #d6deeb;
        }

        /* Minimal dark scrollbar */
        ::-webkit-scrollbar {
          width: 4px;
          height: 4px;
        }
        ::-webkit-scrollbar-thumb {
          background-color: #3a3f58;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background-color: #4f5575;
        }
        ::-webkit-scrollbar-track {
          background: #1b1b1b;
        }

        /* Firefox */
        * {
          scrollbar-width: thin;
          scrollbar-color: #3a3f58 #1b1b1b;
        }
      </style>
      <style>${codeByLanguage.css || ''}</style>
    </head>
    <body>
      ${codeByLanguage.html || ''}
      <script>${codeByLanguage.javascript || ''}</script>
    </body>
    </html>
  `;
  }, [codeByLanguage]);

  return (
    <div className="bg-[#041421] h-screen min-h-screen pt-16 text-white font-inter">
      <WebToolBar />

      {isMobile ? (
        <div className="flex flex-col h-full">
          <TabSwitcher activeTab={activeTab} onChange={setActiveTab} />

          <div className="flex-1 overflow-hidden">
            {activeTab === 'editor' ? (
              <div className="flex flex-col h-full">
                <Header currentLanguage={currentLanguage} onLanguageChange={setCurrentLanguage} />
                <EditorPane
                  language={currentLanguage}
                  value={codeByLanguage[currentLanguage]}
                  fontSize={fontSize}
                  onChange={handleEditorChange}
                />
              </div>
            ) : (
              <PreviewPane srcDoc={previewContent} />
            )}
          </div>
        </div>
      ) : (
        <Split
          className="flex h-full"
          sizes={[65, 35]}
          minSize={300}
          gutterSize={6}
          direction="horizontal"
        >
          <div className="flex min-w-[400px] flex-col h-full bg-[#1b1b1b] border-r border-[#1f1f1f] overflow-hidden">
            <Header currentLanguage={currentLanguage} onLanguageChange={setCurrentLanguage} />
            <EditorPane
              language={currentLanguage}
              value={codeByLanguage[currentLanguage]}
              fontSize={fontSize}
              onChange={handleEditorChange}
            />
          </div>
          <PreviewPane srcDoc={previewContent} />
        </Split>
      )}
    </div>
  );
};

export default WebEditor;
