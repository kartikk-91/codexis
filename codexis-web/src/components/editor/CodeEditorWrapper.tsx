import CodeEditor from '@/pages/CodeEditor';
import { CodeEditorProvider } from '@/providers/CodeEditorProvider';
import { useParams } from 'react-router-dom';


const CodeEditorWrapper = () => {
  const { id } = useParams<{ id: string }>();

  if (!id) return <div>Invalid project ID</div>;

  return (
    <CodeEditorProvider projectId={id}>
      <CodeEditor/>
    </CodeEditorProvider>
  );
};

export default CodeEditorWrapper;
