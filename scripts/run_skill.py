#!/usr/bin/env python3
"""Python runner and input validator for uxd-onboarding-progressive-disclosure."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
