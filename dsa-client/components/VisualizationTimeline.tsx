"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, GitBranch } from "lucide-react";

type Step = { title: string; state: string; explanation: string };
type Props = { steps: Step[] };

export default function VisualizationTimeline({ steps }: Props) {
  const [activeStep, setActiveStep] = useState(0);
  if (!steps.length) return null;

  const step = steps[activeStep];
  return (
    <section className="visualization-card" aria-label="Algorithm walkthrough">
      <div className="visualization-heading">
        <span><GitBranch size={14} /> Step-by-step visualization</span>
        <span className="visualization-count">{activeStep + 1} / {steps.length}</span>
      </div>
      <div className="visualization-progress" aria-hidden="true">
        {steps.map((item, index) => (
          <span key={`${item.title}-${index}`} className={index <= activeStep ? "visualization-progress-active" : ""} />
        ))}
      </div>
      <h4>{step.title}</h4>
      <pre className="visualization-state"><code>{step.state}</code></pre>
      <p>{step.explanation}</p>
      <div className="visualization-controls">
        <button type="button" onClick={() => setActiveStep((index) => Math.max(0, index - 1))} disabled={activeStep === 0} aria-label="Previous visualization step">
          <ChevronLeft size={14} /> Previous
        </button>
        <button type="button" onClick={() => setActiveStep((index) => Math.min(steps.length - 1, index + 1))} disabled={activeStep === steps.length - 1} aria-label="Next visualization step">
          Next <ChevronRight size={14} />
        </button>
      </div>
    </section>
  );
}
