// context/code-editor/CodeEditorContext.ts

import { createContext } from 'react';
import type { CodeEditorContextType } from '../types/editor';

export const CodeEditorContext = createContext<CodeEditorContextType | null>(null);
