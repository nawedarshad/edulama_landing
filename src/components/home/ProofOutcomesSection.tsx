'use client';

const PROOF_METRICS = [
  {
    value: '96%',
    description: 'Career & workflow transition rate across assessed EduLama cohorts',
  },
  {
    value: '25 LPA',
    description: 'Overall median CTC post-EduLama, up from ₹9 LPA pre-upskilling',
  },
  {
    value: '150%',
    description: 'Median hike in CTC for learners who completed core AI tracks',
  },
  {
    value: '₹48 LPA',
    description: 'Median CTC for the top 25% of the assessed AI & systems cohort',
  },
];

export default function ProofOutcomesSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Eyebrow + Headline + Subtitle */}
        <div className="max-w-3xl">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#312E81]">
            SHAPING CAREERS IN THE AI ERA
          </div>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#030A21]">
            In the AI era, proof matters, more than empty promises
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Founders, engineers, and researchers share what they are actually building, hiring for,
            and betting on
          </p>
        </div>

        {/* Wide Cohort Group Photo + Overlapping Stat Strip */}
        <div className="mt-8 sm:mt-10">
          <div className="relative aspect-[16/10] sm:aspect-[21/9] max-h-[520px] w-full overflow-hidden rounded-t-2xl sm:rounded-2xl border border-slate-200 bg-[#06123D]">
            <img
              src="/cohort-group.jpg"
              alt="EduLama AI Builders & Alumni Cohort"
              className="h-full w-full object-cover object-[center_45%]"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* 2x2 on Mobile/Tablet, 4-Column on Desktop Proof Card */}
          <div className="relative z-10 mx-0 sm:mx-6 lg:mx-10 sm:-mt-14 lg:-mt-16 overflow-hidden rounded-b-2xl sm:rounded-xl border border-t-0 sm:border-t border-slate-200 bg-slate-200 shadow-lg sm:shadow-xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200">
              {PROOF_METRICS.map((item) => (
                <div key={item.value} className="bg-white p-4 sm:p-6 lg:p-7">
                  <div className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#312E81]">
                    {item.value}
                  </div>
                  <p className="mt-2 text-[11px] sm:text-[13px] leading-snug sm:leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
