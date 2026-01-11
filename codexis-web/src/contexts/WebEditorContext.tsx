import type { WebCodeEditorContextType } from '@/types/editor-web';
import { createContext } from 'react';


export const WebEditorContext = createContext<WebCodeEditorContextType | null>(null);
