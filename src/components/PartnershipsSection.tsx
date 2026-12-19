import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './Reveal';

type AudienceTab = 'colleges' | 'companies';

const COLLEGE_OFFERINGS = [
  { index: '01', title: 'Campus Chapters', desc: 'Establish active student-led hubs connecting into InteractUp’s national peer community.' },
  { index: '02', title: 'Student Competitions', desc: 'Co-host national debates, innovation challenges, and design hackathons.' },
  { index: '03', title: 'Research & Development', desc: 'Collaborate on interdisciplinary youth research, surveys, and thematic studies.' },
  { index: '04', title: 'Campus Projects', desc: 'Run applied experiential briefs including New Delhi university immersion bootcamps.' },
  { index: '05', title: 'Internship Pathways', desc: 'Expose cohorts to structured execution briefs and practical portfolio building.' },
  { index: '06', title: 'International Delegation Exposure', desc: 'Open doors to monthly cross-border youth forums and speaking exchanges.' },
  { index: '07', title: 'Institutional Collaboration', desc: 'Long-term academic-adjacent partnerships built around student agency.' },
];

const COMPANY_OFFERINGS = [
  { index: '01', title: 'Corporate Collaborations', desc: 'Design credible youth-facing programmes rooted in real business problems.' },
  { index: '02', title: 'Pan-India Audits', desc: 'Coordinate Mystery, Fixed Asset, and Stock Audit frameworks across regions.' },
  { index: '03', title: 'Youth Research', desc: 'Capture grounded insights on emerging student and young-adult perspectives.' },
  { index: '04', title: 'Campus Activation', desc: 'Execute respectful awareness and engagement campaigns across campus chapters.' },
  { index: '05', title: 'Competitions & Sprints', desc: 'Host business case competitions and product innovation challenges.' },
  { index: '06', title: 'Talent Engagement', desc: 'Meet motivated builders through live project collaboration rather than static resumes.' },
];

interface PartnershipsSectionProps {
  onStartPartnershipEnquiry: (trackTitle: string) => void;
}

export function PartnershipsSection({
  onStartPartnershipEnquiry,
}: PartnershipsSectionProps) {
  const [audience, setAudience] = useState<AudienceTab>('colleges');
  const offerings = audience === 'colleges' ? COLLEGE_OFFERINGS : COMPANY_OFFERINGS;

  return (
    <section
      id="partnerships"
      className="relative scroll-mt-16 border-t border-slate-800/70 bg-[#050811] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <Reveal className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs tracking-wider text-cyan-300/90">
              08. Campus & Corporate Partnerships
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.3vw,3.75rem)] leading-[1.03] font-bold tracking-[-0.03em] text-white">
              Two audiences. One collaborative bridge.
            </h2>
            <p className="mt-4 text-base leading-[1.7] text-slate-300">
              Dedicated partnership tracks tailored for higher-education
              institutions and forward-looking companies—without invented client
              logos or fabricated outcomes.
            </p>
          </div>

          <div className="inline-flex border border-slate-800 bg-[#090e1d] p-1 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setAudience('colleges')}
              className={`px-5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                audience === 'colleges'
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              For Colleges
            </button>
            <button
              type="button"
              onClick={() => setAudience('companies')}
              className={`px-5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                audience === 'companies'
                  ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              For Companies
            </button>
          </div>
        </Reveal>

        <Reveal className="border border-slate-800/90 bg-[#090e1d] p-6 sm:p-10">
          <div className="mb-8 flex flex-col gap-4 border-b border-slate-800/80 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs text-cyan-300">
                {audience === 'colleges'
                  ? 'Academic & Campus Ecosystem'
                  : 'Corporate & Execution Ecosystem'}
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                {audience === 'colleges'
                  ? 'Empowering students beyond lecture halls.'
                  : 'Connecting brands with thoughtful youth execution.'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartPartnershipEnquiry(
                  audience === 'colleges'
                    ? 'College / Campus Partnership'
                    : 'Corporate Collaboration / Live Project'
                )
              }
              className="group inline-flex min-h-[44px] items-center gap-2 bg-white px-5 py-2.5 text-xs font-semibold text-[#050811] transition-colors hover:bg-cyan-200 whitespace-nowrap shrink-0"
            >
              <span>
                {audience === 'colleges'
                  ? 'Request campus dialogue'
                  : 'Start corporate enquiry'}
              </span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((item) => (
              <div
                key={item.index}
                className="border-t border-slate-800/80 pt-5"
              >
                <span className="font-mono text-xs text-violet-300">
                  {item.index}
                </span>
                <h4 className="mt-2 font-display text-lg font-bold text-white">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
