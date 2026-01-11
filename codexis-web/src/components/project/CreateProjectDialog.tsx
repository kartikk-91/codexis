'use client';
import  { useState } from 'react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import api from '@/api/axios-instance';
import { useAuth } from '@/hooks/useAuth';
import DialogButton from '../dashboard/DialogButton';

const CreateProjectDialog = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('CODE');
  const [visibility, setVisibility] = useState('PRIVATE');
  const { accessToken: token } = useAuth();

  const handleCreateRoom = async () => {
    try {
      if (!token) {
        console.error('No access token found');
        return;
      }
      const response = await api.post(
        '/projects',
        {
          name,
          description,
          type,
          visibility,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log('Project Created:', response.data.project);
    } catch {
      console.log('Error creating project');
    }
  };

  return (
    <div className="w-fit h-fit max-h-screen max-w-screen font-inter">
      <Dialog>
        <DialogTrigger asChild>
           <DialogButton/>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] bg-[#121214] backdrop-blur-md border border-white/20 rounded-xl shadow-lg">
          <DialogHeader>
            <DialogTitle className="text-white text-xl font-semibold">Create New Room</DialogTitle>
            <DialogDescription className="text-gray-400">
              Spin up a new coding space where you and your collaborators can build in real time.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-5 py-4">
            <div className="grid gap-1">
              <Label htmlFor="name" className="text-white font-medium">
                Room Name
              </Label>
              <Input
                id="name"
                placeholder="e.g., AI Codegen Project"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-[#1E1E2F] border border-white/20 text-white placeholder-white/50 focus:ring-cyan-500"
              />
            </div>

            <div className="grid gap-1">
              <Label htmlFor="description" className="text-white font-medium">
                Description <span className="text-gray-500">(optional)</span>
              </Label>
              <Textarea
                id="description"
                placeholder="What’s this room about?"
                className="min-h-[100px] max-h-[150px] w-full max-w-[600px] resize-y bg-[#1E1E2F] border border-white/20 text-white placeholder-white/50 focus:ring-cyan-500"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid gap-1">
              <Label htmlFor="type" className="text-white font-medium">
                Room Type
              </Label>
              <Select defaultValue={type} onValueChange={setType}>
                <SelectTrigger
                  id="type"
                  className="bg-[#1E1E2F] border border-white/20 text-white placeholder-white/50 focus:ring-cyan-500"
                >
                  <SelectValue placeholder="Select room type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CODE">Code (Compiler Support)</SelectItem>
                  <SelectItem value="WEB">Web (HTML/CSS/JS)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-1">
              <Label htmlFor="visibility" className="text-white font-medium">
                Visibility
              </Label>
              <Select defaultValue={visibility} onValueChange={setVisibility}>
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
              <Button variant="outline" className="text-white border-white/30 hover:border-white/50 hover:bg-white/10">
                Cancel
              </Button>
            </DialogClose>
            <Button
              className="bg-cyan-600 hover:bg-cyan-500 text-white transition duration-300"
              onClick={handleCreateRoom}
              type="button"
            >
              Create Room
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CreateProjectDialog;
