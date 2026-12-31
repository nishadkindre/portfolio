import React from 'react';
import SectionHeading from '../common/SectionHeading';
import SlantDivider from '../common/SlantDivider';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { workExperience } from '../../utils/constants';

// Colours cycle through these for the number callouts
const CALLOUT_TONES = ['bg-nb-comic-red -rotate-1', 'bg-nb-yellow rotate-1', 'bg-nb-comic-blue text-nb-white -rotate-1'];

const Experience = () => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  return (
    <section id="experience" ref={ref} className="relative py-24 px-6 lg:px-20 bg-nb-gray halftone">
      <SlantDivider position="top" />
      <SlantDivider position="bottom" />
      <div className="max-w-5xl mx-auto">
        <SectionHeading number="02" title="Experience, So Far" tone="blue" />

        <div
          className={`transition-all duration-700 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* One comic panel per role, latest first; issue numbers count up from the first job */}
          <ol className="space-y-12">
            {workExperience.map((job, index) => (
              <li key={job.title} className="relative border-[3px] border-nb-black shadow-brutal-lg bg-white p-6 pt-9 md:p-10">
                {/* <span className="absolute -top-4 left-4 md:left-6 -rotate-3 border-[3px] border-nb-black bg-nb-yellow shadow-brutal-sm px-3 py-0.5 font-mono text-xs font-bold uppercase tracking-widest text-nb-black">
                  Issue #{workExperience.length - index}
                </span> */}

                <h3 className="font-display font-bold text-xl md:text-2xl text-nb-black mb-1">
                  {job.title}{' '}
                  <span className="text-nb-muted font-medium">
                    @{' '}
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-nb-black underline underline-offset-2 decoration-nb-yellow hover:decoration-2 transition-all"
                    >
                      {job.company}
                    </a>
                  </span>
                </h3>

                <p className="font-mono text-xs text-nb-muted tracking-wide uppercase">{job.range}</p>

                {!!job.highlights && (
                  <ul className="my-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {job.highlights.map((highlight, i) => (
                      <li key={highlight.value} className={`border-[3px] border-nb-black shadow-brutal-sm px-4 py-3 ${CALLOUT_TONES[i % CALLOUT_TONES.length]}`}>
                        <p className="font-display font-black text-4xl leading-none mb-2">{highlight.value}</p>
                        <p className="font-mono text-xs font-medium leading-snug">{highlight.label}</p>
                      </li>
                    ))}
                  </ul>
                )}

                <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                  {job.description.map(item => (
                    <li key={item} className="flex items-start gap-3 text-nb-muted text-sm leading-relaxed">
                      <span className="shrink-0 mt-1 w-4 h-4 border border-nb-black bg-nb-yellow flex items-center justify-center text-xs font-bold" aria-hidden="true">
                        →
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          {/* Task Archive link — only when medtigo is listed */}
          {workExperience.some(job => job.company.toLowerCase() === 'medtigo') && (
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="/medtigo/tasks"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brutal text-xs inline-flex items-center gap-2"
              >
                Task Archive ↗
              </a>
              <span className="font-mono text-xs text-nb-black bg-nb-white border-2 border-nb-black px-3 py-1">
                {/* Full log of features &amp; improvements shipped at medtigo */}
                Everything I've shipped at medtigo
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Experience;
