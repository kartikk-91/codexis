import WebEditor from '@/pages/WebEditor';
import { WebEditorProvider } from '@/providers/WebEditorProvider';
import { useParams } from 'react-router-dom';


const WebEditorWrapper = () => {
  const { id } = useParams<{ id: string }>();

  if (!id) return <div>Invalid project ID</div>;

  return (
    <WebEditorProvider projectId={id}>
      <WebEditor />
    </WebEditorProvider>
  );
};

export default WebEditorWrapper;
