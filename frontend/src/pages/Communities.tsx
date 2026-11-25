import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { CommunityItem } from '../types';
import { useAuth } from '../context/AuthContext';
import { CustomDropdown, DropdownOption } from '../components/common/CustomDropdown';
import {
  MessageSquare,
  Users,
  Send,
  Heart,
  MessageCircle,
  Plus,
  Share2,
  CheckCircle2,
  Search,
  Sparkles,
  Compass,
  Globe,
  Tag,
  X,
  ExternalLink,
  BookOpen
} from 'lucide-react';

export const Communities: React.FC = () => {
  const { user } = useAuth();
  const [communities, setCommunities] = useState<CommunityItem[]>([]);
  const [feedPosts, setFeedPosts] = useState<any[]>([]);
  const [metrics, setMetrics] = useState<any>({
    total_communities: 5,
    total_members: 3500,
    total_discussions: 42,
    active_circles: 5
  });
  const [activeTab, setActiveTab] = useState<'feed' | 'directory' | 'my'>('feed');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  // New Post Modal State
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [newPostCircle, setNewPostCircle] = useState<string>('tokyo-tech-pioneers');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTags, setNewPostTags] = useState('Career, Architecture');
  const [isSubmittingPost, setIsSubmittingPost] = useState(false);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [commsData, feedData, metricsData] = await Promise.all([
        api.getCommunities().catch(() => []),
        api.getAllFeedPosts(searchQuery, selectedTag).catch(() => []),
        api.getCommunityMetrics().catch(() => null)
      ]);
      setCommunities(commsData);
      setFeedPosts(feedData);
      if (metricsData) setMetrics(metricsData);
      if (commsData.length > 0 && !newPostCircle) {
        setNewPostCircle(commsData[0].slug);
      }
    } catch (err) {
      console.error('Failed to load communities:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedTag]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadData();
  };

  const handleToggleJoin = async (community: CommunityItem) => {
    try {
      if (community.is_member) {
        await api.leaveCommunity(community.slug);
        setCommunities(prev =>
          prev.map(c => (c.slug === community.slug ? { ...c, is_member: false, member_count: Math.max(0, c.member_count - 1) } : c))
        );
        setToastMessage(`Left circle: ${community.name}`);
      } else {
        await api.joinCommunity(community.slug);
        setCommunities(prev =>
          prev.map(c => (c.slug === community.slug ? { ...c, is_member: true, member_count: c.member_count + 1 } : c))
        );
        setToastMessage(`Joined circle: ${community.name}!`);
      }
      setTimeout(() => setToastMessage(null), 3000);
    } catch (err) {
      console.error(err);
      setToastMessage('Membership update failed.');
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  const handleLikePost = async (postId: string) => {
    // Optimistic like
    setFeedPosts(prev =>
      prev.map(p => (p.id === postId ? { ...p, likes_count: (p.likes_count || 0) + 1 } : p))
    );
    try {
      await api.likeCommunityPost(postId);
    } catch (err) {
      console.error('Failed to like post:', err);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    setIsSubmittingPost(true);
    try {
      await api.createPost(newPostCircle, newPostTitle, newPostContent, newPostTags);
      setToastMessage('Discussion post published successfully!');
      setShowNewPostModal(false);
      setNewPostTitle('');
      setNewPostContent('');
      setNewPostTags('Career, Architecture');
      // Refresh feed
      const refreshedFeed = await api.getAllFeedPosts(searchQuery, selectedTag);
      setFeedPosts(refreshedFeed);
      setTimeout(() => setToastMessage(null), 3500);
    } catch (err) {
      console.error(err);
      setToastMessage('Failed to publish post. Please try again.');
      setTimeout(() => setToastMessage(null), 3000);
    } finally {
      setIsSubmittingPost(false);
    }
  };

  const tagOptions: DropdownOption[] = [
    { value: 'all', label: 'All Discussion Topics' },
    { value: 'Tokyo', label: 'Tokyo & Japan Careers' },
    { value: 'AI', label: 'AI, LLMs & Agents' },
    { value: 'Founders', label: 'Founders & Seed Capital' },
    { value: 'Placements', label: 'Placement Strategies' },
    { value: 'STEM', label: 'Women in Deep Tech' }
  ];

  const circleOptions: DropdownOption[] = communities.map(c => ({
    value: c.slug,
    label: c.name,
    badge: `${c.member_count}`
  }));

  const myJoinedCommunities = communities.filter(c => c.is_member);

  return (
    <div className="space-y-8 pb-16">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-6 z-50 px-4 py-3 rounded-2xl bg-[#1C160E]/95 border border-[#F5C542]/60 text-[#F4E9CF] shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-2xl flex items-center gap-3 text-xs font-semibold"
          >
            <CheckCircle2 className="w-4 h-4 text-[#F5C542] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#17120A] via-[#1C160E] to-[#251D12] border border-[#594522]/60 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5C542]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#F4E9CF] tracking-tight leading-tight">
              Communities &amp; Peer Circles
            </h1>
            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
              Autonomous engineering circles, geographical alumni networks spanning Tokyo, Silicon Valley, and Bengaluru, and dedicated research forums for deep-tech exchange.
            </p>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 shrink-0">
            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-sm sm:text-base font-mono font-bold text-[#F5C542]">
                {metrics.total_communities || 5}
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Active Circles</div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-sm sm:text-base font-mono font-bold text-emerald-400">
                {metrics.total_members ? metrics.total_members.toLocaleString() : '3,500+'}
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Members</div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-sm sm:text-base font-mono font-bold text-[#F5C542]">
                {metrics.total_discussions || 40}+
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Discussions</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar & Action Button */}
        <div className="mt-8 pt-5 border-t border-[#594522]/50 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('feed')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'feed'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Global Discussions Feed</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'feed' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
              }`}>
                {feedPosts.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('directory')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'directory'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Circles Directory</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'directory' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
              }`}>
                {communities.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('my')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'my'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>My Circles</span>
              {myJoinedCommunities.length > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                  activeTab === 'my' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
                }`}>
                  {myJoinedCommunities.length}
                </span>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowNewPostModal(true)}
            className="px-4 py-2 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-md shadow-[#F5C542]/20"
          >
            <Plus className="w-4 h-4 text-[#120D05]" />
            <span>Start Discussion</span>
          </button>
        </div>
      </div>

      {/* Search & Topic Filters Row (Feed tab) */}
      {activeTab === 'feed' && (
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A89D88]" />
            <input
              type="text"
              placeholder="Search discussions by topic, keywords, or alumni questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#140E08]/80 border border-[#594522]/60 text-xs text-[#F4E9CF] placeholder-[#7D6F5A] focus:outline-none focus:border-[#F5C542] transition-colors"
            />
          </form>

          <CustomDropdown
            value={selectedTag}
            onChange={setSelectedTag}
            options={tagOptions}
            menuWidth="w-64"
          />
        </div>
      )}

      {/* TAB 1: GLOBAL DISCUSSIONS FEED */}
      {activeTab === 'feed' && (
        <div className="space-y-4">
          {isLoading ? (
            <div className="py-20 text-center text-xs text-[#A89D88]">
              Loading discussions feed...
            </div>
          ) : feedPosts.length === 0 ? (
            <div className="py-20 text-center rounded-2xl bg-[#140E08]/40 border border-[#594522]/30 p-8">
              <MessageSquare className="w-10 h-10 text-[#594522] mx-auto mb-3" />
              <div className="text-sm font-bold text-[#F4E9CF]">No discussions found</div>
              <p className="text-xs text-[#A89D88] mt-1">Be the first to start a conversation in this topic!</p>
              <button
                type="button"
                onClick={() => setShowNewPostModal(true)}
                className="mt-4 px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] text-xs font-bold"
              >
                Start Discussion
              </button>
            </div>
          ) : (
            feedPosts.map((post) => (
              <div
                key={post.id}
                className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 hover:border-[#F5C542]/40 transition-all p-5 sm:p-6 space-y-4 shadow-lg group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1E170F] text-[#F5C542] border border-[#594522]/70">
                        {post.community_name}
                      </span>
                      {post.tags && post.tags.map((t: string, i: number) => (
                        <span key={i} className="px-2 py-0.5 rounded-md text-[10px] bg-black/40 text-[#A89D88] border border-white/5">
                          #{t}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-serif text-base sm:text-lg font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors pt-1">
                      {post.title}
                    </h3>
                  </div>

                  <div className="text-[10px] text-[#A89D88] font-mono shrink-0">
                    {post.created_at ? new Date(post.created_at).toLocaleDateString() : 'Recent'}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed whitespace-pre-line">
                  {post.content}
                </p>

                {/* Post Footer */}
                <div className="pt-3 border-t border-[#594522]/30 flex items-center justify-between text-xs text-[#A89D88]">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#1E170F] border border-[#594522] flex items-center justify-center text-[10px] font-bold text-[#F5C542]">
                      {(post.author_name || 'Alum').charAt(0)}
                    </div>
                    <span className="text-[#E0D2B4] font-medium text-xs">{post.author_name || 'Distinguished Alumnus'}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleLikePost(post.id)}
                      className="flex items-center gap-1.5 hover:text-[#F5C542] transition-colors cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 text-rose-400 hover:scale-110 transition-transform" />
                      <span className="font-mono">{post.likes_count || 0}</span>
                    </button>

                    <div className="flex items-center gap-1.5 text-[#A89D88]">
                      <MessageCircle className="w-3.5 h-3.5 text-[#A89D88]" />
                      <span className="font-mono">{post.comments_count || 0} replies</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: CIRCLES DIRECTORY */}
      {activeTab === 'directory' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {communities.map((comm) => (
            <div
              key={comm.id}
              className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 hover:border-[#F5C542]/50 transition-all flex flex-col justify-between overflow-hidden group shadow-lg"
            >
              <div>
                <div className="relative h-40 w-full overflow-hidden bg-[#1E170F]">
                  <img
                    src={comm.cover_image || 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600'}
                    alt={comm.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140E08] via-transparent to-black/40" />

                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#140E08]/90 text-[#F5C542] border border-[#F5C542]/40 backdrop-blur-md">
                      {comm.category}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/70 text-emerald-400 border border-emerald-500/40 backdrop-blur-md">
                    <Users className="w-3 h-3 text-emerald-400" />
                    <span>{(comm.member_count || 0).toLocaleString()} Members</span>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="font-serif text-lg font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors">
                    {comm.name}
                  </h3>

                  <p className="text-xs text-[#C8BDA6] leading-relaxed line-clamp-3">
                    {comm.description}
                  </p>

                  {comm.rules && (
                    <div className="pt-2 border-t border-[#594522]/30 text-[11px] text-[#A89D88] flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-[#F5C542] shrink-0" />
                      <span className="truncate">{comm.rules}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-[#594522]/30 flex items-center gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTag('all');
                    setActiveTab('feed');
                    setSearchQuery(comm.name);
                  }}
                  className="flex-1 py-2 px-3 rounded-xl bg-[#1C160E] hover:bg-[#251D12] border border-[#594522] text-[#E0D2B4] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#F5C542]" />
                  <span>Discussions</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleJoin(comm)}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    comm.is_member
                      ? 'bg-emerald-950/50 border border-emerald-500/50 text-emerald-400 hover:bg-rose-950/50 hover:border-rose-500/50 hover:text-rose-300'
                      : 'bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] shadow-md shadow-[#F5C542]/10'
                  }`}
                >
                  {comm.is_member ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Member</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5 text-[#120D05]" />
                      <span>Join Circle</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: MY CIRCLES */}
      {activeTab === 'my' && (
        <div className="space-y-6">
          {myJoinedCommunities.length === 0 ? (
            <div className="py-20 text-center rounded-2xl bg-[#140E08]/40 border border-[#594522]/30 p-8">
              <Users className="w-10 h-10 text-[#594522] mx-auto mb-3" />
              <div className="text-sm font-bold text-[#F4E9CF]">No circle memberships yet</div>
              <p className="text-xs text-[#A89D88] mt-1">
                Explore the directory and join engineering circles matching your specialty or location.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('directory')}
                className="mt-4 px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] text-xs font-bold"
              >
                Browse Circles Directory
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myJoinedCommunities.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl bg-[#140E08]/70 border border-[#594522]/60 p-6 flex items-start justify-between gap-4 shadow-xl"
                >
                  <div className="space-y-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1E170F] text-[#F5C542] border border-[#594522]">
                      {c.category}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#F4E9CF]">
                      {c.name}
                    </h3>
                    <p className="text-xs text-[#C8BDA6] line-clamp-2">
                      {c.description}
                    </p>
                    <div className="text-[11px] text-emerald-400 font-mono flex items-center gap-1.5 pt-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Subscribed with instant feed delivery</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleJoin(c)}
                    className="px-3 py-1.5 rounded-xl bg-[#1E170F] hover:bg-rose-950/50 hover:text-rose-300 border border-[#594522] text-[#A89D88] text-xs font-semibold transition-colors shrink-0"
                  >
                    Leave
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* START DISCUSSION MODAL */}
      <AnimatePresence>
        {showNewPostModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNewPostModal(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-xl rounded-3xl bg-[#140E08] border border-[#594522] p-6 sm:p-8 shadow-2xl z-10 space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F4E9CF]">
                    Start a New Discussion
                  </h2>
                  <p className="text-xs text-[#A89D88]">
                    Engage fellow alumni and faculty in peer problem-solving and insights.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowNewPostModal(false)}
                  className="p-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreatePost} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#C8BDA6] mb-1.5">
                    Target Circle
                  </label>
                  <CustomDropdown
                    value={newPostCircle}
                    onChange={setNewPostCircle}
                    options={circleOptions}
                    menuWidth="w-full"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#C8BDA6] mb-1.5">
                    Discussion Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Best practices for moving from ROS2 to Isaac Sim on Jetson Orin"
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1E170F] border border-[#594522] text-xs text-[#F4E9CF] placeholder-[#7D6F5A] focus:outline-none focus:border-[#F5C542]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#C8BDA6] mb-1.5">
                    Detailed Content / Technical Context
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide relevant architectural diagrams, compiler flags, or discussion context..."
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1E170F] border border-[#594522] text-xs text-[#F4E9CF] placeholder-[#7D6F5A] focus:outline-none focus:border-[#F5C542] resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#C8BDA6] mb-1.5">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Robotics, CUDA, ROS2, Tokyo"
                    value={newPostTags}
                    onChange={(e) => setNewPostTags(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#1E170F] border border-[#594522] text-xs text-[#F4E9CF] placeholder-[#7D6F5A] focus:outline-none focus:border-[#F5C542]"
                  />
                </div>

                <div className="pt-4 border-t border-[#594522]/50 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowNewPostModal(false)}
                    className="px-4 py-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF] text-xs font-semibold"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmittingPost}
                    className="px-5 py-2 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-[#F5C542]/20 disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5 text-[#120D05]" />
                    <span>{isSubmittingPost ? 'Publishing...' : 'Publish Post'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
