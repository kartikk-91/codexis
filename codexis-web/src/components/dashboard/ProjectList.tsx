import api from '@/api/axios-instance';
import { useAuth } from '@/hooks/useAuth';
import { ChevronRight, Pencil, Trash2, Folder, Globe } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DeleteDialog from './DeleteDialog';
import EditProjectDialog from '../project/EditProjectDialog';
import type { Project } from '@/types/project';

const ProjectList = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { accessToken: token } = useAuth();
  const navigate = useNavigate();

 
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        if (!token) {
          console.error('No access token found');
          return;
        }

        const res = await api.get('/projects', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setProjects(res.data.projects || []);
      } catch (err) {
        console.error('Error fetching projects', err);
        setError('Failed to load projects');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, [token]);

  const openDeleteDialog = (id: string) => {
    setDeletingProjectId(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (!deletingProjectId) return;
    setDeleteLoading(true);
    try {
      await api.delete(`/projects/${deletingProjectId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProjects((prev) => prev.filter((p) => p.id !== deletingProjectId));
      setDeleteDialogOpen(false);
      setDeletingProjectId(null);
    } catch (err) {
      console.error('Error deleting project', err);
      alert('Failed to delete project.');
    } finally {
      setDeleteLoading(false);
    }
  };

  const cancelDelete = () => {
    setDeleteDialogOpen(false);
    setDeletingProjectId(null);
  };

  const handleEdit = (id: string) => {
    const projectToEdit = projects.find((p) => p.id === id);
    if (projectToEdit) {
      setEditingProject(projectToEdit);
    }
  };

  const handleProjectUpdate = (updatedProject: Project) => {
    setProjects((prev) => prev.map((p) => (p.id === updatedProject.id ? updatedProject : p)));
    setEditingProject(null);
  };

  const handleCardClick = (project: Project) => {
    if (project.type === 'CODE') {
      navigate(`/code/${project.id}`);
    } else {
      navigate(`/web/${project.id}`);
    }
  };

  return (
    <>
      <div
        className="h-full max-h-full p-4 rounded-xl w-full
                 bg-gradient-to-b from-[#0A0D12]/60 via-[#0A0D12]/40 to-[#0A0D12]/60
                 backdrop-blur-md backdrop-saturate-150
                 border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
      >
        <div className="text-white w-fit flex gap-2 items-center">
          <h4 className="text-lg font-semibold">Your Projects</h4>
          <ChevronRight size={18} />
        </div>

        {loading && <p className="text-gray-400 mt-4">Loading projects...</p>}
        {error && <p className="text-red-500 mt-4">{error}</p>}

        {!loading && !error && projects.length === 0 && (
          <p className="text-gray-400 mt-4">No projects found.</p>
        )}

        <div className="w-full h-[calc(100%-40px)] overflow-y-scroll no-scrollbar grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleCardClick(project)}
              className="w-full h-[160px] rounded-2xl p-4
                       bg-gradient-to-b from-[#0A0D12]/60 via-[#0A0D12]/40 to-[#0A0D12]/60
                       backdrop-blur-md border border-white/5
                       shadow-[0_8px_32px_rgba(0,0,0,0.4)] flex flex-col justify-between
                       cursor-pointer hover:bg-[#0A0D12]/50 transition"
            >
              <div>
                <div className="flex items-center gap-2">
                  {project.type === 'CODE' ? (
                    <Folder size={18} className="text-cyan-400" />
                  ) : (
                    <Globe size={18} className="text-cyan-400" />
                  )}
                  <h5 className="text-lg font-semibold text-white">{project.name}</h5>
                </div>
                <p className="text-sm text-gray-400 mt-1">
                  {project.description || 'No description provided.'}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Updated {new Date(project.updatedAt).toLocaleDateString()}
                </p>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEdit(project.id);
                  }}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition"
                >
                  <Pencil size={18} className="text-gray-300" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openDeleteDialog(project.id);
                  }}
                  className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition"
                >
                  <Trash2 size={18} className="text-red-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <DeleteDialog
        isOpen={deleteDialogOpen}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        message="Are you sure you want to delete this project? This action cannot be undone."
        loading={deleteLoading}
      />

      {editingProject && (
        <EditProjectDialog
          project={editingProject}
          onUpdate={handleProjectUpdate}
          open={!!editingProject}
          onClose={() => setEditingProject(null)}
        />
      )}
    </>
  );
};

export default ProjectList;
