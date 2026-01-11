import { ChevronRight, Folder, Globe } from 'lucide-react';
interface CommunityProject {
  id: string;
  name: string;
  description: string;
  updatedAt: string;
  type: 'CODE' | 'WEB';
  creator: { id: string; username: string };
}

const dummyProjects: CommunityProject[] = [
  {
    id: '1',
    name: 'Awesome Code Project',
    description: 'A collaborative coding project for the community.',
    updatedAt: new Date().toISOString(),
    type: 'CODE',
    creator: { id: 'u1', username: 'DevMaster' }
  },
  {
    id: '2',
    name: 'Cool Web Design',
    description: 'A sleek and modern community web design.',
    updatedAt: new Date().toISOString(),
    type: 'WEB',
    creator: { id: 'u2', username: 'PixelPro' }
  },
  {
    id: '3',
    name: 'AI Chatbot Engine',
    description: 'An open-source chatbot engine powered by GPT-like models.',
    updatedAt: new Date().toISOString(),
    type: 'CODE',
    creator: { id: 'u3', username: 'CodeWizard' }
  },
  {
    id: '4',
    name: 'Portfolio Website Template',
    description: 'A minimal and elegant portfolio template for developers.',
    updatedAt: new Date().toISOString(),
    type: 'WEB',
    creator: { id: 'u4', username: 'DesignGuru' }
  },
  {
    id: '5',
    name: 'Stock Market Tracker',
    description: 'Real-time stock market tracking app built with React.',
    updatedAt: new Date().toISOString(),
    type: 'CODE',
    creator: { id: 'u5', username: 'TraderJoe' }
  },
  {
    id: '6',
    name: 'Food Delivery Landing Page',
    description: 'Responsive landing page for a food delivery startup.',
    updatedAt: new Date().toISOString(),
    type: 'WEB',
    creator: { id: 'u6', username: 'UIQueen' }
  },
  {
    id: '7',
    name: 'Task Management CLI',
    description: 'A powerful command-line tool to manage tasks and notes.',
    updatedAt: new Date().toISOString(),
    type: 'CODE',
    creator: { id: 'u7', username: 'TerminalNinja' }
  },
  {
    id: '8',
    name: 'Event Management Website',
    description: 'A full-stack app to manage and showcase events.',
    updatedAt: new Date().toISOString(),
    type: 'WEB',
    creator: { id: 'u8', username: 'EventMaster' }
  }
];

const Community = () => {
  const handleProjectClick = (projectId: string) => {
    console.log(`Clicked project ID: ${projectId}`);
    // You can replace this with navigation logic
    // e.g., navigate(`/community/${projectId}`);
  };

  return (
    <div
      className="h-full max-h-full  p-4 rounded-xl w-full
                 bg-gradient-to-b from-[#0A0D12]/60 via-[#0A0D12]/40 to-[#0A0D12]/60
                 backdrop-blur-md backdrop-saturate-150
                 border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
    >
      <div className="text-white w-fit flex gap-2 items-center">
        <h4 className="text-lg font-semibold">Community</h4>
        <ChevronRight size={18} />
      </div>

      <div className="w-full h-[calc(100%-40px)] overflow-y-scroll no-scrollbar grid grid-cols-1 gap-4 mt-4">
        {dummyProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => handleProjectClick(project.id)}
            className="w-full h-[160px] rounded-2xl p-4
                       bg-gradient-to-b from-[#0A0D12]/60 via-[#0A0D12]/40 to-[#0A0D12]/60
                       backdrop-blur-md border border-white/5
                       shadow-[0_8px_32px_rgba(0,0,0,0.4)]
                       flex flex-col justify-between
                       cursor-pointer hover:bg-[#0A0D12]/70 transition-colors"
          >
            <div className="flex items-center gap-2">
              {project.type === 'CODE' ? (
                <Folder size={18} className="text-cyan-400" />
              ) : (
                <Globe size={18} className="text-cyan-400" />
              )}
              <h5 className="text-lg font-semibold text-white">
                {project.name}
              </h5>
            </div>
            <p className="text-sm text-gray-400 mt-1">
              {project.description || 'No description provided.'}
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Created by: <span className="text-gray-300">{project.creator.username}</span>
            </p>
            <p className="text-xs text-gray-500">
              Updated {new Date(project.updatedAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;
