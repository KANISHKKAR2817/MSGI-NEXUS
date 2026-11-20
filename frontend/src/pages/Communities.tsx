import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CommunityItem } from '../types';
import { useAuth } from '../context/AuthContext';
import {
  MessageSquare,
  Users,
  Send,
  Heart,
  MessageCircle,
  Plus,
  Share2
} from 'lucide-react';

export const Communities: React.FC = () => {
  const { user } = useAuth();
  const [communities, setCommunities] = useState<CommunityItem[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string>('tokyo-tech-pioneers');
  const [posts, setPosts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showNewPost, setShowNewPost] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('Career, Tokyo');

  useEffect(() => {
    api.getCommunities().then(res => {
      setCommunities(res);
      if (res.length > 0) setSelectedSlug(res[0].slug);
    });
  }, []);

  const fetchPosts = (slug: string) => {
    setIsLoading(true);
    api.getCommunityPosts(slug).then(res => {
      setPosts(res);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  };

  useEffect(() => {
    if (selectedSlug) fetchPosts(selectedSlug);
  }, [selectedSlug]);

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    try {
      await api.createPost(selectedSlug, title, content, tags);
      setTitle('');
      setContent('');
      setShowNewPost(false);
      fetchPosts(selectedSlug);
    } catch (err) {
      console.error(err);
    }
  };

  const currentCommunity = communities.find(c => c.slug === selectedSlug);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Module 10
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Communities & Peer Knowledge Circles
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Batch cohorts, technical special interest groups, and regional chapters discussing industry insights.
        </p>
      </div>

      {/* Community Selectors */}
      <div className="flex gap-2.5 overflow-x-auto pb-2">
        {communities.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedSlug(c.slug)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
              selectedSlug === c.slug
                ? 'bg-amber-400/15 border border-amber-400/70 text-amber-300 shadow-md shadow-amber-400/10'
                : 'glass-inner border border-white/[0.08] text-slate-300 hover:text-white hover:border-amber-400/30'
            }`}
          >
            <Users className={`w-3.5 h-3.5 ${selectedSlug === c.slug ? 'text-amber-400' : 'text-slate-400'}`} />
            <span>{c.name}</span>
            <span className="text-[10px] font-normal text-slate-400 font-mono">({c.member_count})</span>
          </button>
        ))}
      </div>

      {/* Community Banner & Actions */}
      {currentCommunity && (
        <div className="glass-card-elevated rounded-2xl p-5.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-white">{currentCommunity.name}</h2>
            <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">{currentCommunity.description}</p>
          </div>
          <button
            onClick={() => setShowNewPost(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-4 h-4" /> Start Discussion
          </button>
        </div>
      )}

      {/* New Post Form */}
      {showNewPost && (
        <form onSubmit={handleCreatePost} className="glass-panel rounded-2xl p-6 space-y-3.5 animate-in fade-in border border-amber-400/30">
          <h3 className="text-xs font-bold uppercase text-amber-300 tracking-wider">Publish Discussion Post</h3>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post topic or question..."
            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20"
          />
          <textarea
            required
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your experience, advice, or question..."
            className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20"
          />
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Tags (e.g. AI, Career, Japan)"
              className="bg-white/[0.04] border border-white/[0.08] rounded-xl px-3.5 py-2 text-xs text-slate-300 w-full sm:w-64 focus:outline-none focus:border-amber-400/50"
            />
            <div className="flex gap-2.5 justify-end">
              <button
                type="button"
                onClick={() => setShowNewPost(false)}
                className="px-4 py-2 text-xs text-slate-400 hover:text-white rounded-xl glass-inner transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all"
              >
                Post to Circle
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Posts Stream */}
      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-400">Loading discussions...</div>
      ) : posts.length === 0 ? (
        <div className="p-8 text-center glass-panel rounded-xl text-xs text-slate-400">
          No discussions posted yet in this circle. Be the first to start a conversation!
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="glass-panel rounded-2xl p-6 hover:border-amber-400/30 transition-all duration-300 space-y-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-white">{post.title}</h3>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Posted by <strong className="text-amber-300">{post.author_name}</strong> • {post.created_at.slice(0, 10)}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {post.tags.map((tag: string, i: number) => (
                    <span key={i} className="text-[10px] font-semibold text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">{post.content}</p>

              <div className="flex items-center gap-5 pt-3 border-t border-white/[0.06] text-xs text-slate-400">
                <button className="flex items-center gap-1.5 hover:text-rose-400 transition-colors">
                  <Heart className="w-4 h-4 text-slate-400 hover:text-rose-400" /> <span>{post.likes_count} Likes</span>
                </button>
                <button className="flex items-center gap-1.5 hover:text-amber-300 transition-colors">
                  <MessageCircle className="w-4 h-4 text-slate-400 hover:text-amber-300" /> <span>{post.comments_count} Replies</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
