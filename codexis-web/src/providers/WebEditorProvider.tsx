import React, { useState, useEffect, useRef } from 'react';
import debounce from 'lodash.debounce';

import type {
  WebCodeEditorContextType,
  WebCodeMap,
  WebSupportedLanguage,
} from '../types/editor-web';
import api from '@/api/axios-instance';
import { useAuth } from '@/hooks/useAuth';
import { WebEditorContext } from '@/contexts/WebEditorContext';

interface Props {
  children: React.ReactNode;
  projectId: string;
}

export const WebEditorProvider = ({ children, projectId }: Props) => {
  // Allowed languages for web editor only
  const webLanguages: WebSupportedLanguage[] = ['html', 'css', 'javascript'];

  // Default to 'html' on load
  const [currentLanguage, setCurrentLanguage] = useState<WebSupportedLanguage>('html');
  const [fontSize, setFontSize] = useState<number>(14);
  const [projectName, setProjectName] = useState<string>('');
  const [input, setInput] = useState<string>(''); // Optional, if you want stdin-like input
  const [output, setOutput] = useState<string>(''); // Optional output for runCode, preview, etc
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const { accessToken: token } = useAuth();

  // Initialize code map only with web languages
  const [codeByLanguage, setCodeByLanguage] = useState<WebCodeMap>({
    html: '',
    css: '',
    javascript: '',
  });

  const prevCodeSnapshotRef = useRef<string>('');
  const isUserEditingRef = useRef<boolean>(false);
  const lastEditTimestampRef = useRef<number>(0);
  const [isHydrated, setIsHydrated] = useState<boolean>(false);

  const updateCode: WebCodeEditorContextType['updateCode'] = (lang, code) => {
    if (!webLanguages.includes(lang)) return; // ignore unsupported languages
    isUserEditingRef.current = true;
    lastEditTimestampRef.current = Date.now();
    setCodeByLanguage((prev) => ({ ...prev, [lang]: code }));
  };

  const autoSave = useRef(
    debounce(async (codeMap: WebCodeMap) => {
      if (!projectId) return;
      try {
        await api.put(
          `/projects/${projectId}`,
          { codeData: codeMap },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log('✅ Auto-saved snapshot');
      } catch (err) {
        console.error('❌ Auto-save failed:', err);
      }
    }, 1000)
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
          const filteredCodeData: WebCodeMap = {
            html: data.project.codeData.html || '',
            css: data.project.codeData.css || '',
            javascript: data.project.codeData.javascript || '',
          };
          setCodeByLanguage(filteredCodeData);
          prevCodeSnapshotRef.current = JSON.stringify(filteredCodeData);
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

  useEffect(() => {
    const interval = setInterval(async () => {
      const now = Date.now();

      if (isUserEditingRef.current && now - lastEditTimestampRef.current < 2000) return;

      try {
        const res = await api.get(`/projects/${projectId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const remoteCodeMap = res.data?.project?.codeData;
        if (!remoteCodeMap) return;

        const filteredRemoteCode: WebCodeMap = {
          html: remoteCodeMap.html || '',
          css: remoteCodeMap.css || '',
          javascript: remoteCodeMap.javascript || '',
        };

        const incomingSnapshot = JSON.stringify(filteredRemoteCode);
        const currentSnapshot = prevCodeSnapshotRef.current;

        if (incomingSnapshot !== currentSnapshot) {
          console.log('📥 Synced from server');
          setCodeByLanguage(filteredRemoteCode);
          prevCodeSnapshotRef.current = incomingSnapshot;
        }
      } catch (err) {
        console.error('🔁 Polling error:', err);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [projectId, token]);

  const runCode = async () => {
    setIsRunning(true);
    setOutput('');
    setTimeout(() => setIsRunning(false), 300);
  };

  return (
    <WebEditorContext.Provider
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
    </WebEditorContext.Provider>
  );
};
