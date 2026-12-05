# Google Form set-up: public land survey

**Companion to:** `public_survey.md`, `google_form_builder.gs`, and `survey_programme.md`

This note explains how to set up the online version of the core public survey. The full question wording is in `public_survey.md`. The Apps Script in `google_form_builder.gs` creates the form automatically; this file is the manual version and the settings checklist.

---

## 1. Form settings

| Setting | Value |
|---|---|
| Title | Buy Back Our Lands: Public Survey |
| Description | Independent survey on land in the Maldives. Not a government survey. Anonymous, aggregate only. You may skip any question. Do not enter your name, ID number, address, employer or land title number. |
| Progress bar | On |
| Collect email addresses | Off |
| Limit to one response | Off (unless the form is distributed through a verified channel) |
| Allow response edits | Off |
| Confirmation message | Thank you. Your response will help show what people want to change, what they want to keep, and where the reform needs to be fairer. |
| Required questions | Only the consent question. All substantive questions are optional. |
| Section order | Consent → About you → Your connection to land → What you see → What should change → The 33-year cap → Inheritance → The holding tax → Transparency and community → Open question → How you heard |

---

## 2. Question map

| Section | Questions | Type |
|---|---|---|
| Consent | Consent | Checkbox, required |
| About you | 1–5 | Multiple choice |
| Your connection to land | 6–9 | Multiple choice and checkbox |
| What you see | 10–12 | Checkbox, multiple choice, grid |
| What should change | 13–14 | Grid, short text |
| The 33-year cap | 15–18 | Scale, multiple choice |
| Inheritance | 19 | Grid |
| The holding tax | 20–23 | Multiple choice |
| Transparency and community | 24–26 | Multiple choice |
| Open question | 27–28 | Paragraph |
| How you heard | 29 | Multiple choice |
| Follow-up | 30 | Note and separate link, not a contact field |

---

## 3. Important setting: do not collect contact details in the same form

The public survey says that follow-up contact details are stored separately. In the Google Form:

- Do **not** add a name, phone or email question to the main form.
- Add a paragraph item at the end: "If you would like to take part in a follow-up interview, use the separate contact form at [insert link]. Do not enter contact details here."
- Keep the contact form as a separate Google Form with its own consent statement.
- Do not link the contact form to the main response ID.

This protects anonymity, especially for respondents who may be worried about land disputes or retaliation.

---

## 4. Grid questions

Google Forms grids are the easiest way to ask the trust, support and inheritance questions.

### Trust grid

Rows:

- The government
- Your island council
- The courts
- Developers and investors
- The land registry
- The People's Majlis

Columns:

- 1 Not at all
- 2
- 3
- 4
- 5 A lot
- Don't know

### Support grid

Rows: the 15 measures in question 13 of `public_survey.md`.

Columns:

- 1 Strongly oppose
- 2 Oppose
- 3 Neutral
- 4 Support
- 5 Strongly support
- Don't know

### Inheritance grid

Rows:

- A farmer's child who continues farming
- A farmer's child who does not farm
- A resort owner's child
- A citizen child of a family home
- A foreign spouse or foreign child

Columns:

- Yes
- No
- Not sure

---

## 5. Testing before launch

1. Open the form on a phone and a desktop.
2. Check that the grids scroll properly on a phone.
3. Check that a respondent can skip every substantive question.
4. Check that the consent question is required and the rest are optional.
5. Check that the confirmation message appears.
6. Check that the form does not collect email addresses.
7. Check that the response spreadsheet is in a secure folder and is not public.
8. Pilot with 10–20 people and fix any confusing question.

---

## 6. Distribution

Use separate links or QR codes for:

- island councils and island offices;
- community groups and women's development committees;
- social media;
- ferry terminals and markets;
- public meetings;
- paper forms with assisted completion.

Ask "How did you hear about this survey?" so the channels can be compared.

---

## 7. Data handling

- Keep the response spreadsheet private.
- Do not publish individual responses.
- Do not share the raw data with employers, immigration, police, councils or government agencies.
- Report only aggregate results.
- Delete raw data after the analysis, or keep it encrypted with a published retention period.

---

**Version:** 1.0 · 5 December 2026
