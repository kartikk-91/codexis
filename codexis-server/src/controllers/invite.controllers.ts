import { Request, Response } from 'express';
import { PrismaClient } from '../generated/prisma';

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

const prisma = new PrismaClient();

export const acceptInvite = async (req: Request, res: Response) => {
  const { id } = req.params;
  const userId = req.userId;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });

  try {
    const project = await prisma.project.findUnique({
      where: { id },
      select: {
        id: true,
        type: true,
      },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const existingCollab = await prisma.collaboration.findUnique({
      where: {
        userId_projectId: {
          userId,
          projectId: id,
        },
      },
    });

    if (existingCollab) {
      return res
        .status(200)
        .json({ message: 'Already a collaborator', type: project.type });
    }

    await prisma.collaboration.create({
      data: {
        userId,
        projectId: id,
      },
    });

    return res.status(200).json({
      message: 'Joined project successfully',
      type: project.type,
    });
  } catch (err) {
    console.error('Invite error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};
