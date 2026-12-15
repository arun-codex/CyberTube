import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { getAllAuthoritativePaths, getAuthoritativeResourceById } from '@/lib/authoritativeCatalog';
import { SupportCyberTubeButton } from '@/components/support/SupportCyberTubeButton';

const topics = [
  {
    title: 'Networking Fundamentals & CCNA',
    href: '/library/net-01',
    description: 'Understand TCP/IP, subnetting and switching with Jeremy’s IT Lab, Packet Tracer exercises and flashcards.',
    meta: 'Beginner · Complete track',
  },
  {
    title: 'Linux Systems Administration & Security',
    href: '/courses/linux-zero-to-advanced?lesson=m01-l1-what-is-a-linux-distribution',
    description: 'Learn the shell, permissions, system services and server hardening through structured lessons and practical work.',
    meta: 'Beginner to intermediate · 24 weeks',
  },
  {
    title: 'Packet Analysis with Wireshark',
    href: '/courses/network-packet-analysis-masterclass',
    description: 'Investigate real PCAP captures, protocol negotiations and forensic anomalies.',
    meta: 'Intermediate to advanced · Masterclass',
  },
];

const references = [
  { title: 'TryHackMe Free Rooms', href: '/labs', description: 'Find authorized practical rooms and challenges.' },
  { title: 'Bug Bounty Study Library', href: '/library', description: 'Read technical guides and vulnerability writeups.' },
  { title: 'Security Cheat Sheets', href: '/cheat-sheets', description: 'Look up Linux commands, ports and protocols.' },
  { title: 'Cybersecurity Glossary', href: '/glossary', description: 'Find clear definitions of security terminology.' },
];

export default function HomePage() {
  const ccna = getAuthoritativeResourceById('net-01');
  const paths = getAllAuthoritativePaths().filter((p) => p.steps && p.steps.length > 0);
  const linkStyle = 'font-medium text-[var(--accent-cyan)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-current';

  return (
    <div className="mx-auto w-full max-w-[960px] px-5 sm:px-9 py-8 sm:py-14 space-y-10" data-testid="learning-index">
      <section aria-labelledby="home-title" className="space-y-5">
        <h1 id="home-title" className="text-3xl sm:text-[42px] leading-[1.15] tracking-tight font-semibold text-[var(--text-primary)]">
          Learn cybersecurity, one skill at a time.
        </h1>
        <p className="max-w-2xl text-base leading-7 text-[var(--text-secondary)]">
          Follow structured courses, build practical skills, and work toward a career in security. Start with networking and Linux, then explore the disciplines that interest you.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <Link href="/library/net-01" className="inline-flex min-h-11 items-center gap-2 px-4 rounded-md bg-[var(--accent-cyan)] text-[var(--on-accent)] font-medium text-sm hover:bg-[var(--accent-cyan-hover)]">
            Start with Networking <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/courses/linux-zero-to-advanced?lesson=m01-l1-what-is-a-linux-distribution" className={linkStyle + ' inline-flex min-h-11 items-center text-sm'}>Or Start with Linux</Link>
          <Link href="/courses" className={linkStyle + ' inline-flex min-h-11 items-center text-sm'}>Browse all courses</Link>
        </div>
        <div className="border-l-2 border-[var(--accent-cyan)] pl-4 py-1 space-y-1">
          <h2 className="text-base font-semibold">New to cybersecurity? Start here.</h2>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            <Link href="/library/net-01" className={linkStyle}>{ccna?.title || 'Complete CCNA 200-301 Course'}</Link> — {ccna?.creator || 'Jeremy’s IT Lab'}. Learn how data moves across networks before moving into security.
          </p>
        </div>
      </section>

      <section aria-labelledby="topics-title" className="border-t border-[var(--border)] pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="topics-title" className="text-xl font-semibold">Courses by topic</h2>
          <Link href="/courses" className={linkStyle + ' text-sm'}>View course catalog <ArrowUpRight size={14} className="inline" aria-hidden="true" /></Link>
        </div>
        <ul className="mt-3 divide-y divide-[var(--border)]">
          {topics.map((topic) => (
            <li key={topic.href} className="py-4">
              <h3 className="text-base"><Link className={linkStyle} href={topic.href}>{topic.title}</Link></h3>
              <p className="mt-1 text-sm leading-6">{topic.description}</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{topic.meta}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="paths-title" className="border-t border-[var(--border)] pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="paths-title" className="text-xl font-semibold">Learning paths</h2>
          <Link href="/learning-paths" className={linkStyle + ' text-sm'}>See all paths</Link>
        </div>
        <p className="mt-2 text-sm leading-6">Follow a study sequence from fundamentals to a specialization.</p>
        <ul className="mt-3 divide-y divide-[var(--border)]">
          {paths.map((path) => (
            <li key={path.id} className="py-4">
              <h3 className="text-base"><Link href={`/learning-paths/${path.slug}`} aria-label={`Preview syllabus for ${path.title}`} className={linkStyle}>{path.title}</Link></h3>
              <p className="mt-1 text-sm leading-6">{path.description}</p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{path.level} · {path.duration} · {path.steps?.length || 0} milestones</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="practice-title" className="border-t border-[var(--border)] pt-6">
        <h2 id="practice-title" className="text-xl font-semibold">Hands-on practice &amp; study references</h2>
        <ul className="mt-3 space-y-3">
          {references.map((item) => (
            <li key={item.href} className="text-sm leading-6">
              <Link href={item.href} className={linkStyle}>{item.title}</Link><span> — {item.description}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-[var(--border)] pt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm leading-6 max-w-xl">CyberTube is maintained as an open educational resource.</p>
        <SupportCyberTubeButton variant="secondary" />
      </section>
    </div>
  );
}
