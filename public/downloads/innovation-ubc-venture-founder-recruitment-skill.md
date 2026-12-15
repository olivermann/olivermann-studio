---
name: innovation-ubc-venture-founder-recruitment
description: "Run Innovation UBC's Venture Founder recruitment campaign end to end, each spring and fall. Use whenever Oliver works on Venture Founder recruitment or a new VF cohort (C54, Fall 2027 and beyond): updating the marketing plan, setting the campaign timeline or info session dates, building or duplicating the Asana project, drafting or updating any campaign copy (program page, Luma pages, waitlist and reminder emails, newsletter features, social posts, digital signage, poster, promo toolkits, deadline extension), planning alumni and mentor spotlights, or analysing results after the campaign. Trigger on 'Venture Founder recruitment', 'VF campaign', 'next VF cohort', 'applications open', 'VF info sessions', 'recruitment results' or a VF Asana export or analytics tracker."
---

# Venture Founder recruitment

> This is the readable version of the skill: the main SKILL.md followed by the campaign playbook it points to. The full skill also includes five more reference files (marketing plan, Asana template, copy library, storytelling, post-campaign analysis) and two scripts (a timeline builder and a campaign comparison). Download the .skill file from the case study to get everything.

This skill runs the twice-yearly recruitment campaign for Venture Founder, Innovation UBC's 16-week entrepreneurship program. It is built on the fall 2026 campaign, which recruited the Spring 2027 cohort (C53), beat its target with 76 applications against 70, and is documented in Oliver's case study. The aim each cycle is to repeat that system with new dates and stories, not to reinvent it.

## Before anything else

1. **Pin down the cycle.** Ask for, or find in the conversation or memory: public cohort name (e.g. Venture Founder Fall 2027), cohort code (C54), program dates, application open date, advertised deadline (a Sunday), extension end (deadline + 7 days), info session dates, application form link. Naming is easy to get wrong: the campaign is named for the season it runs, the cohort for the season it starts. See `references/campaign-playbook.md`.
2. **Start from the last cycle's files.** Oliver updates the previous marketing plan, duplicates the previous Asana project and reuses approved copy. Ask him to attach or point to them (Asana export .xlsx, marketing plan .docx, analytics tracker .csv). If he shares files as context, don't rewrite them until he says what he wants.
3. **Read the reference that matches the task** (table below). Read `campaign-playbook.md` once per conversation for program facts and strategy.

| Task | Read | Tool |
|---|---|---|
| Marketing plan | `references/marketing-plan.md` | `innovation-ubc-project-brief` skill for the Word document, if available |
| Timeline and info session dates | `references/campaign-playbook.md` (Timeline pattern) | `scripts/build_timeline.py` |
| Asana project | `references/asana-template.md` | `scripts/build_timeline.py --asana-csv` |
| Any campaign copy | `references/copy-library.md` | Channel skills below for formatting |
| Alumni and mentor spotlights, cohort posts | `references/storytelling.md` | |
| Outreach and promo toolkits | `campaign-playbook.md` (Outreach notes), `copy-library.md` (Promo toolkits) | Last cycle's outreach tracker (Oliver supplies it) |
| Results and next-cycle notes | `references/post-campaign-analysis.md` | `scripts/compare_campaigns.py` |

## Workflow by phase

### 1. Plan (about 6 to 2 weeks before open)

- Generate the timeline: `python3 scripts/build_timeline.py --open YYYY-MM-DD --deadline YYYY-MM-DD --cohort "Fall 2027" --code C54 [--sessions d1 d2 d3]`. Show the result in chat, including its "Check before sharing" warnings (exam periods, non-Sunday deadline, unconfirmed info sessions, no newsletter in launch week).
- Draft the email to Lynn and Ryan confirming info session dates (template in `asana-template.md`).
- Update the marketing plan: change dates, links, sessions, milestones, social plan and deliverables; keep Oliver's overview, audience and objective wording. Run through the updating checklist in `marketing-plan.md`.
- Build the Asana project. Default: give Oliver the date shifts and rewritten task descriptions for his duplicated project. If he wants a fresh project, produce the CSV import file and deliver it.

### 2. Pre-launch content (2 weeks to 1 day before open)

Draft from `copy-library.md`, swapping in the new cycle's details: waitlist email, both promo toolkits, recruitment slide, Luma page text, program page changes, homepage announcement, design brief for Jaime, signage and poster copy, launch social post. Book spotlights early (see `storytelling.md`).

### 3. Campaign (open to extension end)

Newsletter features (launch and final week), second-wave posts, spotlight posts with calls to action, reminder email at deadline minus 3, workshops post at deadline minus 2, then the extension: social post, program page update, programs shares with prospects, optional partner nudges.

### 4. Post-campaign (extension end + 1 day to about 2.5 weeks)

Program page back to the waitlist card. Collect tracker and application data, run `compare_campaigns.py`, write results by objective, build the e@UBC presentation, and record lessons. Then set up the next cycle and offer to update this skill with the new baseline and lessons (deliver as a revised .skill file).

## Copy rules for every deliverable

- Canadian spelling. Never use em dashes or double hyphens; use colons, commas or full stops. Several older approved lines had em dashes; they are removed in the copy library.
- External audience framing: "UBC researchers commercializing a discovery and students ready to build a startup" (or the "lab to market / pressure-test" variant). Formal "UBC Spinoffs" and "UBC Student Ventures" definitions stay in the internal marketing plan.
- Public name "Venture Founder [Season Year]". No C numbers in public copy.
- Contact: programs@innovation.ubc.ca. Link: the program page, which is the single source of truth.
- Mentors: "access to a network of 250+ mentors". Never "matched" or "paired".
- "Venture Founder Alumni Spotlight" in public copy. "UBC ventures", never ventures that "belong to" Innovation UBC.
- Every story or cohort post published during the window carries the apply and info session calls to action.
- General Newsletter descriptions: 30 words maximum.
- Advertise the deadline as firm. Mention the extension only after the deadline passes.
- Plain, specific writing: no inflated significance, "not just X but Y", reflexive lists of three, "serves as", or stock AI vocabulary.
- Reuse approved copy. When something has to be new, write it in the same voice and mark what changed.

## Hand-offs to other skills (when available)

- `innovation-ubc-project-brief`: Word marketing plan and Asana build mechanics
- `innovation-ubc-promo-toolkit`: toolkit formatting (this skill supplies the recruitment content)
- `innovation-ubc-linkedin`: LinkedIn post drafts
- `innovation-ubc-monthly-newsletter`: the rest of the newsletter around the Venture Founder feature
- `innovation-ubc-venture-announcement`: cohort announcement listing the new ventures
- `innovation-ubc-catering-email`: catering for the in-person info session

## Output defaults

Copy goes in chat unless Oliver asks for a file. Word documents only when he asks (or via the project brief skill). Analysis numbers always come from the scripts or from code run on the data, never from mental arithmetic.

---

# Reference: campaign-playbook.md

The strategy behind the campaign, distilled from the fall 2026 campaign (recruiting the Spring 2027 cohort, C53) and Oliver's case study of it. Read this before planning a new cycle.

## Naming: campaign season vs cohort season

This trips people up, so get it right in every deliverable.

- The **campaign** is named for the season it runs in. The **cohort** is named for the season the program starts.
- Fall 2026 campaign (Sep 1 to Oct 18, 2026) recruited **Venture Founder Spring 2027**, internal code **C53**, program dates Feb 3 to Jun 24, 2027.
- Spring 2026 campaign (Apr 20 to Jun 7, 2026) recruited **Venture Founder Fall 2026**, C52.
- Next known cycle: spring 2027 campaign recruits **Venture Founder Fall 2027**, C54. Asana note: open Tue Apr 6, close Sun May 23, extension to Sun May 30, 2027. Program dates still to confirm with Ryan.
- Public copy always uses "Venture Founder [Season Year]". Internal docs and Asana can use the C number. Never put the C number in public copy.
- The cohort running during the campaign is "the [season year] cohort" (in fall 2026 that was "the fall 2026 cohort").

## Program facts that repeat every cycle

Confirm each one with programs before reuse; these were true in late 2026.

- Innovation UBC's flagship 16-week entrepreneurship program. Free. Runs twice a year, spring and fall.
- Open to UBC students, faculty and staff at UBC Vancouver and UBC Okanagan.
- 16 experiential workshops: customer discovery, value proposition, business model, market sizing, hypothesis testing, go-to-market, financial literacy, team building.
- Weekly online sessions (3.5 hours) plus four in-person sessions. Teams invest 25 to 35 hours outside sessions.
- Access to a network of 250+ mentors and advisors. **Do not say mentors are "matched" or "paired"** (the engagement team asked us to stop).
- About 25 ventures accepted per cohort.
- Application includes a 60-second video pitch (added 2026 to cut weak and AI-written applications; it adds friction).
- Contact on every deliverable: programs@innovation.ubc.ca
- Single source of truth URL: https://innovation.ubc.ca/entrepreneurship-ventures/entrepreneurial-pathways/venture-founder (the program page doubles as the application landing page; a homepage announcement redirects to it).
- Waitlist form (used when applications are closed): https://ubc.ca1.qualtrics.com/jfe/form/SV_4MYAAYqCWNITWhU
- Pathways after the program: HATCH Venture Builder (spin-offs only), Lab2Market, Investor Showcase, funding sources.
- Program goal language from Ryan (late 2026, for eligibility and program pages): "To give founders a structured pathway and a hands-on mentor community to rigorously test their ventures, so they can make informed decisions about whether and how to move forward."

## Objectives (keep these four unless Oliver changes them)

1. **Receive 70 complete applications.** The target is deliberate. With about 25 spots and an extensive evaluation process, more than 70 overloads the program team and makes the cohort too competitive for early founders. Hitting 70 to 80 is success; far above is not the goal.
2. **Increase info session registrations.**
3. **Raise awareness across UBC Vancouver and UBC Okanagan and among priority faculties.** Priority faculties: Applied Science, Science, Sauder School of Business, Medicine.
4. **Tell the stories of Venture Founder participants and alumni.**

Spin-offs (ventures on UBC IP) are the institutional priority. They feed Inventions & Licensing, Sponsored Research and HATCH. Track spin-off applications separately.

## Audiences

Internal marketing plan uses the formal definitions:

1. **UBC Spinoffs:** ventures formed to commercialize IP or technology owned by UBC, typically involving a faculty member, researcher, graduate student, postdoctoral fellow or staff who contributed to the IP.
2. **UBC Student Ventures / UBC Student Companies:** ventures with at least one currently enrolled UBC undergraduate or graduate student as a core founding member who has contributed and expects equity on incorporation.

**All external copy** uses the plain framing instead: "UBC researchers commercializing a discovery and students ready to build a startup", or "researchers bridging the gap from lab to market and students ready to pressure-test their business idea". Oliver confirmed this in Aug 2026.

The eligible pool is small and fixed. An idea alone isn't enough; teams must already be building, or have a venture on UBC IP. A seven-week campaign can't create teams, so the job is reach.

## Timeline pattern

Run `scripts/build_timeline.py` to generate dates. The pattern it encodes:

- **About 6 weeks before open:** confirm open, deadline and extension dates with Ryan. Book alumni spotlight interviews and portrait shoots (photos took 6 to 7 weeks lead time in C53).
- **About 5 weeks before:** email Lynn and Ryan to confirm info session dates.
- **About 2 weeks before:** update the marketing plan and build the Asana project. Write the waitlist email, promo toolkits, recruitment slide and outreach tracker.
- **Week before:** Luma pages, design assets, application form, program page updates, homepage announcement.
- **Open day:** program page live, launch social post, newsletter feature (time the open date to a General Newsletter send if possible; both C53 dates were first-Tuesday sends), waitlist email, digital signage.
- **Day after open:** promo toolkit to communicators and partners, Techcouver submission.
- **Second wave (about a quarter of the way in):** alumni spotlights, mentor post, cohort announcement with a call to action.
- **Three info sessions:** online about day 15, in person (UBC Vancouver) mid-campaign, online four days before the deadline. 12:00 to 12:45 pm worked. The online sessions serve UBC Okanagan.
- **Final week:** newsletter "last week to apply", reminder email to info session registrants and waitlist (deadline minus 3), workshops post "due this Sunday" (deadline minus 2).
- **Advertised deadline:** a Sunday. Advertise it as a hard deadline.
- **Built-in one-week extension:** applicants consistently apply late, so the extension is planned from the start but only announced after the deadline passes (social post, program page update, programs shares with prospects).
- **After:** revert the program page to the waitlist card the next day, update the analytics tracker within a week, measure about 12 days after the extension ends.

Spring campaigns (April to May) overlap UBC exams in late April. Kick-off notes said to avoid students in exams in the last week of April. Investor Showcase in April is a possible kick-off moment.

## Tactics and what each achieved in fall 2026

| Tactic | What it was | Result or note |
|---|---|---|
| Landing page | One program page in place of two 2025 pages; new copy, original photos, testimonials, mentors, info sessions, alumni stories | 2,375 views in campaign vs 555 before; 26.1% of views clicked to the form vs 19.3% in 2025; #1 page after the homepage |
| Info sessions | Three sessions, each with a Luma page | 94 registrations vs 48 for one session in 2025 |
| Email | General + Venture newsletters (6,900 combined) at launch and final week, waitlist email, reminder to registrants | Avg open 41.8% vs 30.0% |
| Social | Four core posts: launch, mentors, workshops, deadline extended | 60 engagements per core post |
| Digital signage | Two slides (apply, what to expect) with QR code, plus each spotlight | Ran on UBC screens and the office screen |
| Campus outreach | Promo toolkit sent individually to 95 communications contacts (UBC-wide 5, UBCV 56, UBCO 15, clubs 4, external 15) | Picked up by UBC Today, UBC Research Digest, UBC Okanagan Exchange |
| Media | Paid Techcouver partnership: launch article and cohort article | The only paid element in the campaign |
| Deadline extension | Built in, announced after the deadline | 20 of 76 applications came in the extension week (vs 43 of 71 late in 2025) |
| Storytelling | Five alumni spotlights, one mentor spotlight, cohort announcement, alumni panel post | 926 engagements per story post, 15x core posts |

Optional, skipped in C53 for capacity: physical posters (100 printed for C52 via Copy Smart), alumni spotlight compilation post.

## Outreach notes

- Start from last cycle's outreach tracker (about 98 units with marketing contacts and engagement/program columns); ask Oliver for it. Reset the status columns each cycle.
- Two toolkit versions: UBC internal (includes SharePoint download links for photos and slides) and external partners (same content, no SharePoint links because non-UBC emails can't open them).
- Send each email individually and address the person by name.
- Also share with the e@UBC team (Vancouver) and Kayla and James (UBCO e@UBC). Log every send in the tracker so nobody double-sends.
- Michelle has sent the toolkit to communicators in the past. Confirm who sends this cycle.
- Kick-off ideas worth revisiting: Innovation UBC staff referrals, tech transfer managers, student clubs and classes, current cohort and recent alumni, HATCH alumni, Lab2Market Validate exit interviews, SBME, mentors.

## Lessons to apply next time

- Stories carry the campaign. Plan the five spotlights first; they also let you post three times as often and re-engage partners by tagging the faculties of featured ventures.
- Get photoshoots done early. Portrait shoots for C53 happened in July for a September launch.
- Tag every unit connected to a featured venture. Founders often reshare their spotlight and their post can outperform ours.
- Add a call to action to anything published during the window, including cohort announcements and the alumni panel post.
- Catering for the in-person session (about $300, Caterdash): ask for food set up and ready at the start time; it arrived too early last time. Lynn arrives about 10 minutes before.
- When the campaign ends, the program page must go back to the waitlist card the next day.
- Spotlights are now a year-round series, so check what is already published before planning new ones.

## Comparable campaigns Oliver has run

Use for credibility in proposals, not in campaign copy.

- UBC Community Engagement: grew applications to the CUES fund by 53%, working alone.
- Lab2Market Fall 2026 Validate Foundations: run at very short notice with core content only, 40% more applications.
