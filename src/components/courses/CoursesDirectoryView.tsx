'use client';

import React, { useState } from 'react';
import { Course, CourseTrack } from '../../types/course';
import { CourseCard } from './CourseCard';
import { Shield, Code, Cpu, Filter } from 'lucide-react';

interface CoursesDirectoryViewProps {
  courses: Course[];
}

type TrackFilter = 'all' | CourseTrack;

export const CoursesDirectoryView: React.FC<CoursesDirectoryViewProps> = ({ courses }) => {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilter>('all');
  const [query, setQuery] = useState('');

  const cybersecurityCourses = courses.filter(
    (c) => !c.track || c.track === 'cybersecurity'
  );
  const webDevCourses = courses.filter((c) => c.track === 'web-development');
  const generalTechCourses = courses.filter((c) => c.track === 'general-technology');

  const filteredCourses = courses.filter((c) => {
    const term = query.trim().toLowerCase();
    if (term && ![c.title, c.shortDescription, c.instructor.name].some(value => value.toLowerCase().includes(term))) return false;
    if (selectedTrack === 'all') return true;
    if (selectedTrack === 'cybersecurity') return !c.track || c.track === 'cybersecurity';
    return c.track === selectedTrack;
  });

  const tracks: { id: TrackFilter; label: string; count: number; icon: React.ReactNode }[] = [
    {
      id: 'all',
      label: 'All Tracks',
      count: courses.length,
      icon: <Filter className="w-3.5 h-3.5" />,
    },
    {
      id: 'cybersecurity',
      label: 'Cybersecurity',
      count: cybersecurityCourses.length,
      icon: <Shield className="w-3.5 h-3.5" />,
    },
    {
      id: 'web-development',
      label: 'Web Development',
      count: webDevCourses.length,
      icon: <Code className="w-3.5 h-3.5" />,
    },
    {
      id: 'general-technology',
      label: 'General Technology',
      count: generalTechCourses.length,
      icon: <Cpu className="w-3.5 h-3.5" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-6 sm:p-8 space-y-4">
        <h1 className="font-rajdhani text-3xl sm:text-4xl font-bold text-[var(--text-primary)] tracking-tight">
          Courses
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
          Choose a track to find courses in cybersecurity, web development and computing.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono text-[var(--text-muted)]">
          <span>{courses.length} courses</span>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="course-search" className="block text-sm font-medium text-[var(--text-primary)]">Search courses</label>
        <input id="course-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)}
          placeholder="Title, topic or instructor" className="w-full min-h-11 rounded-lg border border-[var(--border-strong)] bg-[var(--card-bg)] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]" />
      </div>

      {/* Track Selection Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] pb-4">
        {tracks.map((track) => {
          const isActive = selectedTrack === track.id;
          return (
            <button
              key={track.id}
              onClick={() => setSelectedTrack(track.id)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 min-h-11 px-3 py-2 rounded-lg text-xs font-mono font-medium transition-colors ${
                isActive
                  ? 'bg-[var(--accent-cyan)] text-[var(--on-accent)] border border-[var(--accent-cyan)]'
                  : 'bg-[var(--card-bg)] text-[var(--text-secondary)] border border-[var(--border)] hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]'
              }`}
            >
              {track.icon}
              <span>{track.label}</span>
              <span
                className={`ml-1 px-1.5 py-0.2 rounded-[4px] text-[10px] ${
                  isActive
                    ? 'text-[var(--on-accent)]'
                    : 'bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                }`}
              >
                {track.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Courses Catalog Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
          <h2 className="font-rajdhani text-xl sm:text-2xl font-bold text-[var(--text-primary)] flex items-center gap-2">
            Available Curricula
          </h2>
          <span className="text-xs font-mono text-[var(--text-muted)]">
            Showing {filteredCourses.length} of {courses.length} courses
          </span>
        </div>

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 rounded-xl border border-dashed border-[var(--border)] bg-[var(--card-bg)] text-xs font-mono text-[var(--text-muted)]">
            No courses match your search and track.
            <button type="button" className="block mx-auto mt-3 min-h-11 px-4 rounded-lg border border-[var(--border)] text-[var(--accent-cyan)]" onClick={() => { setQuery(''); setSelectedTrack('all'); }}>Clear filters</button>
          </div>
        )}
      </div>
    </div>
  );
};
