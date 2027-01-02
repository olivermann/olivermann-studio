---
name: innovation-ubc-showcases
description: "Plan, run and promote Innovation UBC's two annual pitch events, the Investor Showcase (spring) and the Venture Showcase (late fall), end to end. Use whenever Oliver works on either showcase or says 'IS27', 'VS27', 'next showcase' or 'the showcase'. Covers the event brief, timeline and Asana project, venture application and evaluation committee, presenter communications, pitch training, playbook (roles, production schedule, checklist, budget), MC script, design briefs, all promotion copy (landing page, Luma, announcement, newsletters, Mailchimp invites, social posts, promo toolkits, Slack, Luma blasts), investor one-pager email, post-event recap story, survey analysis and the post-event report. Trigger on a showcase Asana export, playbook, script, analytics tracker or survey export too."
---

# Innovation UBC showcases

> This is the readable version of the skill: the main SKILL.md followed by the event playbook it points to. Staff names, contact details, budget amounts and internal notes have been removed. The full skill also includes eight more reference files (event facts, timeline and Asana, application and evaluation, presenter management, script, copy library, post-event report, baselines), an Asana import template and four scripts (a timeline builder, a run of show builder, an edition comparison and a survey summary).

Innovation UBC runs two pitch events a year at UBC Robson Square, operated the same way:

- **Investor Showcase** (April): UBC ventures raising Seed to Series A, for an investor-heavy audience.
- **Venture Showcase** (late November or early December): ventures at every stage in three categories (Sneak a Peek, Ones to Watch, Ready to Raise), for the whole UBC innovation community.

Each edition builds on the last one, whichever event it was. The current best version is the **2026 Venture Showcase** (December 1, 2026: 820 registrations including the waitlist, 372 checked in). The 2027 Investor Showcase starts from it, and the 2027 Venture Showcase starts from the 2027 Investor Showcase. Keep that chain going: when an edition ends, fold its improvements back into this skill (see "Close the loop").

## Before anything else

1. **Pin down the edition.** Event (Investor or Venture), year, date, edition number, sponsor, evaluation committee status, and which phase Oliver is in. Ask only for what you can't find in the conversation, memory or the files he shares.
2. **Start from the previous edition's files**, not from scratch. Oliver duplicates the last Asana project and updates the last brief, playbook, script and copy. If he shares files as context, read them before writing, and don't rewrite them until he says what he wants.
3. **Read the reference for the task** (table below). Read `references/event-facts.md` once per conversation: it has the facts, the differences between the two events, the team, vendors and the evaluation committee.

| Task | Read | Tool |
|---|---|---|
| Event brief | `event-facts.md`, `timeline-and-asana.md` | `innovation-ubc-project-brief` skill for the Word file |
| Timeline, milestones, Asana project | `timeline-and-asana.md` | `scripts/build_timeline.py` |
| Venture application, evaluation committee, yes and no emails | `application-and-evaluation.md` | |
| Presenter emails, pitch training, orientation, decks and trivia | `presenter-management.md` | |
| Playbook tabs, staff and volunteer emails, catering, day-of logistics | `playbook.md` | `scripts/run_of_show.py` for the production schedule |
| MC script | `script.md` | `scripts/run_of_show.py` for timings |
| Any promotion copy (web, Luma, email, social, toolkit, Slack) | `copy-library.md` | Channel skills below for formatting |
| Design requests (graphics, banners, brochure, signage, decks, video) | `playbook.md` (Design deliverables) | |
| Recap story, post-event report, survey, results | `post-event-report.md`, `baselines.md` | `scripts/compare_editions.py`, `scripts/survey_summary.py` |
| Lessons, what to change next time | `baselines.md` (Improvement log) | |

## Workflow by phase

Offsets are days from the event (E). The full list is in `timeline-and-asana.md`.

1. **Plan (E-95 to E-70).** Pull the last edition's analytics, confirm the event brief, book the rooms, the AV company and the pitch coach, and confirm the sponsor. Generate the timeline with `build_timeline.py` and update the Asana project.
2. **Applications (E-75 to E-44).** Application document and form, promo toolkit for program leads and entrepreneurs in residence, venture newsletter and social, Luma soft launch and landing page, deadline on a Sunday with a one-week extension.
3. **Evaluation and confirmation (E-44 to E-32).** Book a boardroom, invite shortlisted ventures and evaluators, run the panel, send yes and no emails, thank evaluators, and collect their bios and headshots.
4. **Promotion (E-56 to E-1).** Hard launch in the newsletter, presenting ventures announcement, toolkits to faculties and partners, investor invite, evaluation committee and sponsor posts, pitch training photo post, "who's coming" post and email, ubc.ca homepage, media advisory, Luma reminder, one-pagers to investors.
5. **Production (E-21 to E0).** Pitch training, running order, orientation, decks and trivia, playbook, script, master and pre-show decks, staff instructions, catering, packing, day-of.
6. **After (E+1 to E+16).** Day-after social post, thank-you email to ventures, recap story, newsletter feature, photos and recap materials to ventures, post-mortem, analytics, budget and post-event report. Then clean up and duplicate the Asana project.

## Copy rules for every deliverable

- Canadian spelling. Never use em dashes or double hyphens. Use colons, commas or full stops.
- Event names: "Innovation UBC's 2026 Venture Showcase", "the 2027 Investor Showcase", "the Showcase" on second reference. Hashtags: #2026VentureShowcase, #2027InvestorShowcase. No internal shorthand in public copy (the Slido code is the exception).
- Category names: Sneak a Peek, Ones to Watch, Ready to Raise. Some pieces hyphenate them. Pick one form per piece and keep it consistent.
- Category descriptions: Sneak a Peek "up-and-coming ventures"; Ones to Watch "ventures deep in discovery and commercialization"; Ready to Raise "ventures ready for Seed to Series A funding".
- "UBC ventures" or "UBC companies". Never ventures that "belong to" or are "owned by" Innovation UBC. Don't label companies "UBC spin-off" unless that is the point of the piece.
- UBC affiliation format: Faculty, Department, Campus (UBC Vancouver or UBC Okanagan).
- Team-submitted 10-word summaries and venture descriptions are used as written, edited only for typos.
- Company names: use the names in the presenting ventures announcement everywhere (banners, brochure, slides, social). Watch capitalization such as CheckMark and CemO2.
- Venture count: when a team drops out after the announcement, public copy before the event keeps the announced number. The script, day-after post, recap and report use the number that presented, and the script explains the change once. In 2026, 17 were announced and 16 presented.
- Audience framing: investors, funders, government representatives, industry partners, and the UBC community of students, staff, faculty and alumni.
- Plain, specific writing: no inflated significance, "not just X but Y", reflexive lists of three, "serves as", or stock AI vocabulary. Prefer a real number or a named venture over an adjective.
- Newsletter descriptions: 30 words maximum.
- Reuse approved copy. When something has to be new, write it in the same voice and mark what changed.

## Privacy

Keep founders', volunteers' and evaluators' personal emails and phone numbers out of everything this skill produces unless Oliver supplies them for a specific email. Don't store Zoom links, passcodes, Slido logins or Luma access codes in drafts that will be reused. Use placeholders like [Zoom link] and [access code].

## Close the loop after each edition

After the report is done, offer to update this skill: add the edition's numbers to `baselines.md`, move new lessons into the Improvement log, swap in improved copy, adjust offsets in `build_timeline.py`, and update the committee and team in `event-facts.md`. Deliver the revised skill as a .skill file.

## Hand-offs to other skills (when available)

- `innovation-ubc-project-brief`: event brief Word document and Asana build mechanics
- `innovation-ubc-venture-announcement`: the "Meet the UBC companies" announcement (this skill supplies structure and showcase rules)
- `innovation-ubc-promo-toolkit`: toolkit formatting (this skill supplies the content)
- `innovation-ubc-linkedin`: LinkedIn post drafts
- `innovation-ubc-monthly-newsletter`: the rest of the newsletter around the showcase feature
- `innovation-ubc-catering-email`: staff lunch and dinner, or catering quotes

## Output defaults

Copy goes in chat unless Oliver asks for a file. Word documents only when he asks (the report copy and the event brief are usually Word). Numbers for results always come from the scripts or code run on the data, never mental arithmetic.

---

# Reference: playbook.md

The playbook is an Excel workbook shared with staff, the AV company and volunteers. It runs the day. Duplicate the last one and update each tab. If Oliver asks Claude to build or update it, produce the tab contents in chat (tables) unless he asks for the .xlsx.

## Tabs

1. **Overview:** event details (title, date, time, location); important links (landing page, Luma, project folder, brief, Asana, script, master deck, submitted venture slides, pre-show deck, Slido code, Zoom for the AV company, floor plan, staff Slack channel, analytics tracker); program overview; event staff list (name, role, start time).
2. **Roles and responsibilities:** role, person, equipment, description.
3. **Production schedule:** item, time, duration, speaker, audio, theatre lighting, notes. Setup block, doors block, show blocks. Use `scripts/run_of_show.py` for the show.
4. **Checklist:** item, prepared (checkbox), notes. Organized by station.
5. **Budget:** expense, previous edition, this edition, link to invoice, notes. Keep both showcases side by side.
6. **Presenting ventures:** one row per venture with the application fields. Contact details stay in this internal tab only.

## Roles

| Role | Equipment | What they do |
|---|---|---|
| Event lead | Phone, laptop | Coordinates people, speakers, tech and equipment; keeps everyone in the right place at the right time |
| Registration (lead and helpers) | Laptops | One person at each check-in table, plus a table to the side for swag. The lead roves, checks people in on a phone and handles problems. Helpers send guests to make a name badge and scan QR codes for the brochure |
| Ushers and ambassadors | | Move guests from the foyer into the theatre; answer questions; look after VIPs and potential mentors |
| Social media, merch, floater | Phone, camera | Video clips, interact with posts, draft the day-after post |
| AV coordinator, slides, Slido | Laptop | Contact for the AV company; runs slides from the AV table; keeps Slido active and cleared each session |
| MC and speakers | | Host the show and give opening remarks |
| Speaker managers | | Help ventures from 1:00 pm with their tables, the green room and questions; line up presenters at the tech check and during the show |
| Catering | | Staff and speaker lunch and dinner |
| Extra screens | Laptops | Foyer TV and the stream to the overflow room |
| Photo, video, AV | | Hired AV company |

## Production schedule (setup and doors)

| Time | Item | Notes |
|---|---|---|
| 9:00 am | Event lead and AV company on site | |
| 11:00 am | Tech check: slides and videos (60 min) | AV coordinator and AV company |
| 12:00 pm | Staff and volunteer lunch (60 min) | |
| 1:00 pm | MC dry run (60 min) | AV coordinator, AV company, MC |
| 1:00 pm | Registration and merch tables set up | Registration lead |
| 1:00 pm | Ventures arrive, set up tables | Speaker managers |
| 1:30 pm | Optional headshots | |
| 2:00 pm | Venture tech check (90 min) | Event lead covers where to stand, the mic, the AV team and questions; then each presenter tests the mic and slides |
| 3:30 pm | Group photo of presenters on stage | Schedule it when all teams are there |
| 3:30 pm | Food and bar set up (covered until 4:00); registration opens | |
| 4:00 pm | Doors: networking and venture tables (45 min) | Music in theatre, low lights; pre-show slide loop in the theatre, overflow room and foyer TV |
| 4:45 pm | Move people into the theatre (15 min) | Ushers; countdown on screen |
| 5:00 pm | Show: welcome remarks and first round of pitches | See `run_of_show.py` |
| 6:00 pm | Networking break (20 min) | |
| 6:20 pm | Second round of pitches and People's Choice Award | |
| 7:30 pm | Show ends; networking until 8:00 pm | |

## Checklist

- **Registration:** Luma check-in; staff laptops; check-in tables; power cord; guest badges; speaker badges; markers; banner; photography consent sign and easel; walk-in registration sheet.
- **Merch table:** merchandise; brochures.
- **Foyer:** rolling TV; showcase banner with the team list; photo consent sign and easel.
- **Stage and theatre:** plants; Innovation UBC banner stage left; showcase banner stage right; reserved seating signs.
- **AV table:** two event laptops (overflow stream; foyer TV); laptop with master slides; Slido prizes; show-starting signs; clipboards.
- **Printed signage** (8.5 x 11, in plastic holders): investor one-pagers QR; brochure QR; registration table; register for the event (walk-ins); make a name badge; subscribe to the newsletter.
- **Printed run sheets:** production schedule, staff roles, floor plan, checklist, scripts.
- **Catering:** coffee, food service, drink tickets.
- **Photography:** camera kit, lenses, flash, SD cards, tethering cable.

## Budget categories

Venue rental, house AV, catering, staff and speaker meals, venue setup, AV company, evaluation panel food, event banners, brochure printing, pitch training, Slido. Make the total formula cover every expense row, and total the budget in code before reporting.

## Staff and volunteer emails

**Call for volunteers** (Slack and Teams, about E-22)

> Hi everyone,
>
> We're hosting the [Year] [Event] on [date], and it's one of our biggest events of the year. I hope you can make it! You can register here: [Luma]
>
> We also need a few extra hands on registration, especially during the rush from 3:30 to 5:30 pm. If you can help, reply here or message me directly and I'll send you the details.

**Staff lunch hold**

> Hi all,
>
> This is a calendar hold for the staff lunch on the day of the [Event]. Location: [room]. Time: 12:00 pm. Lunch will be catered for event staff working at the venue during the day. Please confirm your attendance by replying to this invite so we can track headcount.

**Instructions to staff and volunteers** (about E-14)

> Subject: [Year] [Event]: Staff and Volunteer Arrival Times and Day-Of Info
>
> Hi everyone,
>
> Thank you for lending your time and energy to make this event a success. Here's what you need to know.
>
> **Your roles.** For details on your role and the run of show, see the Roles and Production Schedule tabs in the playbook: [link]. Quick overview: Registration (check guests in on Luma, bring your laptop, direct guests to make a name badge and scan QR codes); Ushers and ambassadors (move guests from the foyer into the theatre, greet guests, VIP support); Speaker managers (support ventures from arrival through their presentations); MCs (host and run the program).
>
> **Location.** [Venue, room and address]
>
> **Arrival times.** 11:00 am: MCs (tech rehearsal). 1:00 pm: speaker managers (orient ventures to their tables, line up speakers at the 2:00 tech check). 3:00 pm: all other staff.
>
> **Dress code.** Business professional: blazers, dress pants, blouses, dresses or suits. When in doubt, dress up; we want a polished, cohesive team.
>
> **Meals.** Lunch is at 12:00 pm in [room] for anyone working during the day (confirm on the calendar invite). Dinner for staff is in [room].

**AV company** (about E-7)

> Subject: Innovation UBC's [Year] [Event]: Run of Show, Master Slides, Script and Zoom link
>
> Hi [AV contact],
>
> Sharing the key documents for the [Event]. These are live documents and will keep changing up to the day: production schedule [link]; master slide deck [link]; pre-show and intermission deck [link]; script with cues for slides, lighting and music [link].
>
> For the Zoom stream to the overflow room and the foyer TV, I've included [name], who will set it up and follow up with details.

**Staff Slack channel** (about E-6): one channel for prep, day-of communication and post-mortem notes.

**Staff catering** (about E-7): lunch from the calendar headcount plus the AV crew; dinner for staff and all presenters.

**Photo wish list:** guests checking in; guests at venture tables; networking; each speaker and presenter; the audience; staff team photo; group photo of presenters; branding (showcase, Innovation UBC, sponsor).

## Design deliverables

| Deliverable | Spec | Notes |
|---|---|---|
| Launch package | 1300x600 web; 1080x1080 Luma, newsletter, Instagram; 1200x628 LinkedIn, newsletter; 1080x1350 Instagram | Update the event logo with the year |
| Application graphic | Social and Mailchimp | Photo of the latest Venture Founder cohort |
| Meet the presenting ventures | Web hero, newsletter, 1080x1350 social, plus square or landscape for LinkedIn ads | Grouped by category. Start a template before the lineup is final |
| Meet the evaluation committee | Social | Company on its own line under each name |
| Thank you to our sponsor | 1080x1350 | |
| Attending companies ("who's coming") | Social and email | From the Luma export. Organizations only, no individuals' names |
| Digital signage | 1280x720, 2 slides | Event and QR code to register; ventures slide. Switch the QR code to the announcement once it is live |
| Standing banners x 2 | 33 x 80 retractable | One with the company list under a heading; Innovation UBC logo; QR code to the website |
| Brochure | Saddle-stitched booklet | Ventures in presentation order; agenda; committee; about the event; upcoming events, news and resources; newsletter QR code. Check that numbers match the slide deck |
| Registration signage | 8.5 x 11 | Make a name badge; newsletter QR; investor one-pagers QR; brochure QR; walk-in registration QR |
| Name badges | Adhesive labels | Guests; printed speakers; presenting ventures; photographer; AV crew |
| Venture one-pagers | PDF | Ready to Raise ventures only |
| Intro video | About 2 minutes, 4K | Update stats; testimonials from alumni ventures; licensed music |
| Pre-show and intermission deck | Google Slides loop | Programs, upcoming events, recent news, resources, founder and mentor spotlights |
| Master deck | Google Slides | Linked to each venture's deck; MC headshots; land acknowledgement; impact stats; sponsor; committee; agenda; Slido QR and trivia; People's Choice; thank-you; a spare logo slide and a technical difficulties slide at the end |
| Slido | | Two trivia rounds from venture questions; People's Choice poll |
