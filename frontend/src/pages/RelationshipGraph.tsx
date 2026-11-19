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
      case 'Student': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Alumni': return 'bg-gold-100 text-gold-900 border-gold-400';
      case 'Company': return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Skill': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Department': return 'bg-navy-100 text-navy-900 border-navy-300';
      default: return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
            Signature Innovation B
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
            Relationship Intelligence Graph
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Explainable institutional knowledge graph connecting students, alumni, employers, research, and skills.
        </p>
      </div>

      {/* AI Insights Card */}
      {graphData?.insights && (
        <div className="bg-gradient-to-r from-navy-950 to-navy-900 rounded-2xl border border-gold-500/30 p-5 text-white shadow-xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400">
            <Sparkles className="w-4 h-4" /> Graph Reasoning Insights
          </div>
          <div className="space-y-1">
            {graphData.insights.map((ins, idx) => (
              <div key={idx} className="text-xs text-slate-200 flex items-start gap-2">
                <span className="text-gold-400 font-bold">•</span>
                <span>{ins}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Graph Canvas Presentation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Node Grid Canvas */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Share2 className="w-4 h-4 text-navy-900" />
              <h3 className="text-sm font-bold text-navy-950">Graph Nodes ({graphData?.nodes?.length || 0})</h3>
            </div>
            <span className="text-xs text-slate-400">Click any node to inspect relationships</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {graphData?.nodes?.map((node) => (
              <div
                key={node.id}
                onClick={() => setSelectedNode(node)}
                className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                  selectedNode?.id === node.id
                    ? 'ring-2 ring-gold-500 border-gold-500 shadow-md font-bold'
                    : 'border-slate-200 hover:border-slate-300'
                } ${getNodeColor(node.type)}`}
              >
                <div className="text-[10px] uppercase font-bold tracking-wider opacity-75">{node.type}</div>
                <div className="text-xs font-bold truncate mt-0.5">{node.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Node Inspector */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Node Details</span>
            <h3 className="text-base font-bold text-navy-950 mt-1">{selectedNode?.label}</h3>
            <span className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded mt-1 border ${selectedNode ? getNodeColor(selectedNode.type) : ''}`}>
              {selectedNode?.type}
            </span>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Verified Edges & Links</h4>
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {graphData?.links
                ?.filter(l => l.source === selectedNode?.id || l.target === selectedNode?.id)
                .map((link, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-navy-900">{link.relationship.replace('_', ' ')}</span>
                      <span className="text-[10px] font-mono text-gold-700">weight: {link.strength}</span>
                    </div>
                    {link.explanation && (
                      <p className="text-[11px] text-slate-600 italic">"{link.explanation}"</p>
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
