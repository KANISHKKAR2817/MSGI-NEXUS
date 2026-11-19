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
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
            Module 10
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
            Communities & Peer Knowledge Circles
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Batch cohorts, technical special interest groups, and regional chapters discussing industry insights.
        </p>
      </div>

      {/* Community Selectors */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {communities.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedSlug(c.slug)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
              selectedSlug === c.slug
                ? 'bg-navy-950 text-gold-300 shadow-md border border-gold-500/40'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-gold-500" />
            <span>{c.name}</span>
            <span className="text-[10px] font-normal text-slate-400">({c.member_count})</span>
          </button>
        ))}
      </div>

      {/* Community Banner & Actions */}
      {currentCommunity && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-navy-950">{currentCommunity.name}</h2>
            <p className="text-xs text-slate-600 mt-0.5 max-w-xl">{currentCommunity.description}</p>
          </div>
          <button
            onClick={() => setShowNewPost(true)}
            className="px-4 py-2 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 transition-colors shadow-sm flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-4 h-4" /> Start Discussion
          </button>
        </div>
      )}

      {/* New Post Form */}
      {showNewPost && (
        <form onSubmit={handleCreatePost} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-md space-y-3 animate-in fade-in">
          <h3 className="text-xs font-bold uppercase text-navy-950">Publish Discussion Post</h3>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post topic or question..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:border-navy-700"
          />
          <textarea
            required
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your experience, advice, or question..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:border-navy-700"
          />
          <div className="flex items-center justify-between pt-1">
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Tags (e.g. AI, Career, Japan)"
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-700 w-64"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowNewPost(false)}
                className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900"
              >
                Post to Circle
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Posts Stream */}
      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-500">Loading discussions...</div>
      ) : posts.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-xl border border-slate-200 text-xs text-slate-500">
          No discussions posted yet in this circle. Be the first to start a conversation!
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-navy-950">{post.title}</h3>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    Posted by <strong className="text-navy-900">{post.author_name}</strong> • {post.created_at.slice(0, 10)}
                  </div>
                </div>
                <div className="flex gap-1">
                  {post.tags.map((tag: string, i: number) => (
                    <span key={i} className="text-[10px] font-semibold text-gold-700 bg-gold-50 px-2 py-0.5 rounded border border-gold-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>

              <div className="flex items-center gap-4 pt-2 border-t border-slate-100 text-xs text-slate-500">
                <button className="flex items-center gap-1.5 hover:text-red-500 transition-colors">
                  <Heart className="w-4 h-4" /> <span>{post.likes_count} Likes</span>
                </button>
                <button className="flex items-center gap-1.5 hover:text-navy-900 transition-colors">
                  <MessageCircle className="w-4 h-4" /> <span>{post.comments_count} Replies</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
