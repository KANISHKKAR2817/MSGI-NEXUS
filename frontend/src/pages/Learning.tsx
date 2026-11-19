import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { CourseItem } from '../types';
import {
  GraduationCap,
  Clock,
  BookOpen,
  Star,
  CheckCircle2,
  Users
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
      <div className="border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600 bg-gold-50 px-2.5 py-0.5 rounded border border-gold-200">
            Module 09
          </span>
          <h1 className="text-xl sm:text-2xl font-display font-bold text-navy-950">
            Learning Academy & Technical Masterclasses
          </h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">
          Alumni-led engineering masterclasses, accredited certifications, and localized language preparation.
        </p>
      </div>

      {enrolledMsg && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-900 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {enrolledMsg}
        </div>
      )}

      {isLoading ? (
        <div className="py-12 text-center text-xs text-slate-500">Loading courses...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-gold-500/40 transition-all flex flex-col justify-between">
              <div>
                <img
                  src={course.thumbnail_url || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600'}
                  alt={course.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-[10px] uppercase font-bold text-gold-700">
                    <span>{course.category}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700">{course.level}</span>
                  </div>
                  <h3 className="text-sm font-bold text-navy-950 leading-snug">{course.title}</h3>
                  <p className="text-xs text-slate-500">Instructor: <strong className="text-navy-900">{course.instructor_name}</strong></p>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{course.description}</p>
                </div>
              </div>

              <div className="p-5 pt-0 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> {course.duration_hours} Hours
                  </span>
                  <span className="flex items-center gap-1 font-bold text-amber-600">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {course.rating}
                  </span>
                  <span className="flex items-center gap-1 text-[11px]">
                    <Users className="w-3.5 h-3.5 text-slate-400" /> {course.enrolled_count}
                  </span>
                </div>

                <button
                  onClick={() => handleEnroll(course.id)}
                  className="w-full py-2.5 rounded-xl bg-navy-950 text-gold-300 font-bold text-xs hover:bg-navy-900 transition-colors shadow-sm flex items-center justify-center gap-1.5"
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
