import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { CourseItem } from '../types';
import { CustomDropdown, DropdownOption } from '../components/common/CustomDropdown';
import {
  GraduationCap,
  Clock,
  BookOpen,
  Star,
  CheckCircle2,
  Users,
  Search,
  Award,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Code2,
  Cpu,
  Shield,
  Layers,
  X,
  FileCheck
} from 'lucide-react';

export const Learning: React.FC = () => {
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [myCourses, setMyCourses] = useState<any[]>([]);
  const [metrics, setMetrics] = useState<any>({
    total_courses: 6,
    total_enrolled_learners: 2840,
    total_accredited_hours: 134,
    average_rating: 4.92
  });
  const [activeTab, setActiveTab] = useState<'all' | 'my' | 'certifications' | 'matrix'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<CourseItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchCoursesAndMetrics = async () => {
    setIsLoading(true);
    try {
      const [coursesData, metricsData, myCoursesData] = await Promise.all([
        api.getCourses(selectedCategory, selectedLevel, searchQuery),
        api.getLearningMetrics().catch(() => null),
        api.getMyCourses().catch(() => [])
      ]);
      setCourses(coursesData);
      if (metricsData) setMetrics(metricsData);
      if (myCoursesData) setMyCourses(myCoursesData);
    } catch (err) {
      console.error('Failed to load courses:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCoursesAndMetrics();
  }, [selectedCategory, selectedLevel]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCoursesAndMetrics();
  };

  const handleEnroll = async (courseId: string, courseTitle: string) => {
    try {
      const res = await api.enrollCourse(courseId);
      setToastMessage(res.message || `Successfully enrolled in ${courseTitle}!`);
      // Update local enrolled status
      setCourses(prev =>
        prev.map(c => (c.id === courseId ? { ...c, is_enrolled: true, enrolled_count: (c.enrolled_count || 0) + 1 } : c))
      );
      if (selectedCourseForModal?.id === courseId) {
        setSelectedCourseForModal(prev => (prev ? { ...prev, is_enrolled: true } : null));
      }
      // Refresh my courses list
      api.getMyCourses().then(res => setMyCourses(res)).catch(() => {});
      setTimeout(() => setToastMessage(null), 3500);
    } catch (err) {
      console.error(err);
      setToastMessage('Enrollment failed. Please try again.');
      setTimeout(() => setToastMessage(null), 3000);
    }
  };

  const categoryOptions: DropdownOption[] = [
    { value: 'all', label: 'All Disciplines', badge: `${courses.length}` },
    { value: 'Artificial Intelligence', label: 'AI & Autonomous Agents' },
    { value: 'Robotics', label: 'Robotics & Embedded Systems' },
    { value: 'Cybersecurity', label: 'Cybersecurity & Cryptography' },
    { value: 'Biomedical', label: 'Biomedical Engineering & AI' },
    { value: 'CleanTech', label: 'EV Powertrain & CleanTech' },
    { value: 'Japanese', label: 'Bilingual Business Japanese' }
  ];

  const levelOptions: DropdownOption[] = [
    { value: 'all', label: 'All Skill Levels' },
    { value: 'Intermediate', label: 'Intermediate' },
    { value: 'Advanced', label: 'Advanced' },
    { value: 'Professional', label: 'Professional / Research' }
  ];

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
              Learning Academy &amp; Masterclasses
            </h1>
            <p className="text-xs sm:text-sm text-[#C8BDA6] leading-relaxed">
              Curated masterclasses instructed by distinguished MSGI alumni engineering leaders at Google DeepMind, Sony Robotics, and Stanford. Earn verifiable institutional credentials and level up deep-tech competencies.
            </p>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-sm sm:text-base font-mono font-bold text-[#F5C542]">
                {metrics.total_courses || 6}
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Masterclasses</div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-sm sm:text-base font-mono font-bold text-[#F5C542]">
                {metrics.total_accredited_hours || 134} hrs
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Accredited</div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-sm sm:text-base font-mono font-bold text-emerald-400">
                {metrics.total_enrolled_learners ? metrics.total_enrolled_learners.toLocaleString() : '2,840+'}
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Learners</div>
            </div>

            <div className="px-3.5 py-2.5 rounded-2xl bg-[#140E08]/80 border border-[#594522]/50 shadow-md">
              <div className="text-sm sm:text-base font-mono font-bold text-[#F5C542] flex items-center gap-1">
                <span>{metrics.average_rating || 4.9}</span>
                <Star className="w-3 h-3 fill-[#F5C542] text-[#F5C542]" />
              </div>
              <div className="text-[10px] text-[#A89D88] uppercase tracking-wider">Avg Rating</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 pt-5 border-t border-[#594522]/50 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>All Masterclasses</span>
              <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                activeTab === 'all' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
              }`}>
                {courses.length}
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
              <BookOpen className="w-3.5 h-3.5" />
              <span>My Enrolled Curriculum</span>
              {myCourses.length > 0 && (
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                  activeTab === 'my' ? 'bg-[#120D05] text-[#F5C542]' : 'bg-[#1C160E] text-[#A89D88]'
                }`}>
                  {myCourses.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('certifications')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'certifications'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Accreditation &amp; Certs</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('matrix')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all cursor-pointer ${
                activeTab === 'matrix'
                  ? 'bg-[#F5C542] text-[#120D05] font-bold shadow-md shadow-[#F5C542]/20'
                  : 'bg-[#140E08]/90 border border-[#594522]/60 text-[#A89D88] hover:text-[#F4E9CF]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Curriculum Blueprint</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search Row (Only active when browsing all masterclasses) */}
      {activeTab === 'all' && (
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A89D88]" />
            <input
              type="text"
              placeholder="Search masterclasses by topic, instructor, or tech stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#140E08]/80 border border-[#594522]/60 text-xs text-[#F4E9CF] placeholder-[#7D6F5A] focus:outline-none focus:border-[#F5C542] transition-colors"
            />
          </form>

          <div className="flex items-center gap-3 flex-wrap">
            <CustomDropdown
              value={selectedCategory}
              onChange={setSelectedCategory}
              options={categoryOptions}
              menuWidth="w-64"
            />

            <CustomDropdown
              value={selectedLevel}
              onChange={setSelectedLevel}
              options={levelOptions}
              menuWidth="w-56"
            />
          </div>
        </div>
      )}

      {/* TAB 1: ALL MASTERCLASSES */}
      {activeTab === 'all' && (
        <>
          {isLoading ? (
            <div className="py-20 text-center text-xs text-[#A89D88]">
              Loading accredited masterclasses...
            </div>
          ) : courses.length === 0 ? (
            <div className="py-20 text-center rounded-2xl bg-[#140E08]/40 border border-[#594522]/30 p-8">
              <GraduationCap className="w-10 h-10 text-[#594522] mx-auto mb-3" />
              <div className="text-sm font-bold text-[#F4E9CF]">No masterclasses found</div>
              <p className="text-xs text-[#A89D88] mt-1">Try resetting your filters or search terms.</p>
              <button
                type="button"
                onClick={() => { setSelectedCategory('all'); setSelectedLevel('all'); setSearchQuery(''); }}
                className="mt-4 px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="rounded-2xl bg-[#140E08]/60 backdrop-blur-xl border border-[#594522]/40 hover:border-[#F5C542]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden group shadow-lg"
                >
                  <div>
                    {/* Course Banner */}
                    <div className="relative h-44 w-full overflow-hidden bg-[#1E170F]">
                      <img
                        src={course.thumbnail_url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600'}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#140E08] via-transparent to-black/40" />

                      {/* Chips on Banner */}
                      <div className="absolute top-3 left-3 flex items-center gap-1.5 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#140E08]/90 text-[#F5C542] border border-[#F5C542]/40 backdrop-blur-md">
                          {course.category}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-black/60 text-[#C8BDA6] border border-white/10 backdrop-blur-md">
                          {course.level}
                        </span>
                      </div>

                      <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-black/70 text-[#F5C542] border border-[#594522] backdrop-blur-md">
                        <Clock className="w-3 h-3 text-[#F5C542]" />
                        <span>{course.duration_hours}h</span>
                      </div>

                      {/* Instructor Tag */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                        <span className="text-[#F4E9CF] font-medium drop-shadow-md truncate">
                          {course.instructor_name}
                        </span>
                        <div className="flex items-center gap-1 text-[#F5C542] font-mono text-[11px] font-bold shrink-0">
                          <Star className="w-3 h-3 fill-[#F5C542] text-[#F5C542]" />
                          <span>{course.rating || 4.9}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-5 space-y-3">
                      <h3 className="font-serif text-base font-bold text-[#F4E9CF] group-hover:text-[#F5C542] transition-colors leading-snug line-clamp-2">
                        {course.title}
                      </h3>

                      <p className="text-xs text-[#C8BDA6] leading-relaxed line-clamp-2">
                        {course.description}
                      </p>

                      {/* Prerequisites & Certification */}
                      <div className="space-y-1.5 pt-2 border-t border-[#594522]/30">
                        {course.certification_name && (
                          <div className="flex items-center gap-1.5 text-[11px] text-[#E0D2B4]">
                            <Award className="w-3.5 h-3.5 text-[#F5C542] shrink-0" />
                            <span className="truncate">{course.certification_name}</span>
                          </div>
                        )}
                        <div className="flex items-center justify-between text-[11px] text-[#A89D88]">
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-3 h-3 text-[#A89D88]" />
                            <span>{course.modules_count || 6} Curriculum Modules</span>
                          </span>
                          <span className="flex items-center gap-1 font-mono">
                            <Users className="w-3 h-3 text-[#A89D88]" />
                            <span>{(course.enrolled_count || 120).toLocaleString()} enrolled</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="p-5 pt-0 border-t border-[#594522]/30 flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedCourseForModal(course)}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#1C160E] hover:bg-[#251D12] border border-[#594522]/70 text-[#E0D2B4] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#F5C542]" />
                      <span>Syllabus</span>
                    </button>

                    {course.is_enrolled ? (
                      <div className="flex-1 py-2 px-3 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 text-xs font-semibold flex items-center justify-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Enrolled</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleEnroll(course.id, course.title)}
                        className="flex-1 py-2 px-3 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md shadow-[#F5C542]/10"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#120D05]" />
                        <span>Enroll Now</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* TAB 2: MY ENROLLED CURRICULUM */}
      {activeTab === 'my' && (
        <div className="space-y-6">
          {myCourses.length === 0 ? (
            <div className="py-20 text-center rounded-2xl bg-[#140E08]/40 border border-[#594522]/30 p-8">
              <BookOpen className="w-10 h-10 text-[#594522] mx-auto mb-3" />
              <div className="text-sm font-bold text-[#F4E9CF]">No enrolled masterclasses yet</div>
              <p className="text-xs text-[#A89D88] mt-1">
                Browse our accredited masterclasses and enroll to start building verifiable credentials.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className="mt-4 px-4 py-2 rounded-xl bg-[#F5C542] text-[#120D05] text-xs font-bold"
              >
                Browse Masterclasses
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myCourses.map((mc, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#140E08]/70 border border-[#594522]/60 p-6 flex flex-col justify-between space-y-4 shadow-xl"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1E170F] text-[#F5C542] border border-[#594522]">
                        {mc.category || 'Advanced Engineering'}
                      </span>
                      <span className="text-emerald-400 font-mono text-[11px] font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{mc.status || 'Active In-Progress'}</span>
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-bold text-[#F4E9CF]">
                      {mc.title}
                    </h3>

                    <p className="text-xs text-[#A89D88]">
                      Lead Instructor: <span className="text-[#E0D2B4] font-medium">{mc.instructor}</span> • {mc.duration_hours || 24} Accredited Hours
                    </p>

                    {/* Progress Bar */}
                    <div className="space-y-1.5 pt-2">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-[#A89D88]">Curriculum Progress</span>
                        <span className="text-[#F5C542] font-bold">{mc.progress_percentage || 15}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#1E170F] overflow-hidden border border-[#594522]/40">
                        <div
                          className="h-full bg-gradient-to-r from-amber-600 via-[#F5C542] to-amber-300 rounded-full transition-all duration-500"
                          style={{ width: `${mc.progress_percentage || 15}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#594522]/40 flex items-center justify-between">
                    <div className="text-[11px] text-[#C8BDA6] flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-[#F5C542]" />
                      <span>{mc.certification_name || 'Accredited Certificate'}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const target = courses.find(c => c.id === mc.course_id);
                        if (target) setSelectedCourseForModal(target);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#251D12] hover:bg-[#2F2417] border border-[#594522] text-[#F5C542] text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      <span>Resume Module</span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#F5C542]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ACCREDITATION & CERTIFICATIONS */}
      {activeTab === 'certifications' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[#140E08]/60 border border-[#594522]/50 p-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#F4E9CF]">
              MSGI Global Accreditation Standards
            </h2>
            <p className="text-xs text-[#C8BDA6] leading-relaxed max-w-3xl">
              All masterclasses are mapped directly to ABET accreditation criteria and IEEE/ACM curriculum guidelines. Upon completion of coursework and submission of the capstone laboratory project, alumni and students receive a cryptographically signed digital credential verifiable across global engineering institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#140E08]/80 border border-[#594522]/60 p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#1E170F] border border-[#F5C542]/40 flex items-center justify-center text-[#F5C542]">
                <FileCheck className="w-5 h-5 text-[#F5C542]" />
              </div>
              <h3 className="text-sm font-bold text-[#F4E9CF]">Verifiable On-Chain Credentials</h3>
              <p className="text-xs text-[#A89D88] leading-relaxed">
                Certificates carry a tamper-proof cryptographic signature with public verification URLs for LinkedIn, GitHub, and academic transcripts.
              </p>
            </div>

            <div className="rounded-2xl bg-[#140E08]/80 border border-[#594522]/60 p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#1E170F] border border-[#F5C542]/40 flex items-center justify-center text-[#F5C542]">
                <Code2 className="w-5 h-5 text-[#F5C542]" />
              </div>
              <h3 className="text-sm font-bold text-[#F4E9CF]">Hands-on Capstone Projects</h3>
              <p className="text-xs text-[#A89D88] leading-relaxed">
                Learners must complete production-grade GitHub repositories evaluated by alumni senior architects before certifications are conferred.
              </p>
            </div>

            <div className="rounded-2xl bg-[#140E08]/80 border border-[#594522]/60 p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#1E170F] border border-[#F5C542]/40 flex items-center justify-center text-[#F5C542]">
                <Cpu className="w-5 h-5 text-[#F5C542]" />
              </div>
              <h3 className="text-sm font-bold text-[#F4E9CF]">Institutional Dual-Endorsement</h3>
              <p className="text-xs text-[#A89D88] leading-relaxed">
                Co-certified with partner engineering councils across Tokyo, Silicon Valley, and India to streamline international technical hiring.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: CURRICULUM MATRIX */}
      {activeTab === 'matrix' && (
        <div className="rounded-2xl bg-[#140E08]/60 border border-[#594522]/50 p-6 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#594522]/60 text-[#F5C542] font-mono">
                <th className="pb-3 font-semibold">Masterclass Title</th>
                <th className="pb-3 font-semibold">Discipline</th>
                <th className="pb-3 font-semibold">Level</th>
                <th className="pb-3 font-semibold">Hours</th>
                <th className="pb-3 font-semibold">Certification Conferred</th>
                <th className="pb-3 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#594522]/30 text-[#C8BDA6]">
              {courses.map((c) => (
                <tr key={c.id} className="hover:bg-[#1E170F]/50 transition-colors">
                  <td className="py-3.5 pr-4 font-semibold text-[#F4E9CF]">{c.title}</td>
                  <td className="py-3.5 pr-4">{c.category}</td>
                  <td className="py-3.5 pr-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#1E170F] border border-[#594522] text-[#E0D2B4]">
                      {c.level}
                    </span>
                  </td>
                  <td className="py-3.5 pr-4 font-mono">{c.duration_hours}h</td>
                  <td className="py-3.5 pr-4 text-[#F5C542]">{c.certification_name || 'Accredited Certificate'}</td>
                  <td className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setSelectedCourseForModal(c)}
                      className="px-2.5 py-1 rounded-lg bg-[#251D12] hover:bg-[#F5C542] hover:text-[#120D05] border border-[#594522] text-xs font-semibold transition-all"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SYLLABUS & BLUEPRINT MODAL */}
      <AnimatePresence>
        {selectedCourseForModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCourseForModal(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar rounded-3xl bg-[#140E08] border border-[#594522] p-6 sm:p-8 shadow-2xl z-10 space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#1E170F] text-[#F5C542] border border-[#594522]">
                      {selectedCourseForModal.category}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-black/60 text-[#C8BDA6] border border-white/10">
                      {selectedCourseForModal.level}
                    </span>
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F4E9CF] pt-1">
                    {selectedCourseForModal.title}
                  </h2>
                  <p className="text-xs text-[#A89D88]">
                    Instructor: <span className="text-[#E0D2B4] font-medium">{selectedCourseForModal.instructor_name}</span> • {selectedCourseForModal.duration_hours} Accredited Hours
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCourseForModal(null)}
                  className="p-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Description */}
              <div className="p-4 rounded-2xl bg-[#1A120B] border border-[#594522]/50 text-xs text-[#C8BDA6] leading-relaxed">
                {selectedCourseForModal.description}
              </div>

              {/* Prerequisites & Credential */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#1E170F] border border-[#594522]/40 text-xs">
                  <div className="text-[10px] text-[#A89D88] uppercase tracking-wider font-mono">Prerequisites</div>
                  <div className="text-[#F4E9CF] font-medium mt-0.5">{selectedCourseForModal.prerequisites || 'Basic Programming Proficiency'}</div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#1E170F] border border-[#594522]/40 text-xs">
                  <div className="text-[10px] text-[#A89D88] uppercase tracking-wider font-mono">Accredited Credential</div>
                  <div className="text-[#F5C542] font-medium mt-0.5">{selectedCourseForModal.certification_name || 'MSGI Certified Engineer'}</div>
                </div>
              </div>

              {/* Syllabus Breakdown */}
              <div className="space-y-3">
                <h3 className="font-serif text-sm font-bold text-[#F4E9CF] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#F5C542]" />
                  <span>Curriculum Syllabus &amp; Laboratory Milestones</span>
                </h3>

                {selectedCourseForModal.syllabus && selectedCourseForModal.syllabus.length > 0 ? (
                  <div className="space-y-3">
                    {selectedCourseForModal.syllabus.map((mod, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl bg-[#17100A] border border-[#594522]/40 p-3.5 space-y-2"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#F4E9CF]">
                            Module {mod.module_number}: {mod.title}
                          </span>
                          <span className="text-[#F5C542] font-mono text-[11px] font-semibold">{mod.hours} hrs</span>
                        </div>

                        {mod.topics && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {mod.topics.map((t: string, i: number) => (
                              <span key={i} className="px-2 py-0.5 rounded-md text-[10px] bg-[#1E170F] text-[#A89D88] border border-[#594522]/40">
                                {t}
                              </span>
                            ))}
                          </div>
                        )}

                        {mod.lab_project && (
                          <div className="text-[11px] text-emerald-400 font-mono pt-1 flex items-center gap-1.5">
                            <Code2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>Lab Milestone: {mod.lab_project}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-6 text-center text-xs text-[#A89D88] bg-[#17100A] rounded-xl border border-[#594522]/30">
                    6 comprehensive weekly modules including hands-on repository labs and capstone evaluation.
                  </div>
                )}
              </div>

              {/* Modal Action Footer */}
              <div className="pt-4 border-t border-[#594522]/50 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCourseForModal(null)}
                  className="px-4 py-2 rounded-xl bg-[#1E170F] border border-[#594522] text-[#A89D88] hover:text-[#F4E9CF] text-xs font-semibold"
                >
                  Close
                </button>

                {selectedCourseForModal.is_enrolled ? (
                  <div className="px-5 py-2 rounded-xl bg-emerald-950/50 border border-emerald-500/50 text-emerald-400 text-xs font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Already Enrolled</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleEnroll(selectedCourseForModal.id, selectedCourseForModal.title)}
                    className="px-5 py-2 rounded-xl bg-[#F5C542] hover:bg-[#e5b734] text-[#120D05] text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-[#F5C542]/20"
                  >
                    <Sparkles className="w-4 h-4 text-[#120D05]" />
                    <span>Enroll in Masterclass</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
