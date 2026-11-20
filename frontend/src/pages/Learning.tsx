import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CourseItem } from '../types';
import {
  GraduationCap,
  Clock,
  BookOpen,
  Star,
  CheckCircle2,
  Users,
  Sparkles
} from 'lucide-react';

export const Learning: React.FC = () => {
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [enrolledMsg, setEnrolledMsg] = useState<string | null>(null);

  const fetchCourses = () => {
    setIsLoading(true);
    api.getCourses().then(res => {
      setCourses(res);
      setIsLoading(false);
    }).catch(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleEnroll = async (courseId: string) => {
    try {
      const res = await api.enrollCourse(courseId);
      setEnrolledMsg(res.message);
      fetchCourses();
      setTimeout(() => setEnrolledMsg(null), 2500);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-amber-300 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
            Module 09
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Learning Academy & Technical Masterclasses
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Alumni-led engineering masterclasses, accredited certifications, and localized language preparation.
        </p>
      </div>

      {enrolledMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs font-bold text-emerald-300 flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          {enrolledMsg}
        </div>
      )}

      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-400">Loading courses...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="glass-panel rounded-2xl overflow-hidden hover:border-amber-400/30 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <img
                  src={course.thumbnail_url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600'}
                  alt={course.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-amber-300">
                    <span className="px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20">{course.category}</span>
                    <span className="px-2 py-0.5 rounded-full bg-white/[0.04] text-slate-300 border border-white/[0.06]">{course.level}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white leading-snug group-hover:text-amber-300 transition-colors">{course.title}</h3>
                  <p className="text-xs text-slate-400">Instructor: <strong className="text-white">{course.instructor_name}</strong></p>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">{course.description}</p>
                </div>
              </div>

              <div className="p-5 pt-0 space-y-3.5">
                <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-white/[0.06]">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" /> {course.duration_hours} Hours
                  </span>
                  <span className="flex items-center gap-1 font-bold text-amber-300">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {course.rating}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-slate-400">
                    <Users className="w-3.5 h-3.5 text-slate-500" /> {course.enrolled_count}
                  </span>
                </div>

                <button
                  onClick={() => handleEnroll(course.id)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md shadow-amber-400/20 transition-all flex items-center justify-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5" /> Enroll in Masterclass
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
