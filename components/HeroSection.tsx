import { ArrowRight, BookOpenCheck, MonitorPlay, Sparkles } from 'lucide-react';

const studyDays = ['1', '2', '3', '4', '5', '6', '7'];
const typingIntervalMs = 40;
const badgePrefix = Array.from('최대 주');
const badgeSuffix = Array.from('일 수업 및 관리');
const studyScreens = [
  { position: '10.6% 13%', label: '첫 번째 학생의 학습 화면' },
  { position: '52.9% 13%', label: '두 번째 학생의 학습 화면' },
  { position: '96.8% 13%', label: '세 번째 학생의 학습 화면' },
  { position: '10.6% 57%', label: '네 번째 학생의 학습 화면' },
  { position: '52.9% 57%', label: '다섯 번째 학생의 학습 화면' },
  { position: '96.8% 57%', label: '여섯 번째 학생의 학습 화면' },
];

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F9EEE8]">
      <div aria-hidden="true" className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#E8D7E0]/45 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#F3D8C5]/65 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-14 pt-14 sm:px-8 sm:py-16 lg:min-h-[680px] lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-14 lg:py-20">
        <div className="relative z-10 max-w-xl">
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[#DCCBD5] bg-white/85 px-4 py-2.5 text-[11px] font-extrabold text-[#765168] shadow-sm sm:text-xs">
            <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="sr-only">최대 주 1일부터 7일까지 일 수업 및 관리</span>
            <span aria-hidden="true" className="inline-flex whitespace-nowrap">
              {badgePrefix.map((character, index) => (
                <span key={index} className="study-badge-char relative whitespace-pre" style={{ animationDelay: `${index * typingIntervalMs}ms` }}>{character}</span>
              ))}
            </span>
            <span aria-hidden="true" className="inline-flex items-center gap-0.5">
              {studyDays.map((day, index) => (
                <span key={day} className="study-badge-char relative flex h-4 w-4 items-center justify-center rounded-full bg-[#765168] text-[9px] leading-none text-white sm:h-[18px] sm:w-[18px] sm:text-[10px]" style={{ animationDelay: `${(badgePrefix.length + index) * typingIntervalMs}ms` }}>
                  {day}
                </span>
              ))}
            </span>
            <span aria-hidden="true" className="inline-flex whitespace-nowrap">
              {badgeSuffix.map((character, index) => (
                <span key={index} className="study-badge-char relative whitespace-pre" style={{ animationDelay: `${(badgePrefix.length + studyDays.length + index) * typingIntervalMs}ms` }}>{character}</span>
              ))}
            </span>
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

        <div className="relative mx-auto w-full max-w-[680px] pt-8 lg:mx-0">
          <div aria-hidden="true" className="absolute -inset-x-3 bottom-0 top-8 rounded-[2rem] bg-gradient-to-br from-[#E2CBD8] via-[#F7E9DE] to-[#D6B6C9] opacity-70 blur-lg" />
          <div className="study-room-bubble absolute right-2 top-0 z-20 rounded-2xl border border-[#E1CBD6] bg-white px-4 py-2.5 text-xs font-black text-[#765168] shadow-lg shadow-[#765168]/15 sm:right-5 sm:px-5 sm:py-3 sm:text-sm">
            1:1 과외비 하나에 모두 포함!
            <span aria-hidden="true" className="absolute -bottom-1.5 right-7 h-3 w-3 rotate-45 border-b border-r border-[#E1CBD6] bg-white" />
          </div>
          <div className="study-room-board relative overflow-hidden rounded-[1.5rem] border-[6px] border-white bg-[#292233] shadow-[0_24px_65px_rgba(77,49,65,0.18)] sm:rounded-[2rem] sm:border-[9px]">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#352B3D] px-4 py-3 text-white sm:px-5 sm:py-4">
              <span className="text-xs font-extrabold tracking-tight sm:text-sm">잇다과외 <span className="font-semibold text-white/70">온라인 독서실</span></span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white/90 sm:text-xs">
                <span aria-hidden="true" className="study-room-live-dot h-1.5 w-1.5 rounded-full bg-[#83D7AB]" />
                집중 학습 중
              </span>
            </div>
            <div role="img" aria-label="온라인 독서실에서 여섯 학생이 각자의 책상에서 공부하는 화면 예시" className="grid grid-cols-2 gap-1.5 p-2 sm:gap-2.5 sm:p-3 lg:grid-cols-3">
              {studyScreens.map((screen, index) => (
                <div
                  key={screen.label}
                  aria-hidden="true"
                  className="study-room-screen aspect-[2.05] rounded-md bg-[#D8C9BF] bg-[url('/images/02_screen.webp')] bg-[length:339.6%_auto] bg-no-repeat saturate-[0.7] contrast-[0.96] sm:rounded-lg"
                  style={{ backgroundPosition: screen.position, animationDelay: `${index * 110}ms` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-white/10 bg-[#352B3D] px-4 py-2.5 text-[10px] font-semibold text-white/75 sm:px-5 sm:text-xs">
              <span>수업 없는 날에도 이어지는 공부</span>
              <span>감독선생님 실시간 관리</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
