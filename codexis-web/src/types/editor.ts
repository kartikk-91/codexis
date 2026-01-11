export const supportedLanguages = [
  'python',
  'java',
  'javascript',
  'typescript',
  'c',
  'cpp',
  'csharp',
  'go',
  'ruby',
  'rust',
] as const;

export type SupportedLanguage = (typeof supportedLanguages)[number];

export type CodeMap = Record<SupportedLanguage, string>;

export interface CodeEditorContextType {
  currentLanguage: SupportedLanguage;
  setCurrentLanguage: (lang: SupportedLanguage) => void;
  codeByLanguage: CodeMap;
  updateCode: (lang: SupportedLanguage, code: string) => void;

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

