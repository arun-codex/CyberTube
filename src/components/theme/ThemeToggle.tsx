'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={`w-11 h-11 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] ${className}`}
        aria-hidden="true"
      />
    );
  }

  const cycleTheme = () => {
    // If currently dark or resolved as dark, switch to light
    // If currently light or resolved as light, switch to dark
    if (theme === 'dark' || (theme === 'system' && resolvedTheme === 'dark')) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  };

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={cycleTheme}
      aria-label={`Toggle theme. Currently ${isDark ? 'dark' : 'light'} theme`}
      title={`Toggle theme (current: ${theme || 'system'})`}
      className={`min-w-11 min-h-11 p-2 flex items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] hover:border-[var(--accent-cyan)] text-[var(--text-primary)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)] ${className}`}
    >
      {isDark ? (
        <Moon className="w-4 h-4 text-[var(--text-secondary)]" />
      ) : (
        <Sun className="w-4 h-4 text-[var(--text-primary)]" />
      )}
    </button>
  );
}
