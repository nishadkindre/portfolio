import React from 'react';
import Button from '../ui/Button';
import Burst from '../common/Burst';
import { Envelope, PaperPlane } from '../common/Illustrations';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';

const Contact = () => {
  const [ref, , hasIntersected] = useIntersectionObserver();

  return (
    <section id="contact" ref={ref} className="py-24 px-6 lg:px-20 bg-nb-white">
      <div className="max-w-5xl mx-auto">
        <div
          className={`transition-all duration-700 ${
            hasIntersected ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Big bordered contact block */}
          <div className="relative border-2 border-nb-black p-10 md:p-16 shadow-brutal-xl bg-nb-yellow text-center">
            {/* spot drawings sit in the free corners; only the plane on small screens */}
            <PaperPlane className="w-28 h-auto mx-auto mb-4 md:absolute md:top-6 md:right-6 md:w-36 md:m-0" />
            <Envelope className="hidden md:block absolute bottom-6 left-6 w-32 h-auto -rotate-6" />
            <p className="inline-block font-mono text-sm font-bold text-nb-black mb-6 tracking-widest uppercase bg-nb-white border-[3px] border-nb-black shadow-brutal-sm px-3 py-1 -rotate-2">
              05. What's Next?
            </p>

            <h2 className="font-display font-black text-nb-black text-clamp-3xl md:text-clamp-4xl mb-6 leading-tight">
              <span className="relative inline-block">
                Get In Touch
                <Burst className="absolute -top-3 -right-6 w-6 h-6" />
              </span>
            </h2>

            <p className="text-nb-black/80 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
              My inbox is always open. Whether you have a question, an opportunity, or just want
              to say hi — I'll definitely get back to you!
            </p>

            <Button
              pow
              href="mailto:nishadkindre@gmail.com"
              variant="outline"
              size="lg"
              className="speech-bubble speech-bubble-solid bg-nb-black text-nb-white border-nb-black hover:bg-nb-black/80 shadow-none"
            >
              Say Hello ✉︎
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
