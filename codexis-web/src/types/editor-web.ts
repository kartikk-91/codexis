export const webSupportedLanguages = ['html', 'css', 'javascript'] as const;
export type WebSupportedLanguage = (typeof webSupportedLanguages)[number];


export type WebCodeMap = Record<WebSupportedLanguage, string>;

export interface WebCodeEditorContextType {
  currentLanguage: WebSupportedLanguage;
  setCurrentLanguage: (lang: WebSupportedLanguage) => void;
  codeByLanguage: WebCodeMap;
  updateCode: (lang: WebSupportedLanguage, code: string) => void;

  fontSize: number;
  setFontSize: (size: number) => void;

  input: string;
  setInput: (input: string) => void;

  output: string;
  setOutput: (output: string) => void;

  isRunning: boolean;
  runCode: () => void;
  projectName: string;
  projectId: string;
}
