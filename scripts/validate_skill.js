#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
