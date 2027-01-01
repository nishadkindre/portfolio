import { useState } from 'react';
import NumberFlow from '@number-flow/react';
import Burst from '../common/Burst';

// Starts with the worked example from the proportionate deduction post. The post gives ₹1,70,000 for
// "surgery and other expenses"; splitting it into the last two fields is our assumption.
const EXAMPLE = {
  limit: '5000',
  rent: '10000',
  days: '5',
  doctor: '60000',
  nursing: '20000',
  surgery: '100000',
  medicines: '70000'
};

const CURRENCY = { style: 'currency', currency: 'INR', maximumFractionDigits: 0 };
const rupees = new Intl.NumberFormat('en-IN', CURRENCY);
const groupDigits = digits => (digits ? Number(digits).toLocaleString('en-IN') : '');

const estimateBill = values => {
  const { limit, rent, days, doctor, nursing, surgery, medicines } = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value)]));
  if (!limit || !rent || !days) return null;

  // The share of associated expenses the insurer pays: eligible room rent ÷ actual room rent
  const ratio = Math.min(1, limit / rent);
  const reduced = amount => Math.round(amount * ratio);

  const rows = [
    { label: `Room rent (${days} ${days === 1 ? 'day' : 'days'})`, billed: rent * days, paid: Math.min(rent, limit) * days },
    { label: 'Doctor and surgeon fees', billed: doctor, paid: reduced(doctor) },
    { label: 'Nursing and service charges', billed: nursing, paid: reduced(nursing) },
    { label: 'Surgery and other charges', billed: surgery, paid: reduced(surgery) },
    { label: 'Medicines, implants, tests, ICU', billed: medicines, paid: medicines }
  ];

  const billed = rows.reduce((sum, row) => sum + row.billed, 0);
  const paid = rows.reduce((sum, row) => sum + row.paid, 0);

  return { ratio, rows, billed, paid, youPay: billed - paid, expected: rows[0].billed - rows[0].paid };
};

const NumberField = ({ id, label, hint, value, onChange, money = true, maxDigits = 8 }) => {
  const format = money ? groupDigits : digits => digits;

  const handleChange = event => {
    const input = event.target;
    const digitsBeforeCaret = input.value.slice(0, input.selectionStart).replace(/\D/g, '').length;
    const digits = input.value.replace(/\D/g, '').slice(0, maxDigits);

    // Re-group the number here and put the caret back after the same digit, or it jumps to the end
    input.value = format(digits);
    let caret = 0;
    for (let seen = 0; caret < input.value.length && seen < digitsBeforeCaret; caret += 1) {
      if (/\d/.test(input.value[caret])) seen += 1;
    }
    input.setSelectionRange(caret, caret);

    onChange(digits);
  };

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-bold text-nb-black mb-1.5">
        {label}
      </label>
      <div className="flex border-2 border-nb-black bg-white focus-within:shadow-brutal-sm">
        {money && (
          <span className="flex items-center px-3 border-r-2 border-nb-black bg-nb-gray font-mono text-sm" aria-hidden="true">
            ₹
          </span>
        )}
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={format(value)}
          onChange={handleChange}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="w-full min-w-0 bg-transparent px-3 py-2 font-mono text-base text-nb-black outline-none"
        />
      </div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs leading-snug text-nb-muted">
          {hint}
        </p>
      )}
    </div>
  );
};

// A figure whose digits roll when it changes (it stays still for visitors who prefer reduced motion)
const Rupees = ({ value }) => <NumberFlow value={value} locales="en-IN" format={CURRENCY} />;

const Amount = ({ label, value, className = '' }) => (
  <div className={`border-2 border-nb-black p-4 ${className}`}>
    <p className="font-mono text-xs uppercase tracking-wide leading-snug">{label}</p>
    <p className="mt-1 font-display font-black text-3xl leading-tight">
      <Rupees value={value} />
    </p>
  </div>
);

const Result = ({ estimate }) => {
  if (!estimate) {
    return <p className="font-mono text-sm text-nb-muted">Enter your room limit, the room&apos;s daily rent and the number of days to see an estimate.</p>;
  }

  const { ratio, youPay, expected } = estimate;

  if (ratio === 1) {
    return <p className="border-2 border-nb-black bg-nb-comic-green p-4 font-bold text-nb-black">This room is within your limit, so there is no room rent cut on this bill.</p>;
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Amount label="You might expect to pay" value={expected} className="bg-white" />
        <Amount label="You could actually pay" value={youPay} className="bg-nb-comic-red shadow-brutal" />
      </div>
      <p className="mt-4 text-base text-nb-black">
        Your limit covers <strong>{Math.round(ratio * 100)}%</strong> of this room&apos;s rent, so only that share of the linked charges is paid.
        {youPay > expected && (
          <>
            {' '}
            That is{' '}
            <strong>
              <Rupees value={youPay - expected} />
            </strong>{' '}
            more than the room upgrade alone.
          </>
        )}
      </p>
    </>
  );
};

const describe = estimate => {
  if (!estimate) return 'Enter your room limit, daily rent and days to see an estimate.';
  if (estimate.ratio === 1) return 'This room is within your limit.';
  return `You might expect to pay ${rupees.format(estimate.expected)}. You could actually pay ${rupees.format(estimate.youPay)}.`;
};

const BillCalculator = () => {
  const [values, setValues] = useState(EXAMPLE);
  const estimate = estimateBill(values);

  const field = key => ({
    id: `bill-${key}`,
    value: values[key],
    onChange: value => setValues(current => ({ ...current, [key]: value }))
  });

  return (
    // The mask keeps a visitor's bill figures out of the site's Microsoft Clarity recordings
    <section aria-labelledby="bill-calculator-title" data-clarity-mask="True" className="my-12 border-[3px] border-nb-black bg-white shadow-brutal-lg">
      <header className="relative border-b-[3px] border-nb-black bg-nb-yellow px-5 py-4 sm:px-6">
        <Burst className="absolute -top-5 -right-3 w-8 h-8 text-nb-black" />
        <h2 id="bill-calculator-title" className="text-2xl text-nb-black leading-tight">
          Hospital bill shock calculator
        </h2>
        <p className="mt-1 text-sm text-nb-black leading-snug">It starts with the example above. Change the numbers to match your policy and bill.</p>
      </header>

      <div className="px-5 py-6 sm:px-6">
        <fieldset>
          <legend className="font-mono text-xs uppercase tracking-wide text-nb-muted mb-3">Your policy and room</legend>
          <div className="grid gap-4 sm:grid-cols-3 sm:items-start">
            <NumberField {...field('limit')} label="Room limit per day" hint="If your policy names a room type, use that room's daily rate." />
            <NumberField {...field('rent')} label="Your room, per day" />
            <NumberField {...field('days')} label="Days in hospital" money={false} maxDigits={3} />
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="font-mono text-xs uppercase tracking-wide text-nb-muted mb-3">The rest of the bill</legend>
          <div className="grid gap-4 sm:grid-cols-2 sm:items-start">
            <NumberField {...field('doctor')} label="Doctor and surgeon fees" />
            <NumberField {...field('nursing')} label="Nursing and service charges" />
            <NumberField {...field('surgery')} label="Surgery and other charges" />
            <NumberField {...field('medicines')} label="Medicines, implants, tests, ICU" hint="Usually left out of this cut. Check your policy." />
          </div>
        </fieldset>

        <p aria-live="polite" className="sr-only">
          {describe(estimate)}
        </p>
        <div className="mt-8">
          <Result estimate={estimate} />
        </div>

        {estimate && (
          <table className="mt-6 w-full border-collapse text-xs sm:text-sm text-nb-black">
            <thead>
              <tr className="bg-nb-gray">
                <th scope="col" className="border-2 border-nb-black px-2 py-1.5 text-left">
                  Expense
                </th>
                <th scope="col" className="border-2 border-nb-black px-2 py-1.5 text-right">
                  Billed
                </th>
                <th scope="col" className="border-2 border-nb-black px-2 py-1.5 text-right">
                  Insurer pays
                </th>
              </tr>
            </thead>
            <tbody>
              {estimate.rows.map(row => (
                <tr key={row.label}>
                  <th scope="row" className="border-2 border-nb-black px-2 py-1.5 text-left font-normal">
                    {row.label}
                  </th>
                  <td className="border-2 border-nb-black px-2 py-1.5 text-right font-mono">{rupees.format(row.billed)}</td>
                  <td className="border-2 border-nb-black px-2 py-1.5 text-right font-mono">{rupees.format(row.paid)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-nb-gray font-bold">
                <th scope="row" className="border-2 border-nb-black px-2 py-1.5 text-left">
                  Total
                </th>
                <td className="border-2 border-nb-black px-2 py-1.5 text-right font-mono">
                  <Rupees value={estimate.billed} />
                </td>
                <td className="border-2 border-nb-black px-2 py-1.5 text-right font-mono">
                  <Rupees value={estimate.paid} />
                </td>
              </tr>
            </tfoot>
          </table>
        )}

        <p className="mt-4 text-xs leading-relaxed text-nb-muted">
          A rough estimate for understanding the clause, not a claim amount. It assumes your policy applies proportionate deduction, and leaves out co-pay, your sum insured, exclusions and waiting
          periods. Your policy wording and insurer decide the real figure.
        </p>

        <button type="button" onClick={() => setValues(EXAMPLE)} className="btn-brutal-outline px-4 py-2 text-xs mt-4">
          Reset to the example
        </button>
      </div>
    </section>
  );
};

export default BillCalculator;
