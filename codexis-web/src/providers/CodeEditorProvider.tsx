import React, { useState, useEffect, useRef } from 'react';
import debounce from 'lodash.debounce';
import { CodeEditorContext } from '../contexts/CodeEditorContext';
import type { CodeEditorContextType, CodeMap, SupportedLanguage } from '../types/editor';
import api from '@/api/axios-instance';
import { useAuth } from '@/hooks/useAuth';

interface Props {
  children: React.ReactNode;
  projectId: string;
}

export const CodeEditorProvider = ({ children, projectId }: Props) => {
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>('javascript');
  const [fontSize, setFontSize] = useState<number>(14);
  const [projectName, setProjectName] = useState<string>('');
  const [input, setInput] = useState<string>('');
  const [output, setOutput] = useState<string>('');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const { accessToken: token } = useAuth();

  const [codeByLanguage, setCodeByLanguage] = useState<CodeMap>({
    python: '', java: '', javascript: '', typescript: '',
    c: '', cpp: '', csharp: '', go: '', ruby: '', rust: '',
  });

  const prevCodeSnapshotRef = useRef<string>('');
  const isUserEditingRef = useRef<boolean>(false);
  const lastEditTimestampRef = useRef<number>(0);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  const updateCode: CodeEditorContextType['updateCode'] = (lang, code) => {
    isUserEditingRef.current = true;
    lastEditTimestampRef.current = Date.now();
    setCodeByLanguage((prev) => ({ ...prev, [lang]: code }));
  };

  const autoSave = useRef(
    debounce(async (codeMap: CodeMap) => {
      if (!projectId) return;
      try {
        await api.put(`/projects/${projectId}`, { codeData: codeMap }, {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log('✅ Auto-saved snapshot');
      } catch (err) {
        console.error('❌ Auto-save failed:', err);
      }
    }, 1000) // debounce tighter for faster UX
  ).current;

  const currentCode = codeByLanguage[currentLanguage];

  useEffect(() => {
    if (!isHydrated) return;

    const currentSnapshot = JSON.stringify(codeByLanguage);
    if (currentSnapshot !== prevCodeSnapshotRef.current) {
      prevCodeSnapshotRef.current = currentSnapshot;
      autoSave(codeByLanguage);
    }

    const idleTimeout = setTimeout(() => {
      const now = Date.now();
      if (now - lastEditTimestampRef.current > 2000) {
        isUserEditingRef.current = false;
      }
    }, 2000);

    return () => clearTimeout(idleTimeout);
  }, [currentCode, codeByLanguage, isHydrated, autoSave]);

  useEffect(() => {
    const fetchInitialCode = async () => {
      if (!projectId) return;
      try {
        const res = await api.get(`/projects/${projectId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = res.data;
        if (data?.project?.codeData) {
          setCodeByLanguage(data.project.codeData);
          prevCodeSnapshotRef.current = JSON.stringify(data.project.codeData);
        }
        if (data?.project?.name) {
          setProjectName(data.project.name);
        }
        setIsHydrated(true);
      } catch (err) {
        console.error('❌ Failed to fetch project:', err);
      }
    };

    fetchInitialCode();
  }, [projectId, token]);

  // Faster polling (every 1s)
  useEffect(() => {
    const interval = setInterval(async () => {
      const now = Date.now();

      // Skip if editing recently
      if (isUserEditingRef.current && now - lastEditTimestampRef.current < 2000) return;

      try {
        const res = await api.get(`/projects/${projectId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const remoteCodeMap = res.data?.project?.codeData;
        const incomingSnapshot = JSON.stringify(remoteCodeMap);
        const currentSnapshot = prevCodeSnapshotRef.current;

        if (incomingSnapshot !== currentSnapshot) {
          console.log('📥 Synced from server');
          setCodeByLanguage(remoteCodeMap);
          prevCodeSnapshotRef.current = incomingSnapshot;
        }
      } catch (err) {
        console.error('🔁 Polling error:', err);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [projectId, token]);

  const runCode = async () => {
    const code = codeByLanguage[currentLanguage];
    setIsRunning(true);
    setOutput('');

    try {
      const res = await api.post('/execute', {
        language: currentLanguage,
        code,
        stdin: input,
      }, {
        headers: { 'Content-Type': 'application/json' },
      });

      const data = res.data;
      setOutput(data.run?.output ?? 'No output');
    } catch (err: unknown) {
      setOutput(`Network Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <CodeEditorContext.Provider
      value={{
        currentLanguage,
        setCurrentLanguage,
        codeByLanguage,
        updateCode,
        fontSize,
        setFontSize,
        input,
        setInput,
        output,
        setOutput,
        isRunning,
        runCode,
        projectName,
        projectId,
      }}
    >
      {children}
    </CodeEditorContext.Provider>
  );
};
