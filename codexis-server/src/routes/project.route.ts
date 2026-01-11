import { Router } from "express";
import {
  createProject,
  getAllProjects,
  getProjectById,
  deleteProject,
  getProjects,
  updateProjectCode,
  getProjectPeople,
  editProjectDetails,


} from "../controllers/project.controllers";

const router = Router();

router.post("/", createProject);
router.get("/", getProjects);
router.get("/all", getAllProjects);
router.get("/:id", getProjectById);
router.put("/:id", updateProjectCode);
router.put("/edit/:id",editProjectDetails)
router.delete("/:id", deleteProject);
router.get("/collaborators/:id", getProjectPeople);



export default router;
