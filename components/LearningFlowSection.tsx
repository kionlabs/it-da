import { ArrowRight, BookOpenCheck, ClipboardCheck, MonitorPlay, RotateCcw, Target } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: '무료수업·학교 분석',
    description: '현재 학습 수준과 학교의 시험 흐름을 함께 살펴 첫 계획의 방향을 정합니다.',
    tags: ['학습 진단', '학교 정보'],
    Icon: ClipboardCheck,
  },
  {
    number: '02',
    title: '학생별 학습 계획',
    description: '학년·과목·일정에 맞춰 과외와 온라인 독서실에서 실천할 계획을 세웁니다.',
    tags: ['스쿨핏', '주간 계획'],
    Icon: Target,
  },
  {
    number: '03',
    title: '1:1 맞춤 과외',
    description: '선생님과 개념을 이해하고 숙제·오답·다음 수업까지의 목표를 정리합니다.',
    tags: ['맞춤 수업', '오답 점검'],
    Icon: BookOpenCheck,
  },
  {
    number: '04',
    title: '온라인 독서실 실천',
    description: '수업에서 정한 공부를 감독선생님과 함께 실천하고 학습 기록을 남깁니다.',
    tags: ['실천', '학습 기록'],
    Icon: MonitorPlay,
  },
  {
    number: '05',
    title: '다음 수업에서 확인',
    description: '한 주의 실천 기록을 확인하고 부족한 부분을 다음 계획에 반영합니다.',
    tags: ['피드백', '계획 조정'],
    Icon: RotateCcw,
  },
];

export default function LearningFlowSection() {
  return (
    <section aria-labelledby="learning-flow-title" className="border-b border-[#E8DDE3] bg-[#FBF8F7] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold tracking-[0.18em] text-[#765168] sm:text-sm">잇다과외 학습 흐름</p>
          <h2 id="learning-flow-title" className="mt-4 text-3xl font-black leading-tight tracking-[-0.04em] text-slate-950 break-keep sm:text-4xl">
            계획부터 실천까지,<br className="sm:hidden" /> 공부는 이어집니다.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 break-keep sm:text-lg">
            무료수업에서 학교와 학생을 함께 살핀 뒤, 1:1 과외와 온라인 독서실에서의 실천을 연결합니다.
          </p>
        </div>

        <ol className="relative mt-12 grid gap-4 md:grid-cols-3 xl:grid-cols-5 xl:gap-3">
          <div aria-hidden="true" className="absolute left-10 right-10 top-6 hidden h-px bg-[#D8C5CF] xl:block" />
          {steps.map(({ number, title, description, tags, Icon }, index) => (
            <li key={number} className="relative flex h-full flex-col rounded-3xl border border-[#E7D9DF] bg-white p-6 shadow-[0_12px_30px_rgba(87,60,78,0.06)] xl:pt-8">
              <div className="flex items-center justify-between gap-3">
                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border-4 border-[#FBF8F7] bg-[#765168] text-sm font-extrabold text-white shadow-sm">{number}</span>
                <Icon aria-hidden="true" className="h-6 w-6 text-[#9A7088]" strokeWidth={1.8} />
              </div>
              <h3 className="mt-6 text-lg font-extrabold leading-snug text-slate-950 break-keep">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 break-keep">{description}</p>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {tags.map((tag) => <span key={tag} className="rounded-full bg-[#F3EAF0] px-2.5 py-1 text-[11px] font-bold text-[#765168]">{tag}</span>)}
              </div>
              {index < steps.length - 1 && <ArrowRight aria-hidden="true" className="absolute -right-4 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-[#FBF8F7] text-[#9A7088] xl:block" />}
            </li>
          ))}
        </ol>

        <div className="mt-10 text-center">
          <a href="#lead-form" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#765168] px-7 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#765168]/15 transition hover:bg-[#604254] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C5A8BA]">
            무료 시범수업으로 시작하기 <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
