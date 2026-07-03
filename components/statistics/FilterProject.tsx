"use client";
import { getAllProjectsAction } from "@/server-actions/project/getAllProjects";
import React, { useEffect, useMemo, useRef, useState } from "react";
import toast from "react-hot-toast";
import DropDownIcon from "../icons/DropDownIcon";
import { useClickOutside } from "@/customHooks/useClickOutside";
import { useSearchParams } from "next/navigation";

type Props = {
  updateQuery: (params: Record<string, string | null>) => void;
  projectsOptions: { value: string | null; label: string }[];
};
export default function FilterProject({ updateQuery, projectsOptions }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();
  const projectIdUrl = searchParams.get("projectId") || null;
  const selectedProject = projectsOptions.find((project) => project.value === projectIdUrl) ?? {
    value: null,
    label: "All Projects",
  };
  const dropdownRef = useRef<HTMLDivElement>(null);

  useClickOutside({ ref: dropdownRef, isOpen, setIsOpen });

  const handleSelectProject = (project: any) => {
    updateQuery({
      projectId: project.value,
    })
    setIsOpen(false);
  };
  return (
    <div ref={dropdownRef} className="relative w-full md:w-[220px]">
      <button
        style={{
          lineHeight: "20px",
        }}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`
                  flex
                  w-full
                  items-center
                  justify-between
                  gap-3
                  rounded-md
                  px-3
                  py-3
                  border border-gray-200
                  text-[13px]
                  font-medium
                  text-main
                  capitalize
                  transition 
                  md:bg-white 
                  bg-[#F1F3FF]
                  hover:bg-gray-50  
                  hover:cursor-pointer

                `}
      >
        <span>{selectedProject?.label}</span>

        <DropDownIcon />
      </button>
      <div
        className={`absolute left-0 top-11 z-50 w-full max-h-[280px] overflow-y-auto rounded-md border border-gray-200 bg-white shadow-lg transition-all duration-200 ${
          isOpen ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"
        }`}
      >
        <ul className="divide-y divide-gray-100">
          {projectsOptions.map((project, index) => (
            <button
              key={project?.value!! + index}
              type="button"
              onClick={() => handleSelectProject(project)}
              className=" hover:cursor-pointer
                    w-full
                    px-4
                    py-3
                    text-left
                    text-sm
                    font-medium
                    text-[#434654]
                    transition-colors
                    duration-150
                    hover:bg-[#F5F7FA]
                    hover:text-primary
                  "
            >
              {project.label}
            </button>
          ))}
        </ul>
      </div>
    </div>
  );
}
