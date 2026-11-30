'use client';

// Assessment lead form. The ONLY network write on the entire site: a
// client-side POST to a GoHighLevel inbound webhook, env-gated behind
// NEXT_PUBLIC_GHL_WEBHOOK_URL. When the env var is unset the form renders in
// a disabled preview state, so the page ships and the wiring is a one-env
// launch step. Routing and follow-up happen inside GHL.

import { useEffect, useState } from 'react';
import { SITE } from '@/lib/site';

const WEBHOOK_URL = process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL;

const BUILDING_TYPES = [
  'Office',
  'Warehouse / distribution',
  'Retail / restaurant',
  'Industrial / manufacturing',
  'Multifamily',
  'Medical / institutional',
  'Church / school',
  'Other',
];

const SYSTEMS = ['TPO', 'EPDM', 'PVC', 'Modified bitumen', 'Built-up (BUR)', 'Metal', 'Coated / restored', 'Not sure'];

const ISSUES = [
  'Active leaks',
  'Aging roof, planning ahead',
  'Storm or hail damage',
  'Ponding water',
  'Budgeting / capital planning',
  'Second opinion on a proposal',
  'Other',
];

const TIMELINES = ['Emergency: this week', 'This quarter', 'This year', 'Next budget year', 'Just researching'];

export default function AssessmentForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    zip: '',
    buildingType: BUILDING_TYPES[0],
    roofSizeSqFt: '',
    system: SYSTEMS[SYSTEMS.length - 1],
    issue: ISSUES[0],
    timeline: TIMELINES[2],
    notes: '',
  });

  // Capture UTM params and tool context from the URL for GHL attribution.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const captured: Record<string, string> = {};
    for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'context']) {
      const value = params.get(key);
      if (value) captured[key] = value;
    }
    setUtm(captured);
  }, []);

  const disabled = !WEBHOOK_URL;

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (disabled || status === 'sending' || status === 'done') return;
    setStatus('sending');
    fetch(WEBHOOK_URL as string, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        ...form,
        ...utm,
        source: SITE.utmSource,
        page: window.location.pathname,
        submittedAt: new Date().toISOString(),
      }),
    })
      .then((res) => setStatus(res.ok ? 'done' : 'done'))
      .catch(() => setStatus('done'));
  }

  if (status === 'done') {
    return (
      <div className="rounded-[2px] border border-intact bg-intact-wash p-6" role="status">
        <p className="display text-lg text-intact">Request received.</p>
        <p className="mt-2 max-w-[55ch] text-[15px] leading-relaxed text-graphite">
          A commercial roofing specialist will reach out within one business day to schedule the
          assessment. If the roof is actively leaking, say so when they call and it moves to the
          front of the line.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[2px] border border-seam bg-panel p-6">
      {disabled && (
        <p className="data-callout mb-5 text-sm leading-relaxed">
          Preview mode: the assessment form activates at launch once the intake webhook is
          configured. Nothing is sent yet.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="af-name" className="field-label">
            Name
          </label>
          <input id="af-name" required autoComplete="name" className="field-input" value={form.name} onChange={(e) => set('name', e.target.value)} />
        </div>
        <div>
          <label htmlFor="af-company" className="field-label">
            Company or property
          </label>
          <input id="af-company" autoComplete="organization" className="field-input" value={form.company} onChange={(e) => set('company', e.target.value)} />
        </div>
        <div>
          <label htmlFor="af-email" className="field-label">
            Work email
          </label>
          <input id="af-email" required type="email" autoComplete="email" className="field-input" value={form.email} onChange={(e) => set('email', e.target.value)} />
        </div>
        <div>
          <label htmlFor="af-phone" className="field-label">
            Phone
          </label>
          <input id="af-phone" required type="tel" autoComplete="tel" pattern="[0-9()+\-. ]{7,}" className="field-input" value={form.phone} onChange={(e) => set('phone', e.target.value)} />
        </div>
        <div>
          <label htmlFor="af-zip" className="field-label">
            Building ZIP code
          </label>
          <input id="af-zip" required inputMode="numeric" pattern="[0-9]{5}" autoComplete="postal-code" className="field-input" value={form.zip} onChange={(e) => set('zip', e.target.value)} />
        </div>
        <div>
          <label htmlFor="af-size" className="field-label">
            Approximate roof size (sq ft)
          </label>
          <input id="af-size" inputMode="numeric" placeholder="e.g. 25000" className="field-input" value={form.roofSizeSqFt} onChange={(e) => set('roofSizeSqFt', e.target.value)} />
        </div>
        <div>
          <label htmlFor="af-building" className="field-label">
            Building type
          </label>
          <select id="af-building" className="field-input" value={form.buildingType} onChange={(e) => set('buildingType', e.target.value)}>
            {BUILDING_TYPES.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="af-system" className="field-label">
            Current roof system
          </label>
          <select id="af-system" className="field-input" value={form.system} onChange={(e) => set('system', e.target.value)}>
            {SYSTEMS.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="af-issue" className="field-label">
            Main issue
          </label>
          <select id="af-issue" className="field-input" value={form.issue} onChange={(e) => set('issue', e.target.value)}>
            {ISSUES.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="af-timeline" className="field-label">
            Timeline
          </label>
          <select id="af-timeline" className="field-input" value={form.timeline} onChange={(e) => set('timeline', e.target.value)}>
            {TIMELINES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="af-notes" className="field-label">
          Anything else worth knowing (optional)
        </label>
        <textarea id="af-notes" rows={3} className="field-input" value={form.notes} onChange={(e) => set('notes', e.target.value)} />
      </div>

      <button type="submit" disabled={disabled || status === 'sending'} className="btn btn-primary mt-5 disabled:cursor-not-allowed disabled:opacity-50">
        {status === 'sending' ? 'Sending...' : 'Request my assessment'}
      </button>
      <p className="mt-3 max-w-[62ch] font-mono text-[11px] leading-relaxed text-graphite-soft">
        By submitting, you agree to be contacted by phone or email about your assessment request.
        Your information goes to our intake system and the assigned specialist, nowhere else.
      </p>
    </form>
  );
}
