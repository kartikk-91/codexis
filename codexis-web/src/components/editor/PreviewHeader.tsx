import { ArrowLeft, ArrowRight, RefreshCw, Lock } from "lucide-react";

const PreviewHeader = () => {
  return (
    <div className="flex items-center gap-2 px-3 h-12 bg-[#0f172a] border-b border-[#1e293b]">
      {/* Back / Forward */}
      <div className="flex gap-1">
        <button className="p-1 rounded hover:bg-[#1e293b]">
          <ArrowLeft size={16} className="text-gray-400" />
        </button>
        <button className="p-1 rounded hover:bg-[#1e293b]">
          <ArrowRight size={16} className="text-gray-400" />
        </button>
      </div>

      {/* Refresh */}
      <button className="p-1 rounded hover:bg-[#1e293b]">
        <RefreshCw size={16} className="text-gray-400" />
      </button>

      {/* Search bar */}
      <div className="flex items-center gap-2 flex-1 bg-[#1e293b] px-2 py-2 rounded-lg text-gray-300 text-sm">
        <Lock size={14} className="text-green-500" />
        <span className="truncate">localhost:3000/preview</span>
      </div>
    </div>
  );
};

export default PreviewHeader;
