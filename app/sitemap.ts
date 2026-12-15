import { MetadataRoute } from 'next';
import { COURSES } from '@/data/courses';
import { INITIAL_RESOURCES } from '@/data/resources';
import { getAllAuthoritativePaths, getAllAuthoritativeResources } from '@/lib/authoritativeCatalog';
import { Course } from '@/types/course';
import { Resource } from '@/types/resource';
import { CANONICAL_ORIGIN } from '@/lib/canonicalUrl';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = CANONICAL_ORIGIN.replace(/\/+$/, '');

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/learning-paths`,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/library`,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/skills`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/certifications`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/careers`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/labs`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/cheat-sheets`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/glossary`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/courses`,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/discover`,
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/ethics`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/domains`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/support`,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  const pathRoutes: MetadataRoute.Sitemap = getAllAuthoritativePaths().filter((lp) => (lp.steps?.length ?? 0) > 0).map((lp) => ({
    url: `${baseUrl}/learning-paths/${lp.slug}`,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const courseRoutes: MetadataRoute.Sitemap = COURSES.map((course: Course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const resourceRoutes: MetadataRoute.Sitemap = INITIAL_RESOURCES.map((resource: Resource) => ({
    url: `${baseUrl}/resources/${resource.slug}`,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const libraryRoutes: MetadataRoute.Sitemap = getAllAuthoritativeResources().map((resource) => ({
    url: `${baseUrl}/library/${resource.id}`,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...pathRoutes, ...courseRoutes, ...resourceRoutes, ...libraryRoutes];
}
