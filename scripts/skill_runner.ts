import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "288",
  "slug": "uxd-onboarding-progressive-disclosure",
  "title": "Progressive Disclosure Patterns for Complex Workflows and Settings",
  "description": "Designs staged onboarding and progressive disclosure patterns that keep initial screens simple while making advanced power-user options discoverable on demand.",
  "category": "UI/UX & Design Systems",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Activation Goal",
      "detail": "The core action that defines user activation (e.g., first project created, first integration connected)."
    },
    {
      "field": "Feature & Setting Complexity",
      "detail": "Full list of inputs/controls categorized by Basic (majority) vs. Advanced (power user)."
    },
    {
      "field": "User Segments",
      "detail": "Skill levels or roles (novice self-serve vs. admin/developer) needing tailored entry paths."
    },
    {
      "field": "Persistence Rules",
      "detail": "Whether onboarding checklists can be dismissed, resumed, or hidden per workspace."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define the Minimum Path to First Value",
      "actions": [
        "Identify the shortest sequence of 3-5 actions that delivers real user value.",
        "Eliminate or defer non-essential setup steps (team invites, avatar upload, billing) until after the core task succeeds."
      ]
    },
    {
      "stepTitle": "Classify Controls into Primary vs. Disclosed Tiers",
      "actions": [
        "Separate mandatory/common options from edge-case/power-user parameters using usage data or domain expertise.",
        "Choose the right disclosure mechanism: inline accordion ('Advanced options'), segmented mode toggle (Simple vs. Custom), or slide-over drawer."
      ]
    },
    {
      "stepTitle": "Design Interactive Onboarding Checklists & Templates",
      "actions": [
        "Build a dismissible 3-5 item setup checklist showing progress (e.g., 2 of 4 complete) with direct action links.",
        "Offer starter templates or sample data so users can experience a populated workspace immediately."
      ]
    },
    {
      "stepTitle": "Add Contextual Just-in-Time Guidance",
      "actions": [
        "Trigger brief, dismissible inline hints only when a user reaches a complex feature for the first time.",
        "Provide sensible smart defaults for all hidden advanced fields so users can proceed safely without opening them."
      ]
    },
    {
      "stepTitle": "Audit Discoverability & Escape Hatches",
      "actions": [
        "Ensure power users can still reach advanced controls in 1-2 clicks with clear labels (avoiding cryptic '...' icons).",
        "Verify users can skip, dismiss, or reset onboarding without getting trapped."
      ]
    }
  ],
  "rules": [
    "Onboarding Checklist Cap: 3-5 steps maximum, with step 1 pre-completed (e.g., 'Account created') to leverage the endowed progress effect.",
    "Disclosure Depth: Limit nested disclosures to 1-2 levels (Primary -> Advanced Accordion); never nest accordions inside accordions.",
    "Smart Default Rule: Every collapsed/hidden advanced option must carry a safe, clearly documented default value."
  ],
  "pitfalls": [
    "Forcing a 10-step blocking tooltip tour on first login that users immediately spam-click to close.",
    "Hiding mandatory fields inside collapsed 'Advanced' sections, causing validation errors users cannot see.",
    "Using vague labels like 'More options' instead of descriptive triggers like 'Configure webhook retries & headers'."
  ],
  "checklist": [
    "First-value activation map showing deferred vs. immediate onboarding steps.",
    "Control classification table (Primary surface vs. Disclosed tier + smart defaults).",
    "Interactive onboarding checklist & sample-data specification with dismiss/resume states.",
    "Accessibility check confirming keyboard-accessible accordions (aria-expanded) and visible validation on collapsed sections."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
