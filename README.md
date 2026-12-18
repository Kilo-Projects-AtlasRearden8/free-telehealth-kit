# Telehealth Visit Kit

Free printable kit to help patients prepare for and get the most out of telehealth (video or phone) visits.

**Visit Checklist** &bull; **Medication List** &bull; **Questions for My Provider** &bull; **Follow-Up Log** &bull; **Visit Summary**

Education only. Not medical advice. This kit does not replace care from a licensed health professional. No account required. Created by **Asdale Dynamics, LLC**.

## Usage

Print the kit before your visit and fill it out by hand:

```bash
# 1. Open the kit in your browser
open index.html

# 2. Press Ctrl+P (or Cmd+P on Mac) and print all 5 pages.
#    Choose "Background graphics: On" if your browser offers it.

# 3. Fill out each page before, during, and after your telehealth visit.
```

Or simply open `index.html` in Chrome, Edge, Firefox, or Safari and use your browser's print command. Each section prints on its own page.

### What is inside

| Page | What it is for |
|------|----------------|
| Cover | Kit contents and how to use it |
| Visit Checklist | Get ready before the call: tech check, ID, insurance, questions |
| Medication List | Every prescription, OTC medicine, vitamin, and supplement you take |
| Questions for My Provider | Write down questions so you do not forget them during the visit |
| Follow-Up Log | Track next steps, appointments, and test results after the visit |
| Visit Summary | Record what was discussed during or right after the visit |

## Tests

This project includes automated tests that run offline with Node.js:

```bash
npm test
```

Tests verify the kit contains all five sections, the print stylesheet, the education-only disclaimer, the Asdale Dynamics, LLC credit, and that no placeholder content exists.

## About

Built by Dylan Asdale, registered nurse turned AI author and founder of **Asdale Dynamics, LLC** (Indiana, formed October 2026). Asdale Dynamics publishes beginner-friendly AI education, books, guides, and practical tools — including healthcare-worker AI aids (education only, never medical advice).

Credit: **Asdale Dynamics, LLC**

License: [MIT](LICENSE) — Copyright (c) 2026 Asdale Dynamics, LLC
