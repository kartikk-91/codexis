
import { useContext } from 'react';
import { CodeEditorContext } from '../contexts/CodeEditorContext';

export const useCodeEditor = () => {
  const ctx = useContext(CodeEditorContext);
  if (!ctx) throw new Error('useCodeEditor must be used within CodeEditorProvider');
  return ctx;
};
