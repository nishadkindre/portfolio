import React from 'react';
import SectionHeading from '../common/SectionHeading';
import Marker from '../common/Marker';
import IdCard from '../common/IdCard';
import { DeskSpot } from '../common/Illustrations';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { skills } from '../../utils/constants';

const About = () => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  return (
    <section id="about" ref={ref} className="py-24 px-6 lg:px-20 bg-nb-white">
      <div className="max-w-5xl mx-auto">
        <SectionHeading number="01" title="About Me" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Bio Text */}
          <div className="lg:col-span-2">
            <div
              className={`space-y-5 text-nb-muted text-lg leading-relaxed transition-all duration-700 ${
                hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <p>
                {/* Hello! I'm Nishad Kindre, and I enjoy creating things that live on the internet.
                I started my development journey in 2023 and haven't looked back since.
                There's something addictive about solving problems with code and seeing users
                interact with what you've built. */}
                I started building for the web in 2023. What keeps me at it is the moment someone uses a thing I made and <Marker className="text-nb-black">their work gets easier</Marker>.
              </p>
              <p>
                Currently, I'm at {' '}
                <a
                  href="https://medtigo.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-nb-black underline underline-offset-2 decoration-nb-yellow hover:decoration-2 transition-all"
                >
                  medtigo
                </a>{' '}
                a US-based healthcare technology company, building digital products that serve a growing community of{' '}
                <Marker type="underline" color="#F94A14">healthcare professionals</Marker>.
                {/* My focus is building accessible, inclusive products for end users & developers. */}
              </p>
              <p>
                When I'm not shipping code, I write about work-life, health, money and the assumptions we{' '}
                <Marker type="circle" color="#0567F2">rarely check</Marker>.
              </p>
              <p className="font-medium text-nb-black">The tech behind the work:</p>
            </div>

            {/* Skills */}
            <div
              className={`mt-6 transition-all duration-700 delay-200 ${
                hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <ul className="flex flex-wrap gap-2 font-mono text-sm">
                {skills.map(skill => (
                  <li key={skill} className="tag-brutal">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ID card; on large screens its lanyard hangs from the heading's rule */}
          <div
            className={`lg:col-span-1 flex flex-col items-center lg:-mt-[4.6rem] transition-all duration-700 delay-300 ${
              hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <IdCard swing={hasIntersected} />
            {/* <DeskSpot className="mt-10 w-64 h-auto" /> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
