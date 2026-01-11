import { useContext } from 'react';
import { WebEditorContext } from '../contexts/WebEditorContext';

export const useWebEditor = () => {
  const ctx = useContext(WebEditorContext);
  if (!ctx) throw new Error('useWebEditor must be used within WebEditorProvider');
  return ctx;
};
