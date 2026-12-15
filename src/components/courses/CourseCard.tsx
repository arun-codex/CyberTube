'use client';

import React from 'react';
import Link from 'next/link';
import { Clock, BookOpen, User, CheckCircle2, Play, ArrowRight } from 'lucide-react';
import { Course } from '../../types/course';
import { getCourseLessons } from '../../lib/courses';
import { useCourseProgress, useAuthProgress } from '../../lib/progress';
import { calculateCourseCardProgress } from '../../lib/progress/course-progress';

interface CourseCardProps {
  course: Course;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const { progress, isLoading: isCourseProgressLoading } = useCourseProgress(course.id);
  const { isAuthenticated, isLoading: isAuthLoading } = useAuthProgress();

  const lessons = getCourseLessons(course);
  const firstLesson = lessons[0];

  const cardProgress = calculateCourseCardProgress(course, progress, !isAuthenticated);
  const { percentage, completedLessons, totalLessons, status, lastActiveLessonSlug, isGuestLocal } = cardProgress;

  const isLoading = isAuthLoading && isCourseProgressLoading;

  const trackBadgeLabel =
    course.track === 'web-development'
      ? 'WEB DEV'
      : course.track === 'general-technology'
      ? 'TECH'
      : 'SECURITY';

  // Action button destination
  let actionHref = `/courses/${course.slug}`;
  if (course.isComingSoon && percentage === 0) {
    actionHref = `/courses/${course.slug}`;
  } else if (status === 'in_progress' && lastActiveLessonSlug) {
    actionHref = `/courses/${course.slug}?lesson=${lastActiveLessonSlug}`;
  } else if (firstLesson && !course.isComingSoon) {
    actionHref = `/courses/${course.slug}?lesson=${firstLesson.slug}`;
  }

  // Button label
  let buttonLabel = 'Start →';
  if (course.isComingSoon) {
    if (status === 'completed') {
      buttonLabel = 'Review Course →';
    } else if (status === 'in_progress' || percentage > 0) {
      buttonLabel = 'Resume →';
    } else {
      buttonLabel = 'Coming Soon';
    }
  } else if (status === 'completed') {
    buttonLabel = 'Review Course →';
  } else if (status === 'in_progress' || percentage > 0) {
    buttonLabel = 'Resume →';
  }

  return (
    <div
      data-testid={`course-card-${course.slug}`}
      className="group rounded-xl border border-[var(--border)] bg-[var(--card-bg)] hover:border-[var(--accent-cyan)] transition-colors duration-150 flex flex-col overflow-hidden"
    >
      {/* Thumbnail Area */}
      <Link
        href={`/courses/${course.slug}`}
        className="block relative aspect-video w-full overflow-hidden bg-[var(--surface-subtle)] border-b border-[var(--border)]"
      >
        <img
          src={course.thumbnailUrl}
          alt={course.title}
          width={640}
          height={360}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] bg-[var(--card-bg)] border border-[var(--border)] text-[11px] font-mono text-[var(--text-primary)] font-medium backdrop-blur-xs">
              <BookOpen className="w-3 h-3 text-[var(--accent-cyan)]" />
              {trackBadgeLabel}
            </span>
            {course.isComingSoon && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-[4px] bg-amber-500/90 text-[#0B1018] font-bold text-[10px] font-mono uppercase tracking-wider backdrop-blur-xs shadow-xs">
                Coming Soon
              </span>
            )}
          </div>
          <span className="px-1.5 py-0.5 rounded-[4px] bg-[var(--card-bg)] border border-[var(--border)] text-[11px] font-mono text-[var(--text-secondary)] capitalize backdrop-blur-xs">
            {course.difficulty}
          </span>
        </div>

        {/* Footer in Thumbnail */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[11px] font-mono pointer-events-none">
          <span className="flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] bg-[var(--card-bg)] border border-[var(--border)] text-[var(--text-secondary)] backdrop-blur-xs">
            <Clock className="w-3 h-3 text-[var(--text-muted)]" />
            {course.estimatedDuration}
          </span>
          <span className="px-1.5 py-0.5 rounded-[4px] bg-[var(--card-bg)] border border-[var(--border)] text-[var(--text-secondary)] backdrop-blur-xs">
            {lessons.length} {lessons.length === 1 ? 'lesson' : 'lessons'}
          </span>
        </div>
      </Link>

      {/* Course Info */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div className="space-y-1.5">
          {/* Instructor */}
          <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
            <User className="w-3 h-3 text-[var(--accent-cyan)]" />
            <span className="text-[var(--text-secondary)] truncate">{course.instructor.name}</span>
            {course.instructor.organization && course.instructor.organization.trim().toLowerCase() !== course.instructor.name.trim().toLowerCase() && (
              <span className="text-[var(--text-muted)] truncate">• {course.instructor.organization}</span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-rajdhani font-bold text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors line-clamp-2 leading-snug">
            <Link href={`/courses/${course.slug}`}>{course.title}</Link>
          </h3>

          {/* Description */}
          <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
            {course.shortDescription}
          </p>
        </div>

        {/* Progress Section */}
        <div className="space-y-3 pt-3 border-t border-[var(--border)]">
          {isLoading ? (
            <div className="space-y-1.5 animate-pulse" data-testid="course-progress-skeleton">
              <div className="flex justify-between items-center text-[11px] font-mono text-[var(--text-muted)]">
                <span className="h-3 w-16 bg-[#e4e4ed] dark:bg-[#1E293B] rounded" />
                <span className="h-3 w-8 bg-[#e4e4ed] dark:bg-[#1E293B] rounded" />
              </div>
              <div className="w-full h-1.5 bg-[var(--surface-subtle)] rounded-full overflow-hidden">
                <div className="h-full bg-[#cbd5e1] dark:bg-[#334155] w-1/3" />
              </div>
              <div className="h-2.5 w-24 bg-[#e4e4ed] dark:bg-[#1E293B] rounded" />
            </div>
          ) : (
            <div className="space-y-1.5" data-testid={`course-progress-area-${course.slug}`}>
              <div className="flex justify-between items-center text-[11px] font-mono">
                <span className="text-[var(--text-muted)] flex items-center gap-1.5">
                  {status === 'completed' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
                  ) : percentage > 0 ? (
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-cyan)]" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-[#94a3b8] dark:bg-[#475569]" />
                  )}
                  <span>Progress</span>
                </span>
                <span className="text-[var(--text-primary)] font-bold font-mono">
                  {percentage}%
                </span>
              </div>

              {/* Progress bar line */}
              <div className="w-full h-1.5 bg-[var(--surface-subtle)] rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    status === 'completed'
                      ? 'bg-[var(--accent-emerald)]'
                      : 'bg-[var(--accent-cyan)]'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-[var(--text-muted)]">
                <span>
                  {completedLessons} / {totalLessons} {totalLessons === 1 ? 'lesson' : 'lessons'} completed
                </span>
                {isGuestLocal && (
                  <span className="text-[9px] uppercase px-1 py-0.2 rounded bg-[#f1f5f9] dark:bg-[#1e293b] text-[#64748b] dark:text-[#94a3b8]">
                    Local
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Footer Action & Track Badges */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex flex-wrap gap-1">
              {course.track === 'web-development' ? (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-[4px] bg-[var(--surface-subtle)] text-[var(--accent-cyan)] border border-[var(--border)] font-medium">
                  Web Development
                </span>
              ) : null}
              {course.domains &&
                course.domains.slice(0, 2).map((dom) => (
                  <span
                    key={dom}
                    className="text-[10px] font-mono px-1.5 py-0.5 rounded-[4px] bg-[var(--surface-subtle)] text-[var(--text-muted)] border border-[var(--border)]"
                  >
                    {dom}
                  </span>
                ))}
            </div>

            <Link
              href={actionHref}
              data-testid={`course-action-btn-${course.slug}`}
              className={`inline-flex items-center gap-1 min-h-11 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                status === 'completed'
                  ? 'bg-[var(--accent-cyan)] text-[var(--on-accent)] hover:bg-[var(--accent-cyan-hover)]'
                  : percentage > 0
                  ? 'bg-[var(--accent-cyan)] text-[var(--on-accent)] hover:bg-[var(--accent-cyan-hover)]'
                  : course.isComingSoon
                  ? 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/20'
                  : 'bg-[var(--accent-cyan)] text-[var(--on-accent)] hover:bg-[var(--accent-cyan-hover)]'
              }`}
            >
              {buttonLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
