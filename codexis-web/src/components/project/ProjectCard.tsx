import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../ui/card";
import { Button } from "../ui/button";
import { Pencil, Share2, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

type ProjectCardProps = {
  project: {
    id: string;
    name: string;
    description: string;
    updatedAt: string;
    type: "CODE" | "WEB";
  };
};

export function ProjectCard({ project }: ProjectCardProps) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    const route = `/${project.type.toLowerCase()}/${project.id}`;
    navigate(route);
  };

  return (
    <Card
      onClick={handleCardClick}
      className="w-full bg-[rgba(15,25,35,0.4)] backdrop-blur-md border border-[rgba(255,255,255,0.05)] rounded-lg cursor-pointer transition-all hover:backdrop-blur-lg hover:bg-[rgba(15,25,35,0.6)]"
    >
      <CardHeader>
        <div className="w-full h-44 rounded-md bg-[rgba(20,30,45,0.3)] backdrop-blur-sm border border-[rgba(255,255,255,0.05)] flex items-center justify-center text-sm text-white/30 select-none">
          Live Preview
        </div>
      </CardHeader>

      <CardContent>
        <CardTitle className="text-white text-lg font-semibold">{project.name}</CardTitle>
        <CardDescription className="text-white/70 text-sm mt-1">
          {project.description || "No description provided."}
        </CardDescription>
      </CardContent>

      <CardFooter className="flex items-center justify-between text-xs text-white/50 mt-2">
        <span>Updated: {project.updatedAt}</span>
        <div
          className="flex gap-4 items-center text-white/50"
          onClick={(e) => e.stopPropagation()}
        >
          <Button
            variant="ghost"
            size="icon"
            className="hover:text-cyan-400 p-0 transition-colors"
            aria-label="Edit project"
          >
            <Pencil size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hover:text-cyan-400 p-0 transition-colors"
            aria-label="Share project"
          >
            <Share2 size={16} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="hover:text-red-400 p-0 transition-colors"
            aria-label="Delete project"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
