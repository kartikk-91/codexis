export interface User {
  id: string;
  username: string;
}

export interface Collaborator {
  userId: string;
}

export type ProjectType = 'CODE' | 'WEB';
export type Visibility = 'PUBLIC' | 'PRIVATE';

export interface Project {
  id: string;
  name: string;
  description: string | null;
  updatedAt: string;
  type: ProjectType;
  visibility: Visibility;
  creator: User;
  collaborators: Collaborator[];
}
