import Image from 'next/image';
import { ArrowRight, BookOpenCheck, MonitorPlay, Sparkles } from 'lucide-react';

const studyDays = ['1', '2', '3', '4', '5', '6', '7'];

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F9EEE8]">
      <div aria-hidden="true" className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#E8D7E0]/45 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#F3D8C5]/65 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-14 pt-14 sm:px-8 sm:py-16 lg:min-h-[680px] lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-14 lg:py-20">
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[#DCCBD5] bg-white/85 px-4 py-2.5 text-[11px] font-extrabold text-[#765168] shadow-sm sm:text-xs">
            <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>최대 주</span>
            <span className="inline-flex items-center gap-0.5" aria-label="1일부터 7일까지">
              {studyDays.map((day) => (
                <span key={day} className="flex h-4 w-4 items-center justify-center rounded-full bg-[#765168] text-[9px] leading-none text-white sm:h-[18px] sm:w-[18px] sm:text-[10px]">
                  {day}
                </span>
              ))}
            </span>
            <span>일 수업 및 관리</span>
          </div>

          <h1 className="mt-7 text-[clamp(2.25rem,6.5vw,3.5rem)] font-black leading-[1.13] tracking-[-0.055em] text-slate-950 break-keep lg:text-[clamp(2.7rem,3.6vw,3.8rem)]">
            과외가 끝나도,<br />
            <span className="text-[#765168]">공부는 계속됩니다.</span>
          </h1>

          <p className="mt-6 max-w-[33rem] text-base font-medium leading-[1.8] text-slate-700 break-keep sm:text-lg">
            우리 학교에 맞춘 <strong className="font-extrabold text-[#765168]">스쿨핏</strong> 학습 설계부터<br className="hidden sm:block" />
            <strong className="font-extrabold text-slate-900">수업하는 날도, 수업 없는 날도 빈틈없이</strong> 관리합니다.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#lead-form"
              className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#765168] px-7 py-4 text-sm font-extrabold text-white shadow-lg shadow-[#765168]/20 transition hover:-translate-y-0.5 hover:bg-[#604254] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C5A8BA]"
            >
              무료 시범수업 신청
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/online-study-room"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#D8C9D0] bg-white/85 px-7 py-4 text-sm font-extrabold text-slate-800 shadow-sm transition hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E5D3DE]"
            >
              온라인 독서실 알아보기
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold text-slate-600 sm:text-sm">
            <span className="inline-flex items-center gap-1.5"><BookOpenCheck aria-hidden="true" className="h-4 w-4 text-[#765168]" />학교 맞춤 설계</span>
            <span className="inline-flex items-center gap-1.5"><MonitorPlay aria-hidden="true" className="h-4 w-4 text-[#765168]" />온라인 독서실 연계</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[680px] lg:mx-0">
          <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#E2CBD8] via-[#F7E9DE] to-[#D6B6C9] opacity-70 blur-lg" />
          <div className="relative overflow-hidden rounded-[1.5rem] border-[6px] border-white bg-[#221B2D] shadow-[0_24px_65px_rgba(77,49,65,0.18)] sm:border-[9px] sm:rounded-[2rem]">
            <Image
              src="/images/02_screen.webp"
              alt="온라인 독서실에서 여러 학생의 학습을 관리하는 화면 예시"
              width={1399}
              height={725}
              priority
              sizes="(min-width: 1280px) 620px, (min-width: 1024px) 52vw, 100vw"
              className="h-auto w-full saturate-[0.65] contrast-[0.94] sepia-[0.08]"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#B18A9F]/10 mix-blend-screen" />
          </div>
          <div className="relative mx-auto -mt-5 flex w-[90%] items-center justify-between gap-3 rounded-2xl border border-[#E3D5DB] bg-white/95 px-4 py-3 shadow-lg shadow-[#765168]/10 sm:-mt-7 sm:px-6 sm:py-4">
            <div className="min-w-0">
              <p className="text-[10px] font-black tracking-[0.14em] text-[#765168] sm:text-xs">1:1 과외 × 온라인 독서실</p>
              <p className="mt-1 text-xs font-extrabold text-slate-900 break-keep sm:text-base">수업의 계획을, 수업 없는 날의 실천으로</p>
            </div>
            <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#F2E5EC] text-[#765168] sm:h-11 sm:w-11">
              <BookOpenCheck className="h-5 w-5" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
