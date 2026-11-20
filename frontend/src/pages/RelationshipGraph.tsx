import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import {
  Share2,
  Sparkles,
  Layers,
  Network,
  Users,
  Building,
  Target,
  BookOpen
} from 'lucide-react';

export const RelationshipGraph: React.FC = () => {
  const [graphData, setGraphData] = useState<{ nodes: any[]; links: any[]; insights: string[] } | null>(null);
  const [selectedNode, setSelectedNode] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    api.getRelationshipGraph().then(res => {
      setGraphData(res);
      if (res.nodes.length > 0) setSelectedNode(res.nodes[0]);
      setIsLoading(false);
    });
  }, []);

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'Student': return 'bg-sky-500/10 text-sky-300 border-sky-500/30';
      case 'Alumni': return 'bg-amber-400/10 text-amber-300 border-amber-400/30';
      case 'Company': return 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30';
      case 'Skill': return 'bg-purple-500/10 text-purple-300 border-purple-500/30';
      case 'Department': return 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30';
      default: return 'bg-white/[0.04] text-slate-300 border-white/[0.08]';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Signature Innovation B
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Relationship Intelligence Graph
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Explainable institutional knowledge graph connecting students, alumni, employers, research, and skills.
        </p>
      </div>

      {/* AI Insights Card */}
      {graphData?.insights && (
        <div className="glass-card-elevated rounded-2xl p-5 text-white space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Sparkles className="w-4 h-4 text-amber-400" /> Graph Reasoning Insights
          </div>
          <div className="space-y-1.5">
            {graphData.insights.map((ins, idx) => (
              <div key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>{ins}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Graph Canvas Presentation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Node Grid Canvas */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
            <div className="flex items-center gap-2">
              <Share2 className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold text-white">Graph Nodes ({graphData?.nodes?.length || 0})</h3>
            </div>
            <span className="text-xs text-slate-400">Click any node to inspect relationships</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {graphData?.nodes?.map((node) => (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                  selectedNode?.id === node.id
                    ? 'ring-2 ring-amber-400/70 border-amber-400 shadow-md shadow-amber-400/10 font-bold'
                    : 'hover:border-white/[0.2]'
                } ${getNodeColor(node.type)}`}
              >
                <div className="text-[10px] uppercase font-bold tracking-wider opacity-80">{node.type}</div>
                <div className="text-xs font-bold truncate mt-1">{node.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Node Inspector */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="border-b border-white/[0.08] pb-3.5">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Node Details</span>
            <h3 className="text-base font-bold text-white mt-1">{selectedNode?.label}</h3>
            <span className={`inline-block text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full mt-1.5 border ${selectedNode ? getNodeColor(selectedNode.type) : ''}`}>
              {selectedNode?.type}
            </span>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider">Verified Edges & Links</h4>
            <div className="space-y-2.5 max-h-72 overflow-y-auto">
              {graphData?.links
                ?.filter(l => l.source === selectedNode?.id || l.target === selectedNode?.id)
                .map((link, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl glass-inner text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{link.relationship.replace('_', ' ')}</span>
                      <span className="text-[10px] font-mono text-amber-400">strength: {link.strength}</span>
                    </div>
                    {link.explanation && (
                      <p className="text-[11px] text-slate-400 italic">"{link.explanation}"</p>
                    )}
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
