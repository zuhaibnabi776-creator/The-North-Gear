import { useEffect, useState } from 'react';

interface ReadingProgressBarProps {
  targetId?: string;
}

export default function ReadingProgressBar({ targetId = 'destinations' }: ReadingProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const target = document.getElementById(targetId);
      if (!target) {
        // Fallback to whole window scroll
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
          setProgress(Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100)));
        }
        return;
      }

      const rect = target.getBoundingClientRect();
      const targetTop = rect.top + window.scrollY;
      const targetHeight = rect.height;
      const windowHeight = window.innerHeight;

      // Track progress when user scrolls into the section until passing it
      const start = targetTop - windowHeight / 2;
      const end = targetTop + targetHeight - windowHeight / 2;
      const current = window.scrollY;

      if (current < start) {
        setProgress(0);
      } else if (current > end) {
        setProgress(100);
      } else {
        const ratio = (current - start) / (end - start);
        setProgress(Math.min(100, Math.max(0, ratio * 100)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [targetId]);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-black/5 pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-[#A85D32] via-[#C8A96B] to-[#173D35] transition-all duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
