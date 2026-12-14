"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SavedProject } from "@/types";
import { useProject } from "@/context/ProjectContext";
import {
  Eye,
  Edit3,
  Download,
  Trash2,
  Calendar,
  Layers,
  Ruler,
  Building,
  CheckCircle2,
  Clock,
  Compass,
} from "lucide-react";

interface ProjectCardProps {
  project: SavedProject;
  onDelete?: (id: string) => void;
  compact?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onDelete,
  compact = false,
}) => {
  const router = useRouter();
  const { loadProjectState } = useProject();
  const [isDeleting, setIsDeleting] = useState(false);

  const formatDate = (isoStr: string) => {
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return "Recent";
    }
  };

  const handleEdit = () => {
    loadProjectState(project.state);
    router.push("/wizard");
  };

  const handleView = () => {
    loadProjectState(project.state);
    router.push("/plan");
  };

  const handleDownload = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(
      JSON.stringify(
        {
          dossierName: project.name,
          plotSpecifications: {
            widthFt: project.plotWidth,
            depthFt: project.plotLength,
            landAreaSqFt: project.landArea,
            facing: project.state.plot.facing,
            setbacks: project.state.plot.setbacks,
          },
          architectureSpecifications: {
            houseType: project.houseType,
            floors: project.floors,
            rooms: project.state.rooms,
            parking: project.state.parking,
          },
          feasibilityReport: project.state.feasibility,
          constructionEstimates: {
            city: project.city,
            grade: project.grade,
            estimatedCostLakhs: project.estimatedCostLakhs,
          },
          generatedAt: project.createdAt,
          bylawStandard: "National Building Code (NBC) & Municipal Norms",
        },
        null,
        2
      )
    );
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${project.name.replace(/[^a-zA-Z0-9]/g, "_")}_Blueprint_Dossier.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleDeleteClick = () => {
    if (confirm(`Are you sure you want to delete "${project.name}"? This action cannot be undone.`)) {
      if (onDelete) {
        setIsDeleting(true);
        onDelete(project.id);
      }
    }
  };

  // Mini Visual Floor Plan SVG calculation
  const svgW = 280;
  const svgH = 160;
  const margin = 16;
  const boxW = svgW - margin * 2;
  const boxH = svgH - margin * 2;

  // Plinth box relative to aspect ratio
  const ratio = Math.min(boxW / (project.plotWidth || 30), boxH / (project.plotLength || 40));
  const plotW = (project.plotWidth || 30) * ratio;
  const plotH = (project.plotLength || 40) * ratio;
  const plotX = (svgW - plotW) / 2;
  const plotY = (svgH - plotH) / 2;

  const setbackFront = (project.state.plot?.setbacks?.front || 3.5) * ratio;
  const setbackRear = (project.state.plot?.setbacks?.rear || 2.5) * ratio;
  const setbackSide = (project.state.plot?.setbacks?.left || 2.5) * ratio;

  const plinthX = plotX + setbackSide;
  const plinthY = plotY + setbackFront;
  const plinthW = Math.max(20, plotW - setbackSide * 2);
  const plinthH = Math.max(20, plotH - (setbackFront + setbackRear));

  return (
    <div className="group bg-[#161c26] hover:bg-[#1a2230] border border-[#242e3f] hover:border-[#2563EB]/50 rounded-2xl p-5 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-blue-600/10 flex flex-col justify-between">
      <div>
        {/* Top Header: Badge & Date */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#2563EB]/15 text-blue-300 border border-[#2563EB]/30">
              {project.houseType}
            </span>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {project.floors === 1 ? "G (Single Floor)" : `G+${project.floors - 1} (${project.floors} Floors)`}
            </span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-slate-400">
            <Calendar className="w-3 h-3 text-slate-500" />
            <span>{formatDate(project.createdAt)}</span>
          </div>
        </div>

        {/* Project Name */}
        <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-300 transition-colors line-clamp-1 mb-2">
          {project.name}
        </h3>

        {/* Floor Plan Visual Preview SVG */}
        <div className="w-full h-36 bg-[#0f131a] rounded-xl border border-[#222a38] relative overflow-hidden flex items-center justify-center mb-4 group/svg">
          {/* Subtle Blueprint grid background */}
          <div className="absolute inset-0 bg-[radial-gradient(#2563EB_0.75px,transparent_0.75px)] [background-size:10px_10px] opacity-15" />

          <svg width={svgW} height={svgH} className="w-full h-full">
            {/* Compound Plot Boundary */}
            <rect
              x={plotX}
              y={plotY}
              width={plotW}
              height={plotH}
              fill="rgba(30, 41, 59, 0.4)"
              stroke="#475569"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              rx="3"
            />

            {/* Plinth / Built-up footprint */}
            <rect
              x={plinthX}
              y={plinthY}
              width={plinthW}
              height={plinthH}
              fill="rgba(37, 99, 235, 0.15)"
              stroke="#2563EB"
              strokeWidth="1.8"
              rx="3"
            />

            {/* Simulated Interior Room Divisions */}
            <line
              x1={plinthX}
              y1={plinthY + plinthH * 0.45}
              x2={plinthX + plinthW}
              y2={plinthY + plinthH * 0.45}
              stroke="#38bdf8"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <line
              x1={plinthX + plinthW * 0.5}
              y1={plinthY}
              x2={plinthX + plinthW * 0.5}
              y2={plinthY + plinthH * 0.45}
              stroke="#38bdf8"
              strokeWidth="1"
              strokeDasharray="2 2"
            />

            {/* Golden Core Room highlight (Living / Vastu Pooja) */}
            <rect
              x={plinthX + 4}
              y={plinthY + 4}
              width={Math.max(10, plinthW * 0.45 - 6)}
              height={Math.max(10, plinthH * 0.4 - 6)}
              fill="rgba(245, 158, 11, 0.18)"
              stroke="#F59E0B"
              strokeWidth="1"
              rx="2"
            />
          </svg>

          {/* Facing Orientation Pill */}
          <div className="absolute bottom-2 left-2 bg-[#161c26]/90 border border-slate-700/60 px-2 py-0.5 rounded text-[10px] text-slate-300 font-mono flex items-center gap-1">
            <Compass className="w-2.5 h-2.5 text-[#F59E0B]" />
            <span>{project.state.plot?.facing || "East"}-Facing</span>
          </div>

          {/* Estimated Cost Pill */}
          {project.estimatedCostLakhs && (
            <div className="absolute bottom-2 right-2 bg-[#161c26]/90 border border-[#2563EB]/40 px-2 py-0.5 rounded text-[10px] text-blue-300 font-semibold font-mono">
              ₹{project.estimatedCostLakhs} L
            </div>
          )}
        </div>

        {/* Specifications Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs mb-4 p-2.5 rounded-xl bg-[#111620] border border-[#1e2736]">
          <div>
            <span className="text-slate-400 block text-[10px]">Plot Dimensions:</span>
            <span className="font-semibold text-slate-200">
              {project.plotWidth}′ × {project.plotLength}′ ft
            </span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px]">Total Land Area:</span>
            <span className="font-semibold text-slate-200">
              {project.landArea.toLocaleString()} sq ft
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons Toolbar */}
      <div className="pt-3 border-t border-[#242e3f] grid grid-cols-2 sm:grid-cols-4 gap-1.5">
        {/* 1. View Project */}
        <button
          onClick={handleView}
          className="flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-[#2563EB] hover:bg-blue-600 text-white text-xs font-semibold shadow-sm transition-all active:scale-[0.98] cursor-pointer"
          title="Open in 2D Studio Viewer"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View</span>
        </button>

        {/* 2. Edit Project */}
        <button
          onClick={handleEdit}
          className="flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-[#1e293b] hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all active:scale-[0.98] cursor-pointer"
          title="Edit parameters in 5-Step Wizard"
        >
          <Edit3 className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span>Edit</span>
        </button>

        {/* 3. Download Floor Plan */}
        <button
          onClick={handleDownload}
          className="flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-[#1e293b] hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all active:scale-[0.98] cursor-pointer"
          title="Download Architectural Dossier JSON"
        >
          <Download className="w-3.5 h-3.5 text-blue-400" />
          <span>Export</span>
        </button>

        {/* 4. Delete Project */}
        <button
          onClick={handleDeleteClick}
          disabled={isDeleting}
          className="flex items-center justify-center gap-1 py-2 px-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 hover:text-rose-200 text-xs font-semibold border border-rose-500/25 transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50"
          title="Delete this project permanently"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
};

