# Progressive Disclosure Patterns for Complex Workflows and Settings (Áp dụng Progressive Disclosure cho quy trình và cài đặt phức tạp)

> **Category / Danh mục:** UI/UX & Design Systems | **Repository:** `vbc-official/uxd-onboarding-progressive-disclosure` | **License:** MIT

- **EN:** Designs staged onboarding and progressive disclosure patterns that keep initial screens simple while making advanced power-user options discoverable on demand.
- **VI:** **Áp dụng Progressive Disclosure cho quy trình và cài đặt phức tạp** - Thiết kế luồng làm quen theo từng giai đoạn và mẫu hiển thị lũy tiến (progressive disclosure) giúp màn hình ban đầu tinh gọn mà vẫn mở sẵn tùy chọn nâng cao cho người dùng chuyên sâu khi cần.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Progressive Disclosure Patterns for Complex Workflows and Settings** (**Áp dụng Progressive Disclosure cho quy trình và cài đặt phức tạp**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Onboarding new users to a feature-rich SaaS product without overwhelming them with a 15-step modal tour.
- Simplifying complex forms, rule builders, or configuration panels that mix basic and advanced settings.
- Improving Day-1 activation by guiding users to their first meaningful outcome ('aha' moment).

**Sample Prompts (EN / VI):**
- *"Use `uxd-onboarding-progressive-disclosure` to execute Progressive Disclosure Patterns for Complex Workflows and Settings for my current project."*
- *"Áp dụng skill `uxd-onboarding-progressive-disclosure` (Áp dụng Progressive Disclosure cho quy trình và cài đặt phức tạp) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Progressive Disclosure Patterns for Complex Workflows and Settings."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Show only the essential 20% of controls needed for 80% of users on the primary surface; tuck the remaining 80% behind clear 'Advanced' disclosures.
- Replace passive product tours (next-next-next tooltips) with interactive, goal-oriented checklists and contextual empty-state prompts.
- Ensure disclosed advanced options never break or silently override basic settings without clear visual feedback.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Activation Goal** | The core action that defines user activation (e.g., first project created, first integration connected). |
| **Feature & Setting Complexity** | Full list of inputs/controls categorized by Basic (majority) vs. Advanced (power user). |
| **User Segments** | Skill levels or roles (novice self-serve vs. admin/developer) needing tailored entry paths. |
| **Persistence Rules** | Whether onboarding checklists can be dismissed, resumed, or hidden per workspace. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Activation Goal": "<The core action that defines user activation (e.>",
  "Feature & Setting Complexity": "<Full list of inputs/controls categorized by Basi>",
  "User Segments": "<Skill levels or roles (novice self-serve vs. adm>",
  "Persistence Rules": "<Whether onboarding checklists can be dismissed, >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Define the Minimum Path to First Value
  - Identify the shortest sequence of 3-5 actions that delivers real user value.
  - Eliminate or defer non-essential setup steps (team invites, avatar upload, billing) until after the core task succeeds.

### Step 2: Classify Controls into Primary vs. Disclosed Tiers
  - Separate mandatory/common options from edge-case/power-user parameters using usage data or domain expertise.
  - Choose the right disclosure mechanism: inline accordion ('Advanced options'), segmented mode toggle (Simple vs. Custom), or slide-over drawer.

### Step 3: Design Interactive Onboarding Checklists & Templates
  - Build a dismissible 3-5 item setup checklist showing progress (e.g., 2 of 4 complete) with direct action links.
  - Offer starter templates or sample data so users can experience a populated workspace immediately.

### Step 4: Add Contextual Just-in-Time Guidance
  - Trigger brief, dismissible inline hints only when a user reaches a complex feature for the first time.
  - Provide sensible smart defaults for all hidden advanced fields so users can proceed safely without opening them.

### Step 5: Audit Discoverability & Escape Hatches
  - Ensure power users can still reach advanced controls in 1-2 clicks with clear labels (avoiding cryptic '...' icons).
  - Verify users can skip, dismiss, or reset onboarding without getting trapped.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Onboarding Checklist Cap: 3-5 steps maximum, with step 1 pre-completed (e.g., 'Account created') to leverage the endowed progress effect.
- Disclosure Depth: Limit nested disclosures to 1-2 levels (Primary -> Advanced Accordion); never nest accordions inside accordions.
- Smart Default Rule: Every collapsed/hidden advanced option must carry a safe, clearly documented default value.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Forcing a 10-step blocking tooltip tour on first login that users immediately spam-click to close.
- [!] Hiding mandatory fields inside collapsed 'Advanced' sections, causing validation errors users cannot see.
- [!] Using vague labels like 'More options' instead of descriptive triggers like 'Configure webhook retries & headers'.

### Verification Checklist
- [ ] First-value activation map showing deferred vs. immediate onboarding steps.
- [ ] Control classification table (Primary surface vs. Disclosed tier + smart defaults).
- [ ] Interactive onboarding checklist & sample-data specification with dismiss/resume states.
- [ ] Accessibility check confirming keyboard-accessible accordions (aria-expanded) and visible validation on collapsed sections.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/uxd-onboarding-progressive-disclosure.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\uxd-onboarding-progressive-disclosure` (Windows) or `~/.gemini/config/plugins/uxd-onboarding-progressive-disclosure` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/uxd-onboarding-progressive-disclosure/` into `.agents/skills/uxd-onboarding-progressive-disclosure` or `.claude/skills/uxd-onboarding-progressive-disclosure`.

### Repository Layout / Cấu trúc tệp
```text
uxd-onboarding-progressive-disclosure/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/uxd-onboarding-progressive-disclosure/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
