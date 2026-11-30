'use client';

// JSON-driven decision tree (Manual quiz-engine pattern). All copy lives in
// data/repair-restore-replace.json; this component only walks the tree.

import { useState } from 'react';
import Link from 'next/link';
import treeJson from '@/data/repair-restore-replace.json';
import { getNode, getOutcome, type DecisionTree } from '@/lib/calculators/decisionTree';

const tree = treeJson as unknown as DecisionTree;

const VERDICT_STYLE: Record<string, string> = {
  repair: 'border-intact bg-intact-wash',
  restore: 'border-polyiso bg-polyiso-wash',
  replace: 'border-spec bg-spec-wash',
  assess: 'border-seam-strong bg-membrane',
};

export default function RepairRestoreReplaceQuiz() {
  const [trail, setTrail] = useState<{ nodeId: string; answer: string }[]>([]);
  const [currentId, setCurrentId] = useState(tree.start);

  const outcome = getOutcome(tree, currentId);
  const node = getNode(tree, currentId);

  function answer(nodeId: string, label: string, next: string) {
    setTrail((t) => [...t, { nodeId, answer: label }]);
    setCurrentId(next);
  }

  function restart() {
    setTrail([]);
    setCurrentId(tree.start);
  }

  return (
    <section className="rounded-[2px] border border-seam bg-panel">
      <div className="flex items-center justify-between gap-3 border-b border-seam px-5 py-2.5">
        <p className="spec-label !text-graphite">Repair vs restore vs replace</p>
        <p className="spec-label hidden sm:block">
          Question {Math.min(trail.length + 1, trail.length + (outcome ? 0 : 1))}{outcome ? ' answered' : ''}
        </p>
      </div>

      <div className="p-5 sm:p-6" aria-live="polite">
        {outcome ? (
          <div className={`rounded-[2px] border-l-4 p-5 ${VERDICT_STYLE[outcome.verdict]}`}>
            <p className="spec-label !text-graphite">Result</p>
            <h2 className="display mt-1 text-2xl">{outcome.title}</h2>
            <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed">{outcome.summary}</p>
            <p className="mt-3 max-w-[65ch] font-mono text-[13px] leading-relaxed text-graphite">
              {outcome.budgetNote}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {/* CTA below the result, per the tool page pattern */}
              <Link
                href={`/request-assessment/?context=repair-restore-replace-${outcome.verdict}`}
                className="btn btn-primary text-sm"
              >
                Request an assessment
              </Link>
              {(outcome.verdict === 'replace' || outcome.verdict === 'restore') && (
                <Link href="/tools/flat-roof-cost-estimator/" className="btn btn-outline text-sm">
                  Run the cost estimator
                </Link>
              )}
              <button type="button" onClick={restart} className="btn btn-outline text-sm">
                Start over
              </button>
            </div>
          </div>
        ) : node ? (
          <div>
            <h2 className="display text-xl">{node.question}</h2>
            {node.help && <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-graphite-soft">{node.help}</p>}
            <div className="mt-4 grid gap-2">
              {node.answers.map((a) => (
                <button
                  key={a.label}
                  type="button"
                  className="rounded-[2px] border border-seam-strong bg-panel px-4 py-3 text-left text-[15px] font-medium transition-colors hover:border-spec hover:text-spec"
                  onClick={() => answer(currentId, a.label, a.next)}
                >
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {trail.length > 0 && (
          <div className="mt-6 border-t border-seam pt-4">
            <p className="spec-label mb-2">Your answers</p>
            <ol className="space-y-1.5">
              {trail.map((step, i) => (
                <li key={i} className="text-[13px] leading-snug text-graphite-soft">
                  <span className="font-mono">{i + 1}.</span> {getNode(tree, step.nodeId)?.question}{' '}
                  <span className="font-semibold text-graphite">{step.answer}</span>
                </li>
              ))}
            </ol>
            {!outcome && (
              <button type="button" onClick={restart} className="mt-3 text-sm font-semibold text-spec hover:text-spec-deep">
                Start over
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
