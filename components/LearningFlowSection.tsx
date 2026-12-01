import {
  ArrowRight,
  BookOpenCheck,
  CalendarCheck2,
  ChartNoAxesCombined,
  ClipboardCheck,
  GraduationCap,
  MonitorPlay,
  NotebookPen,
  School,
  SearchCheck,
  Target,
  UserRoundCheck,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    title: '무료수업·학교 분석',
    description: '현재 학습 수준과 학교의 시험 흐름을 함께 살펴 첫 계획의 방향을 정합니다.',
    tags: ['학습 진단', '학교 정보'],
    color: 'bg-[#5279A3]',
    diagram: [School, SearchCheck, ClipboardCheck],
  },
  {
    number: '02',
    title: '학생별 학습 계획',
    description: '학년·과목·일정에 맞춰 과외와 온라인 독서실에서 실천할 계획을 세웁니다.',
    tags: ['스쿨핏', '주간 계획'],
    color: 'bg-[#936876]',
    diagram: [Target, CalendarCheck2, NotebookPen],
  },
  {
    number: '03',
    title: '1:1 맞춤 과외',
    description: '선생님과 개념을 이해하고 숙제·오답·다음 수업까지의 목표를 정리합니다.',
    tags: ['맞춤 수업', '오답 점검'],
    color: 'bg-[#344D73]',
    diagram: [UserRoundCheck, BookOpenCheck, GraduationCap],
  },
  {
    number: '04',
    title: '온라인 독서실 실천',
    description: '수업에서 정한 공부를 감독선생님과 함께 실천하고 학습 기록을 남깁니다.',
    tags: ['실천', '학습 기록'],
    color: 'bg-[#347F8B]',
    diagram: [MonitorPlay, NotebookPen, ClipboardCheck],
  },
  {
    number: '05',
    title: '다음 수업에서 확인',
    description: '한 주의 실천 기록을 확인하고 부족한 부분을 다음 계획에 반영합니다.',
    tags: ['피드백', '계획 조정'],
    color: 'bg-[#537A68]',
    diagram: [ClipboardCheck, ChartNoAxesCombined, Target],
  },
];

export default function LearningFlowSection() {
  return (
    <section aria-labelledby="learning-flow-title" className="border-b border-[#E8DDE3] bg-[#FBF8F7] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-extrabold tracking-[0.18em] text-[#765168] sm:text-base">잇다과외 학습 흐름</p>
          <h2 id="learning-flow-title" className="mt-4 text-3xl font-black leading-tight tracking-[-0.04em] text-slate-950 break-keep sm:text-4xl">
            계획부터 실천까지,<br className="sm:hidden" /> 공부는 이어집니다.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600 break-keep sm:text-xl">
            무료수업에서 학교와 학생을 함께 살핀 뒤, 1:1 과외와 온라인 독서실에서의 실천을 연결합니다.
          </p>
        </div>

        <div className="relative mt-16">
          <div aria-hidden="true" className="absolute inset-x-8 top-0 hidden h-px bg-[#BFA8B6] xl:block" />
          <ol className="grid gap-x-4 gap-y-10 md:grid-cols-2 xl:grid-cols-5 xl:gap-3">
            {steps.map(({ number, title, description, tags, color, diagram }) => (
              <li key={number} className={`relative flex min-h-[340px] flex-col rounded-[1.35rem] p-6 text-white shadow-[0_14px_32px_rgba(47,55,72,0.14)] sm:min-h-[370px] ${color}`}>
                <span className="absolute -top-[22px] left-5 z-10 rounded-full border border-[#BFA8B6] bg-white px-4 py-2 text-sm font-extrabold text-slate-900 shadow-sm sm:text-base">
                  STEP {number}
                </span>
                <h3 className="mt-7 text-xl font-extrabold leading-snug break-keep sm:text-[22px]">{title}</h3>
                <p className="mt-5 text-base font-medium leading-[1.7] break-keep sm:text-[17px]">{description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {tags.map((tag) => <span key={tag} className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-slate-800 sm:text-sm">{tag}</span>)}
                </div>
                <div aria-hidden="true" className="mt-auto flex items-center justify-center gap-2 pt-8 text-white/95 xl:gap-1">
                  {diagram.map((Icon, index) => (
                    <div key={index} className="flex items-center gap-2 xl:gap-1">
                      <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/55 bg-white/10 sm:h-14 sm:w-14 xl:h-10 xl:w-10">
                        <Icon className="h-7 w-7 sm:h-8 sm:w-8 xl:h-6 xl:w-6" strokeWidth={1.6} />
                      </div>
                      {index < diagram.length - 1 && <ArrowRight className="h-4 w-4 shrink-0 text-white/75" strokeWidth={2} />}
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 text-center">
          <a href="#lead-form" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#765168] px-7 py-3 text-base font-extrabold text-white shadow-lg shadow-[#765168]/15 transition hover:bg-[#604254] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C5A8BA]">
            무료 시범수업으로 시작하기 <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
