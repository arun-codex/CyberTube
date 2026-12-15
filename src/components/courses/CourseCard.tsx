'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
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
    <article
      data-testid={`course-card-${course.slug}`}
      className="py-5 sm:py-6 grid gap-4 sm:grid-cols-[minmax(0,1fr)_176px] items-start"
    >
      <div className="min-w-0 space-y-2">
        <h3 className="text-lg leading-snug font-semibold">
          <Link href={`/courses/${course.slug}`} className="text-[var(--accent-cyan)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-current">
            {course.title}
          </Link>
        </h3>
        <p className="text-sm leading-6 text-[var(--text-secondary)]">{course.shortDescription}</p>
        <p className="flex flex-wrap gap-x-2 gap-y-1 text-xs leading-5 text-[var(--text-muted)]">
          <span>{course.instructor.name}</span>
          <span aria-hidden="true">·</span><span className="capitalize">{course.difficulty}</span>
          <span aria-hidden="true">·</span><span>{course.estimatedDuration}</span>
          <span aria-hidden="true">·</span><span>{lessons.length} {lessons.length === 1 ? 'lesson' : 'lessons'}</span>
          {course.isComingSoon && <span className="font-medium text-[var(--accent-amber)]">Coming Soon</span>}
        </p>
        {course.domains && course.domains.length > 0 && (
          <p className="text-xs text-[var(--text-muted)]">{course.domains.slice(0, 2).join(' · ')}</p>
        )}
      </div>
      <div className="space-y-2">
        {isLoading ? (
          <div className="space-y-2 animate-pulse" data-testid="course-progress-skeleton" aria-label="Loading course progress">
            <div className="h-3 w-24 rounded bg-[var(--surface-subtle)]" />
            <div className="h-1.5 rounded bg-[var(--surface-subtle)]" />
          </div>
        ) : (
          <div className="space-y-1" data-testid={`course-progress-area-${course.slug}`}>
            <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
              <span className="flex items-center gap-1">{status === 'completed' && <CheckCircle2 size={14} className="text-[var(--accent-emerald)]" />}Progress</span>
              <span className="font-medium text-[var(--text-primary)]">{percentage}%</span>
            </div>
            <div role="progressbar" aria-label={`${course.title} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage} className="h-1.5 rounded-full bg-[var(--surface-subtle)] overflow-hidden">
              <div className={`h-full rounded-full ${status === 'completed' ? 'bg-[var(--accent-emerald)]' : 'bg-[var(--accent-cyan)]'}`} style={{ width: `${percentage}%` }} />
            </div>
            <p className="text-xs text-[var(--text-muted)]">{completedLessons} / {totalLessons} {totalLessons === 1 ? 'lesson' : 'lessons'} completed{isGuestLocal ? ' · Local' : ''}</p>
          </div>
        )}
        <Link href={actionHref} data-testid={`course-action-btn-${course.slug}`}
          className="inline-flex items-center gap-1 min-h-11 text-sm font-medium text-[var(--accent-cyan)] underline underline-offset-4 hover:text-[var(--accent-cyan-hover)]">
          {buttonLabel}
        </Link>
      </div>
    </article>
  );
};
