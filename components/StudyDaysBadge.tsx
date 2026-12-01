'use client';

import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const prefix = Array.from('최대 주');
const days = ['1', '2', '3', '4', '5', '6', '7'];
const suffix = Array.from('일 수업 및 관리');
const totalCharacters = prefix.length + days.length + suffix.length;

export default function StudyDaysBadge() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      setReduceMotion(preference.matches);
      setVisibleCount(preference.matches ? totalCharacters : 0);
    };

    syncPreference();
    preference.addEventListener('change', syncPreference);
    return () => preference.removeEventListener('change', syncPreference);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setTimeout(() => {
      setVisibleCount((count) => count === totalCharacters ? 0 : count + 1);
    }, visibleCount === totalCharacters ? 2400 : 65);

    return () => window.clearTimeout(timer);
  }, [visibleCount, reduceMotion]);

  const characterClass = (index: number) =>
    `relative whitespace-pre ${index < visibleCount ? 'opacity-100' : 'opacity-0'} ${index + 1 === visibleCount && visibleCount < totalCharacters ? 'study-badge-current' : ''}`;

  return (
    <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[#DCCBD5] bg-white/85 px-4 py-2.5 text-[11px] font-extrabold text-[#765168] shadow-sm sm:text-xs">
      <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0" />
      <span className="sr-only">최대 주 1일부터 7일까지 일 수업 및 관리</span>
      <span aria-hidden="true" className="inline-flex whitespace-nowrap">
        {prefix.map((character, index) => (
          <span key={index} className={characterClass(index)}>{character}</span>
        ))}
      </span>
      <span aria-hidden="true" className="inline-flex items-center gap-0.5">
        {days.map((day, index) => (
          <span key={day} className={`${characterClass(prefix.length + index)} flex h-4 w-4 items-center justify-center rounded-full bg-[#765168] text-[9px] leading-none text-white sm:h-[18px] sm:w-[18px] sm:text-[10px]`}>
            {day}
          </span>
        ))}
      </span>
      <span aria-hidden="true" className="inline-flex whitespace-nowrap">
        {suffix.map((character, index) => (
          <span key={index} className={characterClass(prefix.length + days.length + index)}>{character}</span>
        ))}
      </span>
    </div>
  );
}
