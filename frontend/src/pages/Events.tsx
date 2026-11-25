import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { CustomDropdown } from '../components/common/CustomDropdown';
import { EventItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Users,
  Video,
  CheckCircle2,
  QrCode,
  Sparkles,
  Plus,
  Search,
  Filter,
  Clock,
  ExternalLink,
  Share2,
  Bookmark,
  Award,
  ChevronRight,
  Compass,
  Building,
  Heart,
  MessageSquare,
  Ticket,
  X,
  CalendarPlus,
  Send,
  Download,
  Copy,
  Info,
  Check,
  Globe2,
  Settings,
  Trash2,
  Edit3,
  UserCheck,
  CheckSquare,
  Square,
  FileSpreadsheet
} from 'lucide-react';

export const Events: React.FC = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [myTickets, setMyTickets] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'reunions' | 'tickets' | 'manage'>('all');

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedBatch, setSelectedBatch] = useState('all');
  const [selectedMode, setSelectedMode] = useState('all');

  // Toast & Notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals
  const [selectedEventForDetail, setSelectedEventForDetail] = useState<EventItem | null>(null);
  const [selectedEventForTicket, setSelectedEventForTicket] = useState<EventItem | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Management State (Manage Events)
  const [selectedEventForRoster, setSelectedEventForRoster] = useState<EventItem | null>(null);
  const [rosterData, setRosterData] = useState<any[]>([]);
  const [rosterSearch, setRosterSearch] = useState('');
  const [isLoadingRoster, setIsLoadingRoster] = useState(false);

  const [selectedEventForEdit, setSelectedEventForEdit] = useState<EventItem | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editType, setEditType] = useState('reunion');
  const [editBatch, setEditBatch] = useState('');
  const [editDateTime, setEditDateTime] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editCapacity, setEditCapacity] = useState(200);
  const [editDescription, setEditDescription] = useState('');
  const [editCoordinator, setEditCoordinator] = useState('');
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  // Memory Wall Input
  const [memoryMessage, setMemoryMessage] = useState('');
  const [memoryBatchYear, setMemoryBatchYear] = useState('');
  const [isPostingMemory, setIsPostingMemory] = useState(false);

  // Create Event Form State
  const [formTitle, setFormTitle] = useState('');
  const [formType, setFormType] = useState<'reunion' | 'conference' | 'workshop' | 'hackathon' | 'networking'>('reunion');
  const [formBatch, setFormBatch] = useState('All Batches');
  const [formDepartment, setFormDepartment] = useState('Institution-Wide');
  const [formDateTime, setFormDateTime] = useState('');
  const [formLocation, setFormLocation] = useState('');
  const [formIsVirtual, setFormIsVirtual] = useState(false);
  const [formVirtualLink, setFormVirtualLink] = useState('');
  const [formCapacity, setFormCapacity] = useState(150);
  const [formDescription, setFormDescription] = useState('');
  const [formBannerUrl, setFormBannerUrl] = useState('https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&auto=format&fit=crop&q=80');
  const [formCoordinator, setFormCoordinator] = useState('');
  const [formHighlightQuote, setFormHighlightQuote] = useState('');
  const [formTags, setFormTags] = useState('Reunion, Alumni, Homecoming');
  const [agendaSlots, setAgendaSlots] = useState<Array<{ time: string; title: string; desc: string }>>([
    { time: '10:00 AM', title: 'Welcome & Registration', desc: 'Networking with badge issuance' },
    { time: '12:30 PM', title: 'Milestone Banquet', desc: 'Campus lunch and memories' }
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const fetchAllData = async () => {
    setIsLoading(true);
    try {
      const [eventsRes, ticketsRes] = await Promise.all([
        api.getEvents({
          event_type: selectedType !== 'all' ? selectedType : undefined,
          target_batch: selectedBatch !== 'all' ? selectedBatch : undefined,
          mode: selectedMode !== 'all' ? selectedMode : undefined,
          search: searchQuery.trim() || undefined
        }),
        api.getMyEventTickets().catch(() => [])
      ]);
      setEvents(eventsRes);
      setMyTickets(ticketsRes);
    } catch (err) {
      console.error('Error fetching events:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, [selectedType, selectedBatch, selectedMode, searchQuery]);

  // Refresh ticket list when opening tickets tab
  useEffect(() => {
    if (activeTab === 'tickets') {
      api.getMyEventTickets().then(res => setMyTickets(res)).catch(() => { });
    }
  }, [activeTab]);

  const handleRegister = async (event: EventItem) => {
    try {
      const res = await api.registerEvent(event.id, {
        batch_year: user?.role === 'alumni' ? 'Class of 2018 (Alumni)' : 'Class of 2026 (Student)',
        note: 'Registered via MSGI Nexus Events & Reunions Portal'
      });
      showToast(res.message || `Successfully registered for ${event.title}!`);

      const updatedEvent: EventItem = {
        ...event,
        is_registered: true,
        ticket_code: res.ticket_code,
        registered_count: (event.registered_count || 0) + 1
      };

      setSelectedEventForTicket(updatedEvent);
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast('Could not register for this event. Please try again.');
    }
  };

  const handleCancelRsvp = async (eventId: string) => {
    try {
      await api.cancelEventRegistration(eventId);
      showToast('RSVP cancelled successfully');
      setSelectedEventForTicket(null);
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast('Error cancelling registration');
    }
  };

  const handleOpenDetailModal = async (event: EventItem) => {
    setSelectedEventForDetail(event);
    try {
      const detailed = await api.getEventDetail(event.id);
      setSelectedEventForDetail(detailed);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePostMemory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEventForDetail || !memoryMessage.trim()) return;
    setIsPostingMemory(true);
    try {
      const newMemory = await api.postEventMemory(
        selectedEventForDetail.id,
        memoryMessage.trim(),
        memoryBatchYear.trim() || undefined
      );
      setSelectedEventForDetail(prev => prev ? {
        ...prev,
        memories: [newMemory, ...(prev.memories || [])]
      } : null);
      setMemoryMessage('');
      showToast('Reunion note shared on the memory wall!');
    } catch (err) {
      console.error(err);
      showToast('Could not share memory note.');
    } finally {
      setIsPostingMemory(false);
    }
  };

  const handleCreateEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDateTime.trim() || !formLocation.trim() || !formDescription.trim()) {
      showToast('Please fill in all required fields');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await api.createEvent({
        title: formTitle,
        event_type: formType,
        target_batch: formBatch,
        department: formDepartment,
        date_time: formDateTime,
        location: formLocation,
        is_virtual: formIsVirtual,
        virtual_link: formVirtualLink,
        capacity: Number(formCapacity),
        description: formDescription,
        banner_url: formBannerUrl,
        reunion_coordinator: formCoordinator || user?.full_name,
        highlight_quote: formHighlightQuote,
        tags: formTags,
        agenda: agendaSlots
      });
      showToast(res.message || 'Event published successfully!');
      setShowCreateModal(false);
      resetCreateForm();
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast('Could not create event');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Management Handlers
  const handleOpenRoster = async (event: EventItem) => {
    setSelectedEventForRoster(event);
    setIsLoadingRoster(true);
    try {
      const res = await api.getEventAttendees(event.id);
      setRosterData(res.attendees || []);
    } catch (err) {
      console.error(err);
      showToast('Could not load attendees roster');
    } finally {
      setIsLoadingRoster(false);
    }
  };

  const handleToggleCheckIn = async (eventId: string, regId: string) => {
    try {
      const res = await api.toggleAttendeeCheckIn(eventId, { registration_id: regId });
      showToast(res.message);
      setRosterData(prev => prev.map(a => a.registration_id === regId ? { ...a, checked_in: res.checked_in } : a));
    } catch (err) {
      console.error(err);
      showToast('Failed to update check-in status');
    }
  };

  const handleDeleteEvent = async (eventId: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"? This cannot be undone.`)) return;
    try {
      const res = await api.deleteEvent(eventId);
      showToast(res.message || 'Event deleted successfully');
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast('Error deleting event');
    }
  };

  const handleOpenEdit = (event: EventItem) => {
    setSelectedEventForEdit(event);
    setEditTitle(event.title);
    setEditType(event.event_type);
    setEditBatch(event.target_batch || 'All Batches');
    setEditDateTime(event.date_time);
    setEditLocation(event.location);
    setEditCapacity(event.capacity);
    setEditDescription(event.description);
    setEditCoordinator(event.reunion_coordinator || '');
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEventForEdit) return;
    setIsSavingEdit(true);
    try {
      await api.updateEvent(selectedEventForEdit.id, {
        title: editTitle,
        event_type: editType,
        target_batch: editBatch,
        date_time: editDateTime,
        location: editLocation,
        capacity: Number(editCapacity),
        description: editDescription,
        reunion_coordinator: editCoordinator
      });
      showToast('Event updated successfully!');
      setSelectedEventForEdit(null);
      fetchAllData();
    } catch (err) {
      console.error(err);
      showToast('Failed to update event');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const resetCreateForm = () => {
    setFormTitle('');
    setFormDateTime('');
    setFormLocation('');
    setFormDescription('');
    setFormHighlightQuote('');
    setFormCoordinator('');
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    showToast(`Copied ${label} to clipboard!`);
  };

  // Filtered lists
  const displayEvents = activeTab === 'reunions'
    ? events.filter(e => e.event_type === 'reunion')
    : activeTab === 'tickets'
      ? myTickets
      : events;

  const reunionCount = events.filter(e => e.event_type === 'reunion').length;

  return (
    <div className="font-sans max-w-[1600px] mx-auto space-y-6 pb-16">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-6 z-50 px-4 py-3 rounded-2xl bg-[#1C160E]/95 border border-[#F5C542]/60 text-[#F4E9CF] shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-2xl flex items-center gap-3 text-xs font-semibold"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          HERO BANNER & INSTITUTIONAL SUMMARY BAR (MODULE 06 BADGE REMOVED)
      ========================================================================= */}
      <div className="rounded-3xl bg-gradient-to-r from-[#17120A] via-[#1C160E] to-[#251D12] border border-[#594522]/60 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5C542]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#F4E9CF] tracking-tight leading-tight">
              Events, Reunions &amp; Global Summits
            </h1>
            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
              Connect across generations of engineering excellence. Celebrate milestone batch homecomings (Silver Jubilee, Decennial), participate in international chapter dinners in Tokyo &amp; Silicon Valley, and attend marquee academic conferences.
            </p>
          </div>

          {/* Quick Metrics & Actions Bar (Featuring Manage Events Button) */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
            <div className="px-4 py-3 rounded-2xl bg-[#141009]/90 border border-[#594522] flex items-center space-x-3 shadow-md">
              <div className="w-9 h-9 rounded-xl bg-[#2A2012] border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
                <Award className="w-4 h-4 text-[#F5C542]" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-[#F5C542]">{reunionCount} Reunions</div>
                <div className="text-[10px] text-[#A89D88]">Silver Jubilee &amp; Chapters</div>
              </div>
            </div>

            <div className="px-4 py-3 rounded-2xl bg-[#141009]/90 border border-[#594522] flex items-center space-x-3 shadow-md">
              <div className="w-9 h-9 rounded-xl bg-[#2A2012] border border-[#F5C542]/30 flex items-center justify-center text-[#F5C542]">
                <Ticket className="w-4 h-4 text-[#F5C542]" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-[#F5C542]">{myTickets.length} Active Passes</div>
                <div className="text-[10px] text-[#A89D88]">Digital QR Ready</div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="mt-8 pt-5 border-t border-[#594522]/50 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${activeTab === 'all'
                ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                : 'bg-[#141009] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF]'
                }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>All Gatherings &amp; Summits</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${activeTab === 'all' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
                }`}>
                {events.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('reunions')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${activeTab === 'reunions'
                ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                : 'bg-[#141009] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF]'
                }`}
            >
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>Alumni Reunions &amp; Chapters</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${activeTab === 'reunions' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
                }`}>
                {reunionCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('tickets')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${activeTab === 'tickets'
                ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                : 'bg-[#141009] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF]'
                }`}
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>My Registered Passes</span>
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${activeTab === 'tickets' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
                }`}>
                {myTickets.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('manage')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${activeTab === 'manage'
                ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                : 'bg-[#141009] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF]'
                }`}
            >
              <Settings className="w-3.5 h-3.5 text-[#F5C542]" />
              <span>Manage Events</span>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          VIEW A: MANAGE EVENTS CONSOLE (When activeTab === 'manage')
      ========================================================================= */}
      {activeTab === 'manage' ? (
        <div className="space-y-6">
          <div className="p-5 rounded-3xl bg-[#1C160E] border border-[#594522]/60 shadow-xl flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <Settings className="w-5 h-5 text-[#F5C542]" />
                <h2 className="font-serif text-lg font-bold text-[#F4E9CF]">
                  Events &amp; Reunions Management Console
                </h2>
              </div>
              <p className="text-xs text-[#A89D88] mt-1">
                Oversee published gatherings, inspect real-time attendee rosters, verify admissions, edit event details, or delete events.
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <span className="text-xs font-mono text-[#A89D88]">
                Total Events: <strong className="text-[#F5C542]">{events.length}</strong>
              </span>
              <button
                type="button"
                onClick={() => setShowCreateModal(true)}
                className="px-3.5 py-2 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs hover:bg-[#E5B532] flex items-center space-x-1.5 cursor-pointer shadow-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Publish New Event</span>
              </button>
            </div>
          </div>

          {/* Management List Table / Cards */}
          <div className="space-y-3">
            {events.map((evt) => {
              const capacityRatio = Math.min(100, Math.round(((evt.registered_count || 0) / (evt.capacity || 1)) * 100));

              return (
                <div
                  key={evt.id}
                  className="p-5 rounded-2xl bg-[#1C160E]/95 border border-[#594522]/60 hover:border-[#F5C542]/50 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors"
                >
                  <div className="flex items-start sm:items-center space-x-4 min-w-0">
                    <img
                      src={evt.banner_url || 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=200'}
                      alt={evt.title}
                      className="w-16 h-16 rounded-xl object-cover border border-[#594522] shrink-0"
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-[#2A2012] border border-[#F5C542]/30 text-[10px] font-mono font-bold uppercase text-[#F5C542]">
                          {evt.event_type}
                        </span>
                        <span className="text-xs font-mono text-[#A89D88]">{evt.target_batch || 'All Batches'}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[#F4E9CF] truncate">{evt.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#A89D88]">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#F5C542]" /> {evt.date_time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-rose-400" /> {evt.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Capacity & Actions */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-[#594522]/30">
                    <div className="w-36 space-y-1 text-right sm:text-left">
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#8A7E68]">
                        <span>Capacity:</span>
                        <strong className="text-[#F5C542]">{evt.registered_count || 0} / {evt.capacity}</strong>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[#141009] overflow-hidden border border-[#594522]/30">
                        <div
                          className="h-full bg-gradient-to-r from-amber-500 to-[#F5C542] rounded-full"
                          style={{ width: `${capacityRatio}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* Attendees Roster Button */}
                      <button
                        type="button"
                        onClick={() => handleOpenRoster(evt)}
                        className="px-3 py-1.5 rounded-xl bg-[#251D12] border border-[#594522] hover:border-[#F5C542] text-xs font-semibold text-[#F4E9CF] flex items-center space-x-1.5 cursor-pointer transition-colors"
                        title="View Confirmed Attendees & Toggle Check-in"
                      >
                        <Users className="w-3.5 h-3.5 text-[#F5C542]" />
                        <span>Roster ({evt.registered_count || 0})</span>
                      </button>

                      {/* Edit Button */}
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(evt)}
                        className="p-2 rounded-xl bg-[#251D12] border border-[#594522] hover:border-[#F5C542] text-[#A89D88] hover:text-[#F4E9CF] cursor-pointer transition-colors"
                        title="Edit Event Details"
                      >
                        <Edit3 className="w-3.5 h-3.5 text-sky-400" />
                      </button>

                      {/* Delete Button */}
                      <button
                        type="button"
                        onClick={() => handleDeleteEvent(evt.id, evt.title)}
                        className="p-2 rounded-xl bg-[#251D12] border border-[#594522] hover:border-rose-500 text-[#A89D88] hover:text-rose-400 cursor-pointer transition-colors"
                        title="Delete Event"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* =========================================================================
            VIEW B: REGULAR EVENTS & REUNIONS BROWSER
        ========================================================================= */
        <>
          {/* SEARCH & FILTER SUITE (Only shown on 'all' or 'reunions' tab) */}
          {activeTab !== 'tickets' && (
            <div className="p-4 rounded-2xl bg-[#1C160E]/90 border border-[#594522]/50 shadow-lg flex flex-wrap items-center justify-between gap-3">
              {/* Search bar */}
              <div className="flex items-center bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 flex-1 min-w-[260px] max-w-md focus-within:border-[#F5C542] transition-colors">
                <Search className="w-4 h-4 text-[#8A7E68] mr-2 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search gatherings, milestone batches, Tokyo chapters..."
                  className="bg-transparent text-xs text-[#F4E9CF] placeholder-[#8A7E68] outline-none w-full"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-[#8A7E68] hover:text-[#F4E9CF] text-xs ml-1"
                  >
                    &times;
                  </button>
                )}
              </div>

              {/* Filter Pills with Custom Luxury Dropdowns */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Category Dropdown */}
                {activeTab === 'all' && (
                  <CustomDropdown
                    value={selectedType}
                    onChange={(val) => setSelectedType(val)}
                    prefixIcon={Filter}
                    label="Type"
                    menuWidth="w-56"
                    options={[
                      { value: 'all', label: 'All Categories' },
                      { value: 'reunion', label: 'Reunions & Chapters', badge: `${reunionCount}` },
                      { value: 'hackathon', label: 'Hackathons & Competitions' },
                      { value: 'conference', label: 'Academic Conferences' },
                      { value: 'workshop', label: 'Placement & Masterclasses' }
                    ]}
                  />
                )}

                {/* Target Batch Dropdown */}
                <CustomDropdown
                  value={selectedBatch}
                  onChange={(val) => setSelectedBatch(val)}
                  prefixIcon={Award}
                  label="Cohort"
                  menuWidth="w-60"
                  options={[
                    { value: 'all', label: 'All Cohorts' },
                    { value: 'All Batches', label: 'All Batches (2001–2026)' },
                    { value: '2016', label: 'Class of 2016 (Decennial)' },
                    { value: 'Global', label: 'Global Alumni Chapters' },
                    { value: '2026', label: 'Class of 2026 (Seniors)' }
                  ]}
                />

                {/* Mode Dropdown */}
                <CustomDropdown
                  value={selectedMode}
                  onChange={(val) => setSelectedMode(val)}
                  label="Format"
                  menuWidth="w-52"
                  options={[
                    { value: 'all', label: 'In-Person & Virtual' },
                    { value: 'in_person', label: 'Physical Campus / Venue' },
                    { value: 'virtual', label: 'Virtual Live Stream' }
                  ]}
                />
              </div>
            </div>
          )}

          {/* EVENT CARDS GRID */}
          {isLoading ? (
            <div className="py-24 text-center space-y-3">
              <div className="w-10 h-10 border-2 border-[#F5C542] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs font-mono text-[#A89D88]">Loading verified institutional gatherings &amp; milestone reunions...</p>
            </div>
          ) : displayEvents.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-[#1C160E]/60 border border-[#594522]/40 space-y-4 max-w-lg mx-auto">
              <Calendar className="w-12 h-12 text-[#594522] mx-auto" />
              <h3 className="font-serif text-lg font-bold text-[#F4E9CF]">No gatherings match your query</h3>
              <p className="text-xs text-[#A89D88] leading-relaxed">
                {activeTab === 'tickets'
                  ? 'You have not registered for any upcoming reunions or summits yet. Explore the catalogue and secure your 1-click digital pass!'
                  : 'Try clearing your search query or adjusting your cohort and format filters.'}
              </p>
              {activeTab === 'tickets' ? (
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs hover:bg-[#E5B532] cursor-pointer"
                >
                  Browse Upcoming Events
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedType('all');
                    setSelectedBatch('all');
                    setSelectedMode('all');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#251D12] border border-[#594522] text-[#F4E9CF] text-xs font-semibold hover:border-[#F5C542] cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayEvents.map((evt) => {
                const isReunion = evt.event_type === 'reunion';
                const capacityRatio = Math.min(100, Math.round(((evt.registered_count || 0) / (evt.capacity || 1)) * 100));

                return (
                  <motion.div
                    key={evt.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-3xl bg-[#1C160E]/95 border overflow-hidden flex flex-col justify-between shadow-xl transition-all duration-300 hover:shadow-2xl group ${isReunion
                      ? 'border-[#594522] hover:border-[#F5C542]/70 ring-1 ring-[#F5C542]/10'
                      : 'border-[#594522]/60 hover:border-[#F5C542]/50'
                      }`}
                  >
                    <div>
                      {/* Banner Image with Badges */}
                      <div className="relative h-48 w-full overflow-hidden bg-[#141009]">
                        <img
                          src={evt.banner_url || 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800'}
                          alt={evt.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1C160E] via-transparent to-black/60" />

                        {/* Top Badges */}
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-md backdrop-blur-md flex items-center gap-1 ${isReunion
                            ? 'bg-[#F5C542] text-[#120D05]'
                            : evt.event_type === 'hackathon'
                              ? 'bg-purple-500 text-white'
                              : evt.event_type === 'conference'
                                ? 'bg-sky-500 text-white'
                                : 'bg-emerald-500 text-white'
                            }`}>
                            {isReunion && <Award className="w-3 h-3" />}
                            {evt.event_type}
                          </span>

                          {evt.target_batch && (
                            <span className="px-2.5 py-1 rounded-full bg-[#141009]/80 border border-[#594522] text-[#F4E9CF] text-[10px] font-mono font-semibold backdrop-blur-md">
                              {evt.target_batch}
                            </span>
                          )}
                        </div>

                        {/* Format Badge Bottom Left */}
                        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[11px] font-semibold text-[#F4E9CF] bg-[#141009]/85 px-2.5 py-0.8 rounded-lg border border-[#594522]/70 backdrop-blur-md">
                          {evt.is_virtual ? (
                            <>
                              <Video className="w-3.5 h-3.5 text-sky-400" />
                              <span>Virtual Live Stream</span>
                            </>
                          ) : (
                            <>
                              <MapPin className="w-3.5 h-3.5 text-rose-400" />
                              <span className="truncate max-w-[210px]">{evt.location}</span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Body Content */}
                      <div className="p-5 space-y-3.5">
                        {/* Date & Time */}
                        <div className="flex items-center text-xs font-mono font-semibold text-[#F5C542]">
                          <Clock className="w-3.5 h-3.5 mr-1.5 shrink-0" />
                          <span>{evt.date_time}</span>
                        </div>

                        {/* Title */}
                        <h3
                          onClick={() => handleOpenDetailModal(evt)}
                          className="font-serif text-base font-bold text-[#F4E9CF] leading-snug group-hover:text-[#F5C542] transition-colors cursor-pointer"
                        >
                          {evt.title}
                        </h3>

                        {/* Description */}
                        <p className="text-xs text-[#A89D88] line-clamp-2 leading-relaxed">
                          {evt.description}
                        </p>

                        {/* Highlight Quote if Reunion */}
                        {evt.highlight_quote && (
                          <div className="p-2.5 rounded-xl bg-[#251D12]/70 border border-[#594522]/50 text-[11px] italic text-[#C8BDA6] leading-relaxed">
                            {evt.highlight_quote}
                          </div>
                        )}

                        {/* Coordinator & Department */}
                        <div className="pt-2 border-t border-[#594522]/30 flex items-center justify-between text-[11px] text-[#8A7E68]">
                          <span className="truncate max-w-[190px]">
                            Coord: <strong className="text-[#C8BDA6]">{evt.reunion_coordinator || evt.organizer_name}</strong>
                          </span>
                          <span>{evt.department}</span>
                        </div>

                        {/* Capacity Progress Bar */}
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[10px] font-mono text-[#8A7E68]">
                            <span>Capacity: {evt.registered_count || 0} / {evt.capacity} seats</span>
                            <span className="font-bold text-[#F5C542]">{capacityRatio}% filled</span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-[#141009] overflow-hidden border border-[#594522]/30">
                            <div
                              className="h-full bg-gradient-to-r from-amber-500 to-[#F5C542] rounded-full transition-all duration-500"
                              style={{ width: `${capacityRatio}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Actions Footer */}
                    <div className="p-5 pt-0 space-y-2">
                      <div className="pt-3 border-t border-[#594522]/40 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenDetailModal(evt)}
                          className="px-3 py-2 rounded-xl bg-[#141009] border border-[#594522] hover:border-[#F5C542] text-[11px] font-semibold text-[#F4E9CF] flex items-center space-x-1.5 cursor-pointer transition-colors"
                        >
                          <Info className="w-3.5 h-3.5 text-[#F5C542]" />
                          <span>Agenda &amp; Notes</span>
                        </button>

                        {evt.is_registered ? (
                          <button
                            type="button"
                            onClick={() => setSelectedEventForTicket(evt)}
                            className="px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 font-bold text-xs flex items-center space-x-1.5 cursor-pointer transition-all shadow-md"
                          >
                            <Ticket className="w-3.5 h-3.5 text-emerald-400" />
                            <span>View Pass</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleRegister(evt)}
                            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E5B532] text-[#120D05] font-bold text-xs hover:brightness-110 flex items-center space-x-1.5 cursor-pointer transition-all shadow-md shadow-[#F5C542]/20"
                          >
                            <Check className="w-3.5 h-3.5 text-[#120D05]" />
                            <span>{isReunion ? 'Confirm RSVP' : 'Register Pass'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* =========================================================================
          MODAL 1: DIGITAL VIP PASS & QR TICKET MODAL
      ========================================================================= */}
      <AnimatePresence>
        {selectedEventForTicket && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-lg rounded-3xl bg-[#1C160E] border-2 border-[#F5C542]/80 shadow-2xl overflow-hidden relative"
            >
              {/* Header Bar */}
              <div className="p-4 bg-[#17120A] border-b border-[#594522] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-xl bg-[#2A2012] border border-[#F5C542]/40 flex items-center justify-center text-[#F5C542]">
                    <Ticket className="w-4 h-4 text-[#F5C542]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[#F4E9CF]">Official Institutional Pass</h3>
                    <p className="text-[10px] font-mono text-[#A89D88]">Verified Admission &bull; Gate Fast-Track</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEventForTicket(null)}
                  className="p-1.5 rounded-xl hover:bg-[#251D12] text-[#8A7E68] hover:text-[#F4E9CF] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Boarding Pass Body */}
              <div className="p-6 space-y-6">
                {/* Event Name & Category */}
                <div className="space-y-1 text-center">
                  <span className="px-3 py-1 rounded-full bg-[#2A2012] border border-[#F5C542]/30 text-[10px] font-mono font-bold uppercase tracking-wider text-[#F5C542]">
                    {selectedEventForTicket.event_type} PASS
                  </span>
                  <h2 className="font-serif text-xl font-bold text-[#F4E9CF] pt-1">
                    {selectedEventForTicket.title}
                  </h2>
                  <p className="text-xs text-[#A89D88]">
                    {selectedEventForTicket.target_batch || 'Open Institutional Admission'}
                  </p>
                </div>

                {/* Perforated Divider Simulation */}
                <div className="relative border-t-2 border-dashed border-[#594522]/70 my-2">
                  <div className="absolute -left-9 -top-3 w-6 h-6 rounded-full bg-black" />
                  <div className="absolute -right-9 -top-3 w-6 h-6 rounded-full bg-black" />
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4 text-xs bg-[#141009] p-4 rounded-2xl border border-[#594522]/50">
                  <div>
                    <span className="text-[10px] font-mono text-[#8A7E68] block uppercase">Attendee Name</span>
                    <strong className="text-[#F4E9CF] font-semibold text-sm">
                      {selectedEventForTicket.attendee_name || user?.full_name || 'Aryan Sen'}
                    </strong>
                    <span className="text-[10px] text-[#A89D88] block capitalize">
                      {selectedEventForTicket.attendee_role || user?.role || 'Student'} &bull; {selectedEventForTicket.user_batch || 'Class of 2026'}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-[#8A7E68] block uppercase">Gate Check-in Code</span>
                    <strong className="text-[#F5C542] font-mono text-sm tracking-wider">
                      {selectedEventForTicket.ticket_code || 'PASS-VIP-90218'}
                    </strong>
                    <span className="text-[10px] text-emerald-400 font-semibold block flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Confirmed
                    </span>
                  </div>

                  <div className="col-span-2 pt-2 border-t border-[#594522]/30 flex items-start gap-2">
                    <Clock className="w-4 h-4 text-[#F5C542] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-mono text-[#8A7E68] block uppercase">Scheduled Date &amp; Time</span>
                      <strong className="text-[#F4E9CF]">{selectedEventForTicket.date_time}</strong>
                    </div>
                  </div>

                  <div className="col-span-2 pt-2 border-t border-[#594522]/30 flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] font-mono text-[#8A7E68] block uppercase">Venue / Live Access</span>
                      <strong className="text-[#F4E9CF]">{selectedEventForTicket.location}</strong>
                      {selectedEventForTicket.virtual_link && (
                        <a
                          href={selectedEventForTicket.virtual_link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] text-sky-400 hover:underline flex items-center gap-1 mt-0.5"
                        >
                          <Video className="w-3 h-3" />
                          <span>{selectedEventForTicket.virtual_link}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Scannable QR Code */}
                <div className="text-center space-y-2 bg-[#141009] p-4 rounded-2xl border border-[#594522]/50">
                  <div className="p-3 bg-white rounded-2xl inline-block shadow-lg">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
                        JSON.stringify({
                          ticket: selectedEventForTicket.ticket_code || 'MSEC-VIP-PASS',
                          event: selectedEventForTicket.title,
                          holder: user?.full_name,
                          status: 'CONFIRMED'
                        })
                      )}`}
                      alt="Event QR Pass"
                      className="w-32 h-32"
                    />
                  </div>
                  <p className="text-[11px] font-mono text-[#A89D88]">
                    Show this QR at the entrance registration desk or scan for self-checkin.
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => copyToClipboard(selectedEventForTicket.ticket_code || 'MSEC-PASS-01', 'Ticket Code')}
                    className="px-3.5 py-2 rounded-xl bg-[#251D12] border border-[#594522] hover:border-[#F5C542] text-xs font-semibold text-[#F4E9CF] flex items-center space-x-1.5 cursor-pointer transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#F5C542]" />
                    <span>Copy Code</span>
                  </button>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => handleCancelRsvp(selectedEventForTicket.id)}
                      className="px-3 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 hover:bg-rose-500/20 text-xs font-semibold cursor-pointer transition-colors"
                    >
                      Cancel RSVP
                    </button>

                    <button
                      type="button"
                      onClick={() => showToast('Pass saved to your institutional digital wallet!')}
                      className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs hover:bg-[#E5B532] flex items-center space-x-1.5 shadow-md cursor-pointer transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-[#120D05]" />
                      <span>Save Pass</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: AGENDA, CONFIRMED ATTENDEES & REUNION MEMORY WALL
      ========================================================================= */}
      <AnimatePresence>
        {selectedEventForDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-3xl rounded-3xl bg-[#1C160E] border border-[#594522] shadow-2xl overflow-hidden my-8"
            >
              {/* Header Banner */}
              <div className="relative h-56 w-full overflow-hidden bg-[#141009]">
                <img
                  src={selectedEventForDetail.banner_url || 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200'}
                  alt={selectedEventForDetail.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C160E] via-[#1C160E]/50 to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelectedEventForDetail(null)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-black/60 text-white hover:bg-black/90 cursor-pointer backdrop-blur-md"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="absolute bottom-4 left-6 right-6">
                  <span className="px-2.5 py-0.8 rounded-full bg-[#F5C542] text-[#120D05] text-[10px] font-mono font-bold uppercase tracking-wider">
                    {selectedEventForDetail.event_type}
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#F4E9CF] pt-1 leading-snug">
                    {selectedEventForDetail.title}
                  </h2>
                  <p className="text-xs text-[#C8BDA6] flex items-center gap-2 mt-1">
                    <span>{selectedEventForDetail.date_time}</span> &bull;{' '}
                    <span>{selectedEventForDetail.location}</span>
                  </p>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                {/* Description & Highlight */}
                <div className="space-y-3">
                  <h3 className="font-serif text-sm font-bold text-[#F4E9CF] uppercase tracking-wider">
                    Overview &amp; Purpose
                  </h3>
                  <p className="text-xs text-[#C8BDA6] leading-relaxed">
                    {selectedEventForDetail.description}
                  </p>
                  {selectedEventForDetail.highlight_quote && (
                    <div className="p-3 rounded-2xl bg-[#251D12] border border-[#594522] text-xs italic text-[#F5C542]">
                      {selectedEventForDetail.highlight_quote}
                    </div>
                  )}
                </div>

                {/* Agenda Timeline */}
                <div className="space-y-3 pt-4 border-t border-[#594522]/40">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-sm font-bold text-[#F4E9CF] uppercase tracking-wider flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#F5C542]" />
                      <span>Program Schedule &amp; Agenda</span>
                    </h3>
                    <span className="text-[10px] font-mono text-[#A89D88]">
                      {(selectedEventForDetail.agenda || []).length} Scheduled Sessions
                    </span>
                  </div>

                  {selectedEventForDetail.agenda && selectedEventForDetail.agenda.length > 0 ? (
                    <div className="space-y-3 relative pl-4 border-l-2 border-[#594522]/50">
                      {selectedEventForDetail.agenda.map((item, idx) => (
                        <div key={idx} className="relative space-y-1">
                          <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#F5C542] border-2 border-[#1C160E]" />
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-mono font-bold text-[#F5C542]">{item.time}</span>
                          </div>
                          <h4 className="text-xs font-bold text-[#F4E9CF]">{item.title}</h4>
                          <p className="text-[11px] text-[#A89D88]">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-[#8A7E68]">Agenda schedule will be published shortly by the organising committee.</p>
                  )}
                </div>

                {/* Confirmed Attendees Showcase */}
                {selectedEventForDetail.attendees_preview && selectedEventForDetail.attendees_preview.length > 0 && (
                  <div className="space-y-3 pt-4 border-t border-[#594522]/40">
                    <h3 className="font-serif text-sm font-bold text-[#F4E9CF] uppercase tracking-wider flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#F5C542]" />
                      <span>Confirmed Attendees Preview ({selectedEventForDetail.registered_count || 0})</span>
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {selectedEventForDetail.attendees_preview.map((att) => (
                        <div
                          key={att.id}
                          className="p-2.5 rounded-xl bg-[#141009] border border-[#594522]/50 flex items-center space-x-2.5"
                        >
                          <img
                            src={att.avatar_url}
                            alt={att.name}
                            className="w-8 h-8 rounded-full object-cover border border-[#594522]"
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[#F4E9CF] truncate">{att.name}</div>
                            <div className="text-[10px] text-[#A89D88] truncate">{att.batch_year}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Reunion Memory Wall & Notes */}
                <div className="space-y-4 pt-4 border-t border-[#594522]/40">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-sm font-bold text-[#F4E9CF] uppercase tracking-wider flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#F5C542]" />
                      <span>Reunion Memory Wall &amp; Notes</span>
                    </h3>
                    <span className="text-[10px] font-mono text-[#A89D88]">
                      {(selectedEventForDetail.memories || []).length} Notes Posted
                    </span>
                  </div>

                  {/* Add Note Form */}
                  <form onSubmit={handlePostMemory} className="p-3 rounded-2xl bg-[#141009] border border-[#594522] space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={memoryMessage}
                        onChange={(e) => setMemoryMessage(e.target.value)}
                        placeholder="Share a campus nostalgia note, meeting pledge, or greeting..."
                        className="flex-1 bg-transparent text-xs text-[#F4E9CF] placeholder-[#8A7E68] outline-none"
                      />
                      <input
                        type="text"
                        value={memoryBatchYear}
                        onChange={(e) => setMemoryBatchYear(e.target.value)}
                        placeholder="Batch (e.g. 2018)"
                        className="w-28 bg-[#1C160E] border border-[#594522] rounded-xl px-2 py-1 text-[11px] text-[#F4E9CF] placeholder-[#8A7E68] outline-none"
                      />
                      <button
                        type="submit"
                        disabled={isPostingMemory || !memoryMessage.trim()}
                        className="px-3 py-1.5 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs hover:bg-[#E5B532] disabled:opacity-50 cursor-pointer flex items-center gap-1 shrink-0"
                      >
                        <Send className="w-3 h-3" />
                        <span>Post</span>
                      </button>
                    </div>
                  </form>

                  {/* Memories Feed */}
                  <div className="space-y-3">
                    {selectedEventForDetail.memories && selectedEventForDetail.memories.length > 0 ? (
                      selectedEventForDetail.memories.map((mem) => (
                        <div key={mem.id} className="p-3 rounded-2xl bg-[#141009] border border-[#594522]/40 space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center space-x-2">
                              <img
                                src={mem.author_avatar || `https://ui-avatars.com/api/?name=${mem.author_name}&background=1C160E&color=F5C542`}
                                alt={mem.author_name}
                                className="w-6 h-6 rounded-full"
                              />
                              <strong className="text-[#F4E9CF]">{mem.author_name}</strong>
                              <span className="text-[10px] text-[#F5C542] font-mono">({mem.author_batch || 'Alumni'})</span>
                            </div>
                            <span className="text-[10px] text-[#8A7E68]">Recent</span>
                          </div>
                          <p className="text-xs text-[#C8BDA6] leading-relaxed pl-8">
                            "{mem.message}"
                          </p>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-[#8A7E68] text-center py-4">Be the first to leave a greeting on this reunion memory wall!</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-[#17120A] border-t border-[#594522] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedEventForDetail(null)}
                  className="px-4 py-2 rounded-xl bg-[#141009] border border-[#594522] text-xs font-semibold text-[#A89D88] hover:text-[#F4E9CF] cursor-pointer"
                >
                  Close
                </button>

                {selectedEventForDetail.is_registered ? (
                  <button
                    type="button"
                    onClick={() => {
                      const cur = selectedEventForDetail;
                      setSelectedEventForDetail(null);
                      setSelectedEventForTicket(cur);
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-white font-bold text-xs hover:bg-emerald-600 flex items-center space-x-1.5 cursor-pointer shadow-md"
                  >
                    <Ticket className="w-3.5 h-3.5" />
                    <span>View My Digital Pass</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      handleRegister(selectedEventForDetail);
                      setSelectedEventForDetail(null);
                    }}
                    className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs hover:bg-[#E5B532] flex items-center space-x-1.5 cursor-pointer shadow-md"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Confirm Attendance</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 3: ATTENDEE ROSTER & CHECK-IN MODAL (Manage Events)
      ========================================================================= */}
      <AnimatePresence>
        {selectedEventForRoster && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-4xl rounded-3xl bg-[#1C160E] border-2 border-[#594522] shadow-2xl overflow-hidden my-8"
            >
              {/* Header */}
              <div className="p-4 bg-[#17120A] border-b border-[#594522] flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-[#2A2012] border border-[#F5C542]/40 flex items-center justify-center text-[#F5C542]">
                    <Users className="w-5 h-5 text-[#F5C542]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#F4E9CF]">
                      Attendee Roster &amp; Gate Check-In Console
                    </h3>
                    <p className="text-xs text-[#A89D88]">
                      {selectedEventForRoster.title} &bull; {rosterData.length} Confirmed Attendees
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEventForRoster(null)}
                  className="p-1.5 rounded-xl hover:bg-[#251D12] text-[#8A7E68] hover:text-[#F4E9CF] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Roster Controls: Search & CSV Simulation */}
              <div className="p-4 bg-[#141009] border-b border-[#594522]/40 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center bg-[#1C160E] border border-[#594522] rounded-xl px-3 py-1.5 text-xs flex-1 max-w-xs">
                  <Search className="w-3.5 h-3.5 text-[#8A7E68] mr-2 shrink-0" />
                  <input
                    type="text"
                    value={rosterSearch}
                    onChange={(e) => setRosterSearch(e.target.value)}
                    placeholder="Search attendee name, ticket code, batch..."
                    className="bg-transparent text-xs text-[#F4E9CF] placeholder-[#8A7E68] outline-none w-full"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => showToast('Attendee roster exported as CSV!')}
                    className="px-3 py-1.5 rounded-xl bg-[#251D12] border border-[#594522] hover:border-[#F5C542] text-xs font-semibold text-[#F4E9CF] flex items-center space-x-1.5 cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Roster Table */}
              <div className="p-4 max-h-[60vh] overflow-y-auto">
                {isLoadingRoster ? (
                  <div className="py-12 text-center text-xs text-[#A89D88]">Loading attendee roster...</div>
                ) : rosterData.length === 0 ? (
                  <div className="py-12 text-center text-xs text-[#8A7E68]">No confirmed registrations found for this event yet.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#594522]/40 text-[#8A7E68] font-mono text-[10px] uppercase">
                          <th className="py-2.5 px-3">Attendee</th>
                          <th className="py-2.5 px-3">Role / Cohort</th>
                          <th className="py-2.5 px-3">Ticket Pass Code</th>
                          <th className="py-2.5 px-3">Registered At</th>
                          <th className="py-2.5 px-3 text-right">Check-In Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#594522]/20">
                        {rosterData
                          .filter(a => {
                            if (!rosterSearch) return true;
                            const term = rosterSearch.toLowerCase();
                            return (
                              a.name.toLowerCase().includes(term) ||
                              a.ticket_code.toLowerCase().includes(term) ||
                              a.batch_year.toLowerCase().includes(term)
                            );
                          })
                          .map((att) => (
                            <tr key={att.registration_id} className="hover:bg-[#141009]/60 transition-colors">
                              <td className="py-3 px-3">
                                <div className="font-semibold text-[#F4E9CF]">{att.name}</div>
                                <div className="text-[10px] text-[#8A7E68]">{att.email}</div>
                              </td>
                              <td className="py-3 px-3">
                                <span className="capitalize text-[#C8BDA6] font-semibold">{att.role}</span>
                                <div className="text-[10px] text-[#F5C542]">{att.batch_year}</div>
                              </td>
                              <td className="py-3 px-3">
                                <span className="font-mono text-[#F5C542] bg-[#141009] px-2 py-0.5 rounded border border-[#594522]/50 text-[10px]">
                                  {att.ticket_code}
                                </span>
                              </td>
                              <td className="py-3 px-3 text-[11px] text-[#A89D88]">
                                {att.registered_at ? new Date(att.registered_at).toLocaleDateString() : 'Confirmed'}
                              </td>
                              <td className="py-3 px-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => handleToggleCheckIn(selectedEventForRoster.id, att.registration_id)}
                                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold inline-flex items-center space-x-1 cursor-pointer transition-all ${att.checked_in
                                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                                    : 'bg-[#141009] text-[#8A7E68] border border-[#594522] hover:text-[#F4E9CF] hover:border-[#F5C542]'
                                    }`}
                                >
                                  {att.checked_in ? (
                                    <>
                                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                                      <span>Admitted</span>
                                    </>
                                  ) : (
                                    <>
                                      <Square className="w-3 h-3 text-[#8A7E68]" />
                                      <span>Check In</span>
                                    </>
                                  )}
                                </button>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-4 bg-[#17120A] border-t border-[#594522] flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedEventForRoster(null)}
                  className="px-4 py-2 rounded-xl bg-[#141009] border border-[#594522] text-xs font-semibold text-[#A89D88] hover:text-[#F4E9CF] cursor-pointer"
                >
                  Close Console
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 4: EDIT EVENT MODAL (Manage Events)
      ========================================================================= */}
      <AnimatePresence>
        {selectedEventForEdit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-xl rounded-3xl bg-[#1C160E] border-2 border-[#594522] shadow-2xl overflow-hidden my-8"
            >
              <div className="p-4 bg-[#17120A] border-b border-[#594522] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Edit3 className="w-4 h-4 text-sky-400" />
                  <h3 className="font-serif text-sm font-bold text-[#F4E9CF]">Edit Gathering Details</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEventForEdit(null)}
                  className="p-1.5 rounded-xl hover:bg-[#251D12] text-[#8A7E68] hover:text-[#F4E9CF] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveEdit} className="p-6 space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Title</label>
                  <input
                    type="text"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] outline-none focus:border-[#F5C542]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Category</label>
                    <select
                      value={editType}
                      onChange={(e) => setEditType(e.target.value)}
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] outline-none"
                    >
                      <option value="reunion">Alumni Reunion</option>
                      <option value="conference">Conference</option>
                      <option value="workshop">Workshop</option>
                      <option value="hackathon">Hackathon</option>
                      <option value="networking">Networking</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Capacity Seats</label>
                    <input
                      type="number"
                      value={editCapacity}
                      onChange={(e) => setEditCapacity(Number(e.target.value))}
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Date &amp; Time</label>
                  <input
                    type="text"
                    required
                    value={editDateTime}
                    onChange={(e) => setEditDateTime(e.target.value)}
                    className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Venue / Location</label>
                  <input
                    type="text"
                    required
                    value={editLocation}
                    onChange={(e) => setEditLocation(e.target.value)}
                    className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Description</label>
                  <textarea
                    rows={3}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] outline-none resize-none"
                  />
                </div>

                <div className="pt-3 border-t border-[#594522]/40 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedEventForEdit(null)}
                    className="px-4 py-2 rounded-xl bg-[#141009] border border-[#594522] text-xs font-semibold text-[#A89D88]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingEdit}
                    className="px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] font-bold text-xs hover:bg-[#E5B532]"
                  >
                    {isSavingEdit ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 5: HOST / ORGANISE REUNION OR EVENT MODAL
      ========================================================================= */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-2xl rounded-3xl bg-[#1C160E] border-2 border-[#594522] shadow-2xl overflow-hidden my-8"
            >
              {/* Header */}
              <div className="p-4 bg-[#17120A] border-b border-[#594522] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-xl bg-[#2A2012] border border-[#F5C542]/40 flex items-center justify-center text-[#F5C542]">
                    <Plus className="w-4 h-4 text-[#F5C542]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[#F4E9CF]">
                      {user?.role === 'alumni' ? 'Host Alumni Reunion or Chapter Mixer' : 'Publish Institutional Event'}
                    </h3>
                    <p className="text-[10px] font-mono text-[#A89D88]">Official MSGI Nexus Ecosystem Event Submission</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="p-1.5 rounded-xl hover:bg-[#251D12] text-[#8A7E68] hover:text-[#F4E9CF] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form Body */}
              <form onSubmit={handleCreateEventSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Title */}
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Event / Reunion Title *</label>
                    <input
                      type="text"
                      required
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      placeholder="e.g. Class of 2018 10th Homecoming or Tokyo Chapter Mixer"
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] placeholder-[#8A7E68] outline-none focus:border-[#F5C542]"
                    />
                  </div>

                  {/* Category */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Gathering Type *</label>
                    <select
                      value={formType}
                      onChange={(e) => setFormType(e.target.value as any)}
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] outline-none focus:border-[#F5C542]"
                    >
                      <option value="reunion">Alumni Milestone Reunion</option>
                      <option value="conference">Academic Conference</option>
                      <option value="workshop">Technical Workshop / Masterclass</option>
                      <option value="hackathon">Hackathon &amp; Innovation Sprint</option>
                      <option value="networking">Chapter Mixer &amp; Networking</option>
                    </select>
                  </div>

                  {/* Target Batch */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Target Cohort / Batch *</label>
                    <input
                      type="text"
                      required
                      value={formBatch}
                      onChange={(e) => setFormBatch(e.target.value)}
                      placeholder="e.g. Class of 2018, All Batches, Japan Cohort"
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] placeholder-[#8A7E68] outline-none focus:border-[#F5C542]"
                    />
                  </div>

                  {/* Date & Time */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Date &amp; Time (with Timezone) *</label>
                    <input
                      type="text"
                      required
                      value={formDateTime}
                      onChange={(e) => setFormDateTime(e.target.value)}
                      placeholder="e.g. January 16, 2027 • 18:30 JST"
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] placeholder-[#8A7E68] outline-none focus:border-[#F5C542]"
                    />
                  </div>

                  {/* Capacity */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Max Capacity Seats</label>
                    <input
                      type="number"
                      min={10}
                      max={2000}
                      value={formCapacity}
                      onChange={(e) => setFormCapacity(Number(e.target.value))}
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] outline-none focus:border-[#F5C542]"
                    />
                  </div>

                  {/* Location */}
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Venue / Physical Location *</label>
                    <input
                      type="text"
                      required
                      value={formLocation}
                      onChange={(e) => setFormLocation(e.target.value)}
                      placeholder="e.g. Roppongi Hills Club, Tokyo or MSEC Campus Quadrangle"
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] placeholder-[#8A7E68] outline-none focus:border-[#F5C542]"
                    />
                  </div>

                  {/* Virtual toggle */}
                  <div className="col-span-2 flex items-center space-x-2 pt-1">
                    <input
                      type="checkbox"
                      id="isVirtualCheckbox"
                      checked={formIsVirtual}
                      onChange={(e) => setFormIsVirtual(e.target.checked)}
                      className="rounded border-[#594522] text-[#F5C542] focus:ring-[#F5C542]"
                    />
                    <label htmlFor="isVirtualCheckbox" className="text-xs text-[#C8BDA6] cursor-pointer">
                      This event has a live virtual broadcast link (Zoom / Google Meet)
                    </label>
                  </div>

                  {formIsVirtual && (
                    <div className="col-span-2 space-y-1">
                      <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Virtual Meeting URL</label>
                      <input
                        type="url"
                        value={formVirtualLink}
                        onChange={(e) => setFormVirtualLink(e.target.value)}
                        placeholder="https://meet.msgi.nexus/event-live"
                        className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] placeholder-[#8A7E68] outline-none"
                      />
                    </div>
                  )}

                  {/* Description */}
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Full Description &amp; Theme *</label>
                    <textarea
                      required
                      rows={3}
                      value={formDescription}
                      onChange={(e) => setFormDescription(e.target.value)}
                      placeholder="Detail the agenda, dress code, speaker lineup, and reunion activities..."
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] placeholder-[#8A7E68] outline-none focus:border-[#F5C542] resize-none"
                    />
                  </div>

                  {/* Highlight Quote */}
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Highlight Motto / Nostalgia Quote</label>
                    <input
                      type="text"
                      value={formHighlightQuote}
                      onChange={(e) => setFormHighlightQuote(e.target.value)}
                      placeholder="e.g. '10 years of leadership, one unbreakable brotherhood.'"
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] placeholder-[#8A7E68] outline-none"
                    />
                  </div>

                  {/* Cover Image Preset */}
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-mono uppercase text-[#A89D88] block">Banner Image URL</label>
                    <input
                      type="url"
                      value={formBannerUrl}
                      onChange={(e) => setFormBannerUrl(e.target.value)}
                      className="w-full bg-[#141009] border border-[#594522] rounded-xl px-3 py-2 text-xs text-[#F4E9CF] outline-none"
                    />
                    <div className="flex gap-2 pt-1 text-[10px] text-[#A89D88]">
                      <span>Quick presets:</span>
                      <button
                        type="button"
                        onClick={() => setFormBannerUrl('https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200')}
                        className="text-[#F5C542] hover:underline"
                      >
                        Gala Reunion
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormBannerUrl('https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1200')}
                        className="text-[#F5C542] hover:underline"
                      >
                        Tokyo Skyline
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormBannerUrl('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200')}
                        className="text-[#F5C542] hover:underline"
                      >
                        Tech Hackathon
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#594522]/40 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 rounded-xl bg-[#141009] border border-[#594522] text-xs font-semibold text-[#A89D88] hover:text-[#F4E9CF] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F5C542] to-[#E5B532] text-[#120D05] font-bold text-xs hover:brightness-110 disabled:opacity-50 flex items-center space-x-1.5 shadow-lg shadow-[#F5C542]/20 cursor-pointer"
                  >
                    <Check className="w-4 h-4 text-[#120D05]" />
                    <span>{isSubmitting ? 'Publishing Gathering...' : 'Publish Gathering'}</span>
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
