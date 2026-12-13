"use client";

import React, { useState } from "react";
import { Server, Database, Cpu, Layers, Activity, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface SystemNode {
  id: string;
  name: string;
  role: string;
  badge: string;
  icon: React.ElementType;
  tech: string;
  status: string;
  accent: "emerald" | "blue" | "amber";
}

const NODES: SystemNode[] = [
  {
    id: "client",
    name: "Client Layer",
    role: "Next.js / React 19 UI",
    badge: "Frontend",
    icon: Layers,
    tech: "SSR & WebSocket Stream",
    status: "Active",
    accent: "emerald",
  },
  {
    id: "gateway",
    name: "API & Event Broker",
    role: "Node.js / Express Gateway",
    badge: "Backend",
    icon: Server,
    tech: "REST + Socket.IO + JWT",
    status: "Active",
    accent: "blue",
  },
  {
    id: "ai-tool",
    name: "Agentic Tool Engine",
    role: "Gemini API Tool Calling",
    badge: "GenAI",
    icon: Cpu,
    tech: "Multi-turn Agent Loop",
    status: "Active",
    accent: "amber",
  },
  {
    id: "data",
    name: "Storage & Cache",
    role: "PostgreSQL + Redis",
    badge: "Persistence",
    icon: Database,
    tech: "Prisma ORM & In-Memory",
    status: "Synced",
    accent: "blue",
  },
];

export function ArchitectureMotif() {
  const [activeNode, setActiveNode] = useState<string>("client");

  const activeData = NODES.find((n) => n.id === activeNode) || NODES[0];

  return (
    <div className="w-full max-w-lg lg:max-w-none bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs overflow-hidden transition-all duration-300">
      {/* Top Header Bar */}
      <div className="px-4 py-3 bg-slate-50/80 dark:bg-slate-950/80 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 inline-block shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 inline-block shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-700 inline-block shrink-0" />
          <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-400 ml-1.5 flex items-center gap-1.5 truncate">
            <Activity className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 animate-pulse shrink-0" />
            <span className="truncate">system_topology.arch</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/60 dark:border-emerald-800/80">
            <Zap className="w-3 h-3" />
            Interactive
          </span>
        </div>
      </div>

      {/* Interactive Topology Graph */}
      <div className="p-4 sm:p-6 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {NODES.map((node) => {
            const Icon = node.icon;
            const isSelected = activeNode === node.id;
            return (
              <button
                key={node.id}
                onClick={() => setActiveNode(node.id)}
                className={cn(
                  "p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer focus-ring flex flex-col justify-between min-w-0",
                  isSelected
                    ? "bg-slate-900 dark:bg-slate-800 text-white border-slate-900 dark:border-slate-700 shadow-sm"
                    : "bg-slate-50/60 dark:bg-slate-950/60 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 text-slate-800 dark:text-slate-200 border-slate-200/80 dark:border-slate-800"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={cn(
                      "p-1.5 rounded-lg",
                      isSelected
                        ? "bg-slate-800 dark:bg-slate-700 text-emerald-400"
                        : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={cn(
                      "text-[10px] font-mono font-medium px-1.5 py-0.5 rounded",
                      isSelected
                        ? "bg-slate-800 dark:bg-slate-700 text-slate-300"
                        : "bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                    )}
                  >
                    {node.badge}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-xs leading-snug">{node.name}</div>
                  <div
                    className={cn(
                      "text-[11px] mt-0.5 truncate font-mono",
                      isSelected ? "text-slate-300" : "text-slate-500 dark:text-slate-400"
                    )}
                  >
                    {node.tech}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Telemetry Panel */}
        <div className="p-3.5 sm:p-4 rounded-xl bg-slate-900 dark:bg-slate-950 text-slate-100 font-mono text-xs border border-slate-800 dark:border-slate-800/80 space-y-2.5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-semibold">{activeData.name}</span>
            </div>
            <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              {activeData.status}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-0.5">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase tracking-wider">Responsibility</span>
              <span className="text-slate-200 font-medium">{activeData.role}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase tracking-wider">Implementation</span>
              <span className="text-slate-200 font-medium">{activeData.tech}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
