import React from 'react';
import { getAllCoursesWithDb } from '../../src/lib/courses';
import { CoursesDirectoryView } from '../../src/components/courses/CoursesDirectoryView';

export const metadata = {
  title: 'Video Courses & Learning Tracks | CyberTube',
  description: 'Structured video-based modular curricula across cybersecurity and modern software engineering tracks with progress tracking.',
};

export default async function CoursesPage() {
  const courses = await getAllCoursesWithDb();

  return (
    <div className="mx-auto w-full max-w-[960px] px-5 sm:px-9 py-8 sm:py-14">
      <CoursesDirectoryView courses={courses} />
    </div>
  );
}
