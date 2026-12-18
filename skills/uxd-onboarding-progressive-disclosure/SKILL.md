---
name: uxd-onboarding-progressive-disclosure
description: >-
  Use when: Onboarding new users to a feature-rich SaaS product without overwhelming them with a 15-step modal tour. Designs staged onboarding and progressive disclosure patterns that keep initial screens simple while making advanced power-user options discoverable on demand. Produces: First-value activation map showing deferred vs. immediate onboarding steps. | Kích hoạt khi cần: Áp dụng Progressive Disclosure cho quy trình và cài đặt phức tạp - Thiết kế luồng làm quen theo từng giai đoạn và mẫu hiển thị lũy tiến (progressive disclosure) giúp màn hình ban đầu tinh gọn mà vẫn mở sẵn tùy chọn nâng cao cho người dùng chuyên sâu khi cần..
---

# Progressive Disclosure Patterns for Complex Workflows and Settings (Áp dụng Progressive Disclosure cho quy trình và cài đặt phức tạp)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** UI/UX & Design Systems | **Repository:** `vbc-official/uxd-onboarding-progressive-disclosure`
> **VI Summary:** Thiết kế luồng làm quen theo từng giai đoạn và mẫu hiển thị lũy tiến (progressive disclosure) giúp màn hình ban đầu tinh gọn mà vẫn mở sẵn tùy chọn nâng cao cho người dùng chuyên sâu khi cần.

## 1. When to Use / Khi nào kích hoạt
- Onboarding new users to a feature-rich SaaS product without overwhelming them with a 15-step modal tour.
- Simplifying complex forms, rule builders, or configuration panels that mix basic and advanced settings.
- Improving Day-1 activation by guiding users to their first meaningful outcome ('aha' moment).

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Show only the essential 20% of controls needed for 80% of users on the primary surface; tuck the remaining 80% behind clear 'Advanced' disclosures.
- Replace passive product tours (next-next-next tooltips) with interactive, goal-oriented checklists and contextual empty-state prompts.
- Ensure disclosed advanced options never break or silently override basic settings without clear visual feedback.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Activation Goal** | The core action that defines user activation (e.g., first project created, first integration connected). |
| **Feature & Setting Complexity** | Full list of inputs/controls categorized by Basic (majority) vs. Advanced (power user). |
| **User Segments** | Skill levels or roles (novice self-serve vs. admin/developer) needing tailored entry paths. |
| **Persistence Rules** | Whether onboarding checklists can be dismissed, resumed, or hidden per workspace. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Onboarding Checklist Cap: 3-5 steps maximum, with step 1 pre-completed (e.g., 'Account created') to leverage the endowed progress effect.
- Disclosure Depth: Limit nested disclosures to 1-2 levels (Primary -> Advanced Accordion); never nest accordions inside accordions.
- Smart Default Rule: Every collapsed/hidden advanced option must carry a safe, clearly documented default value.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Forcing a 10-step blocking tooltip tour on first login that users immediately spam-click to close.
- [!] Hiding mandatory fields inside collapsed 'Advanced' sections, causing validation errors users cannot see.
- [!] Using vague labels like 'More options' instead of descriptive triggers like 'Configure webhook retries & headers'.

### Verification Checklist
- [ ] First-value activation map showing deferred vs. immediate onboarding steps.
- [ ] Control classification table (Primary surface vs. Disclosed tier + smart defaults).
- [ ] Interactive onboarding checklist & sample-data specification with dismiss/resume states.
- [ ] Accessibility check confirming keyboard-accessible accordions (aria-expanded) and visible validation on collapsed sections.
