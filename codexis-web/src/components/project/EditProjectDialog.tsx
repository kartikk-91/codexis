'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import api from '@/api/axios-instance';
import { useAuth } from '@/hooks/useAuth';
import type { Project, Visibility } from '@/types/project';

interface EditProjectDialogProps {
  project: Project;
  onUpdate: (updatedProject: Project) => void;
  open: boolean;
  onClose: () => void;
}

const EditProjectDialog: React.FC<EditProjectDialogProps> = ({
  project,
  onUpdate,
  open,
  onClose,
}) => {
  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description ?? '');
  const [visibility, setVisibility] = useState<Visibility>(project.visibility);
  const [loading, setLoading] = useState(false);
  const { accessToken: token } = useAuth();

  // Sync dialog fields whenever project changes or dialog opens
  useEffect(() => {
    if (open) {
      setName(project.name);
      setDescription(project.description ?? '');
      setVisibility(project.visibility);
    }
  }, [project, open]);

  const handleSubmit = async () => {
    if (!token) {
      console.error('No access token found');
      return;
    }
    setLoading(true);

    try {
      const response = await api.put(
        `/projects/edit/${project.id}`,
        {
          name,
          description,
          visibility,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedProject: Project = response.data.project;
      onUpdate(updatedProject);
      onClose();
    } catch (err) {
      console.error('Failed to update project', err);
      alert('Failed to update project.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-[425px] bg-[#121214] backdrop-blur-md border border-white/20 rounded-xl shadow-lg">
        <DialogHeader>
          <DialogTitle className="text-white text-xl font-semibold">Edit Project</DialogTitle>
          <DialogDescription className="text-gray-400">
            Update your project details here.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-5 py-4">
          <div className="grid gap-1">
            <Label htmlFor="name" className="text-white font-medium">
              Project Name
            </Label>
            <Input
              id="name"
              placeholder="Project Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-[#1E1E2F] border border-white/20 text-white placeholder-white/50 focus:ring-cyan-500"
              disabled={loading}
            />
          </div>

          <div className="grid gap-1">
            <Label htmlFor="description" className="text-white font-medium">
              Description <span className="text-gray-500">(optional)</span>
            </Label>
            <Textarea
              id="description"
              placeholder="Project Description"
              className="min-h-[100px] max-h-[150px] w-full max-w-[600px] resize-y bg-[#1E1E2F] border border-white/20 text-white placeholder-white/50 focus:ring-cyan-500"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="grid gap-1">
            <Label htmlFor="visibility" className="text-white font-medium">
              Visibility
            </Label>
            <Select
              value={visibility}
              onValueChange={(val: Visibility) => setVisibility(val)}
              disabled={loading}
            >
              <SelectTrigger
                id="visibility"
                className="bg-[#1E1E2F] border border-white/20 text-white placeholder-white/50 focus:ring-cyan-500"
              >
                <SelectValue placeholder="Select visibility" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="PUBLIC">Public (anyone with link)</SelectItem>
                <SelectItem value="PRIVATE">Private (only invited users)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter className="pt-0 flex justify-end gap-3">
          <DialogClose asChild>
            <Button
              variant="outline"
              className="text-white border-white/30 hover:border-white/50 hover:bg-white/10"
              disabled={loading}
            >
              Cancel
            </Button>
          </DialogClose>
          <Button
            className="bg-cyan-600 hover:bg-cyan-500 text-white transition duration-300"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditProjectDialog;
