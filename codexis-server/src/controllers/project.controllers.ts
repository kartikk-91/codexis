import { Request, Response } from "express";
import { PrismaClient } from "../generated/prisma";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

const prisma = new PrismaClient();

export const createProject = async (req: Request, res: Response) => {
  try {
    const { name, description, type, visibility } = req.body;
    const codeData = {
      python: "",
      java: "",
      javascript: "",
      typescript: "",
      c:"",
      cpp: "",
      csharp: "",
      go: "",
      ruby: "",
      rust: "",
    };
    const webData={
      HTML: "",
      CSS: "",
      JavaScript: "",
    }
    const userId = req.userId;
    console.log("Creating Project")

    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const newProject = await prisma.project.create({
      data: {
        name,
        description,
        type,
        visibility,
        codeData: type === 'WEB' ? webData : codeData,
        creator: {
          connect: { id: userId },
        },
        collaborators: {
          create: {
            user: {
              connect: { id: userId },
            },
          },
        },
      },
    });

    return res.status(201).json({ message: "Project created", project: newProject });
  } catch (error) {
    console.error("Create project error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};


export const getProjects = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

    const projects = await prisma.project.findMany({
      where: {
        OR: [
          { creatorId: userId },
          { collaborators: { some: { userId } } },
        ],
      },
      include: {
        creator: { select: { id: true, username: true } },
        collaborators: true,
      },
      orderBy: { updatedAt: "desc" },
    });

    return res.status(200).json({ projects });
  } catch (error) {
    console.error("Get projects error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const updateProjectCode = async (req: Request, res: Response) => {
  const projectId = req.params.id;
  const { codeData } = req.body;

  if (!codeData || typeof codeData !== 'object') {
    return res.status(400).json({ error: 'Invalid code data format' });
  }

  try {
    const project = await prisma.project.update({
      where: { id: projectId },
      data: { codeData },
    });

    return res.status(200).json({ message: 'Code updated', project });
  } catch (error: any) {
    console.error('[updateProjectCode]', error);
    return res.status(500).json({ error: 'Failed to update code' });
  }
};



export const updateProject = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;
    const userId = req.userId;
    const { name, description, type, visibility, codeData } = req.body;

    const project = await prisma.project.findUnique({ where: { id: projectId } });

    if (!project) return res.status(404).json({ error: "Project not found" });
    if (project.creatorId !== userId) return res.status(403).json({ error: "Forbidden" });

    const updated = await prisma.project.update({
      where: { id: projectId },
      data: { name, description, type, visibility, codeData },
    });

    return res.status(200).json({ message: "Project updated", project: updated });
  } catch (error) {
    console.error("Update project error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};


export const deleteProject = async (req: Request, res: Response) => {
  try {
    const { id: projectId } = req.params;
    const userId = req.userId;

    if (!projectId) return res.status(400).json({ error: "Project ID is required" });

    const project = await prisma.project.findUnique({ where: { id: projectId } });

    if (!project) return res.status(404).json({ error: "Project not found" });
    if (project.creatorId !== userId) return res.status(403).json({ error: "Forbidden" });

    await prisma.collaboration.deleteMany({
      where: { projectId },
    });

    await prisma.project.delete({ where: { id: projectId } });

    return res.status(200).json({ message: "Project deleted" });
  } catch (error) {
    console.error("Delete project error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getProjectById = async (req: Request, res: Response) => {
  try {
    const { id: projectId } = req.params;
    if (!projectId) return res.status(400).json({ error: "Project ID is required" });
    const userId = req.userId;

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        creator: true,
        collaborators: true,
      },
    });

    if (!project) return res.status(404).json({ error: "Project not found" });

    const isAllowed =
      project.creatorId === userId ||
      project.collaborators.some((collab) => collab.userId === userId);

    if (!isAllowed) return res.status(403).json({ error: "Forbidden" });

    return res.status(200).json({ project });
  } catch (error) {
    console.error("Get project by ID error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};


export const getAllProjects = async (req: Request, res: Response) => {
  try {
    const projects = await prisma.project.findMany({
      where: { visibility: "PUBLIC" },
      include: {
        creator: { select: { id: true, username: true } },
      },
      orderBy: { updatedAt: "desc" },
    });

    return res.status(200).json({ projects });
  } catch (error) {
    console.error("Get all public projects error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};



export const getProjectPeople = async (req: Request, res: Response) => {
  const { id: projectId } = req.params;

  try {
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        creator: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
        collaborators: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        },
      },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    const creator = project.creator;
    const collaborators = project.collaborators.map((collab) => collab.user);

    return res.status(200).json({ creator, collaborators });
  } catch (err) {
    console.error('Fetch people error:', err);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const editProjectDetails = async (req: Request, res: Response) => {

  try {
    const { id: projectId } = req.params;
    const userId = req.userId; 

    if (!projectId) return res.status(400).json({ error: "Project ID is required" });
    if (!userId) return res.status(401).json({ error: "Unauthorized" });

  
    const { name, description, visibility } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Project name is required" });
    }


    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    if (project.creatorId !== userId) {
      return res.status(403).json({ error: "Forbidden: only project creator can edit" });
    }
    const updatedProject = await prisma.project.update({
      where: { id: projectId },
      data: {
        name,
        description,
        visibility,
      },
    });

    return res.status(200).json({ message: "Project updated", project: updatedProject });
  } catch (error) {
    console.error("Edit project error:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};