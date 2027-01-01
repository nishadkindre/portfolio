import { useState } from 'react';
import { personalInfo, skills, socialLinks, workExperience } from '../../utils/constants';

// Head-and-shoulders crop of public/nishad-v2.png. Make a new one if the photo changes.
const PHOTO = '/nishad-id.webp';
// A ready-made image of the LinkedIn address in socialLinks. Regenerate it if that address changes.
const QR = '/linkedin-qr.svg';

const STAMPS = ['text-nb-comic-blue -rotate-2', 'text-nb-comic-red rotate-2', 'text-[#2F7D00] -rotate-1'];

// The strap, its clip and the hook that goes through the card's slot
const Lanyard = () => (
  <svg viewBox="0 0 140 96" width="140" height="96" className="relative z-10 mx-auto block overflow-visible" aria-hidden="true">
    <g fill="none" strokeLinejoin="round">
      <path d="M20 0 L70 70 L120 0" stroke="#0D0D0D" strokeWidth="17" />
      <path d="M20 0 L70 70 L120 0" stroke="#F94A14" strokeWidth="11" />
      {/* stitching */}
      <path d="M20 0 L70 70 L120 0" stroke="#FFE500" strokeWidth="1.5" strokeDasharray="5 4" />
    </g>
    <g stroke="#0D0D0D" strokeWidth="3">
      <circle cx="20" cy="0" r="6" fill="#0D0D0D" />
      <circle cx="120" cy="0" r="6" fill="#0D0D0D" />
      <rect x="57" y="62" width="26" height="17" rx="3" fill="#C8C6BE" />
      <rect x="64" y="79" width="12" height="24" rx="6" fill="#EDEDE5" />
    </g>
  </svg>
);

const Field = ({ label, value }) => (
  <div>
    <dt className="font-mono text-[10px] uppercase tracking-widest text-nb-muted">{label}</dt>
    <dd className="text-sm font-bold text-nb-black leading-tight">{value}</dd>
  </div>
);

// One side of the card. The side facing away is inert, so its links can't be tabbed to or read out.
const Face = ({ back = false, hidden, children }) => (
  <div inert={hidden} className={`id-face ${back ? 'id-face-back' : ''} flex flex-col overflow-hidden rounded-2xl border-[3px] border-nb-black bg-white shadow-brutal-lg`}>
    {children}
  </div>
);

// the slot the hook passes through
const Slot = () => <div className="mx-auto h-2.5 w-14 rounded-full border-2 border-nb-black bg-nb-white" aria-hidden="true" />;

const Kicker = ({ children }) => <p className="mb-2 mt-4 text-center font-mono text-[10px] uppercase tracking-widest text-nb-muted">{children}</p>;

const HelloLine = () => (
  <>
    If found, please{' '}
    <a href={`mailto:${personalInfo.email}`} className="font-bold underline underline-offset-2">
      say hello
    </a>
  </>
);

// A work ID badge for the About section. It swings once when it comes into view, and again on hover.
// Clicking it turns it over to show skills and a QR code.
const IdCard = ({ swing = false }) => {
  const [job] = workExperience;
  const [flipped, setFlipped] = useState(false);
  const linkedIn = socialLinks.find(link => link.icon === 'linkedin');

  const flip = () => setFlipped(value => !value);
  // Links on the card keep doing their own job
  const handleCardClick = event => {
    if (!event.target.closest('a')) flip();
  };

  return (
    <div className={`flex w-[17rem] max-w-full flex-col items-center ${swing ? 'id-swing-in' : ''}`}>
      <div className="id-card w-full">
        <Lanyard />

        {/* Mouse and touch shortcut. Keyboard users have the button below. */}
        <div className={`id-flip -mt-3 cursor-pointer ${flipped ? 'is-flipped' : ''}`} onClick={handleCardClick}>
          <div className="id-flip-inner">
            <Face hidden={flipped}>
              <header className="border-b-[3px] border-nb-black bg-nb-comic-blue px-4 pt-2.5 pb-3">
                <div className="mb-3">
                  <Slot />
                </div>
                <div className="flex items-center justify-between">
                  <span className="bg-nb-yellow px-1 font-mono text-sm font-bold text-nb-black">&lt;NK /&gt;</span>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white">Developer ID</span>
                </div>
              </header>

              <img
                src={PHOTO}
                alt={personalInfo.name}
                width="480"
                height="600"
                loading="lazy"
                className="mx-auto mt-4 block h-[11.25rem] w-36 border-[3px] border-nb-black object-cover shadow-brutal-sm"
              />

              <p className="mt-3 text-center font-display text-2xl font-black leading-tight text-nb-black">{personalInfo.name}</p>
              <p className="mt-2 border-y-[3px] border-nb-black bg-nb-black py-1 text-center font-mono text-xs font-medium uppercase tracking-wider text-nb-yellow">{job.title}</p>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 px-5 py-3">
                <Field label="Company" value={job.company} />
                <Field label="Base" value={personalInfo.location} />
                <Field label="Coding since" value="2023" />
                <Field label="ID no." value="NK-2023" />
              </dl>

              <footer className="mt-auto border-t-[3px] border-nb-black bg-nb-yellow px-5 py-2.5">
                <div className="id-barcode h-7" aria-hidden="true" />
                <p className="mt-1.5 text-center font-mono text-[10px] uppercase tracking-wide text-nb-black">
                  <HelloLine />
                </p>
              </footer>
            </Face>

            <Face back hidden={!flipped}>
              <header className="border-b-[3px] border-nb-black bg-nb-comic-blue pt-2.5 pb-2">
                <Slot />
              </header>
              {/* magnetic stripe */}
              <div className="mt-4 h-11 bg-nb-black" aria-hidden="true" />

              <div className="flex flex-1 flex-col justify-center pb-3">
                <Kicker>Access levels</Kicker>
                <ul className="flex flex-wrap justify-center gap-1.5 px-3">
                  {skills.map((skill, index) => (
                    <li key={skill} className={`border-2 border-current px-1.5 py-0.5 font-mono text-[11px] font-medium uppercase ${STAMPS[index % STAMPS.length]}`}>
                      {skill}
                    </li>
                  ))}
                </ul>

                <Kicker>Scan to connect</Kicker>
                <a href={linkedIn.url} target="_blank" rel="noopener noreferrer" className="mx-auto block border-[3px] border-nb-black">
                  <img src={QR} alt={`QR code for ${personalInfo.name} on LinkedIn`} width="160" height="160" className="block h-40 w-40" />
                </a>
                <p className="mt-2 text-center font-mono text-[10px] text-nb-muted">{linkedIn.url.replace('https://', '')}</p>
              </div>

              <footer className="border-t-[3px] border-nb-black bg-nb-yellow px-5 py-2.5 text-center font-mono text-[10px] uppercase tracking-wide text-nb-black">
                <HelloLine />
              </footer>
            </Face>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={flip}
        className="mt-5 font-mono text-xs uppercase tracking-widest text-nb-muted underline decoration-nb-yellow decoration-2 underline-offset-4 transition-colors hover:text-nb-black"
      >
        {flipped ? 'Turn it back' : 'Turn the card over'} <span aria-hidden="true">↻</span>
      </button>
    </div>
  );
};

export default IdCard;
