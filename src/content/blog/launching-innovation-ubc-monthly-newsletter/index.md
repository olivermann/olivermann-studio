---
title: "Launching a monthly newsletter"
date: 2026-11-27
types: [case-study]
draft: false
featured: true
readingTime: "11 min read"
skillsTags: ["Project Management", "Communications Strategy", "Email Marketing", "|", "Copywriting", "Analytics", "AI", "Asana"]
heroImage: "./hero-launching-innovation-ubc-monthly-newsletter.jpg"
heroImageAlt: "The top of Innovation UBC's October 2026 newsletter, with the Innovation UBC Update banner and a top story about 26 new ventures joining Venture Founder"
excerpt: "Innovation UBC's monthly newsletter is the number one driver of event registrations by far. Behind it: a new strategy and design, a system for collecting and curating content, and a Claude skill that speeds up drafting."
---

<style>
body:has(.wm-fig){overflow-x:clip}
.wm-fig{margin:36px 0;background:#F3F3F3;border:1px solid var(--line);padding:clamp(16px,4vw,40px) clamp(12px,3vw,28px)}
.wm-grid{max-width:980px;margin:0 auto}
.wm-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,380px) minmax(0,1fr);align-items:stretch}
.wm-sec{grid-column:2;background:#fff;padding:18px 22px;border-left:1px solid var(--line);border-right:1px solid var(--line);border-bottom:1px solid var(--line)}
.wm-row:first-child .wm-sec{border-top:1px solid var(--line);border-radius:6px 6px 0 0}
.wm-row:last-child .wm-sec{border-radius:0 0 6px 6px}
.wm-note{align-self:center;position:relative;padding:8px 40px;max-width:300px}
.wm-note.l{grid-column:1;grid-row:1;justify-self:end;text-align:right}
.wm-note.r{grid-column:3;grid-row:1;justify-self:start}
.wm-sec{grid-row:1}
.wm-note b{display:block;font-size:14px;font-weight:700;line-height:1.3;letter-spacing:-.005em;color:var(--text)}
.wm-note span{display:block;margin-top:4px;font-size:12.5px;line-height:1.5;color:var(--muted)}
.wm-note::after{content:"";position:absolute;top:50%;width:30px;height:1px;background:var(--text)}
.wm-note::before{content:"";position:absolute;top:50%;width:5px;height:5px;margin-top:-2px;border-radius:50%;background:var(--text);z-index:1}
.wm-note.l::after{right:0}
.wm-note.l::before{right:-2px}
.wm-note.r::after{left:0}
.wm-note.r::before{left:-2px}
.wm-t{font-size:12px;font-weight:700;letter-spacing:-.005em;margin:0 0 9px;color:var(--text)}
.wm-h{height:10px;width:var(--w,60%);background:#1a1a1a;border-radius:2px}
.wm-l{height:6px;width:var(--w,90%);background:#d9d9d9;border-radius:2px;margin-top:7px}
.wm-img{background:var(--ph);border-radius:3px;height:var(--h,56px)}
.wm-btn{display:inline-block;height:22px;width:76px;background:#111;border-radius:2px}
.wm-btn.o{background:transparent;border:1px solid #111}
.wm-btn.w{background:#fff}
.wm-btn.sm{width:52px;height:16px;margin-top:9px}
.wm-btns{display:flex;gap:10px;margin-top:12px}
.wm-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:10px}
.wm-cols.tight{gap:3px}
.wm-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px}
.wm-card{border:1px solid var(--line);border-radius:3px;padding:10px}
.wm-card .wm-l:first-child{margin-top:0}
.wm-q{display:grid;grid-template-columns:38px minmax(0,1fr);gap:12px;align-items:start}
.wm-av{width:38px;height:38px;border-radius:50%;background:var(--ph)}
.wm-av.c{margin:0 auto 8px}
.wm-person{text-align:center}
.wm-person .wm-h{margin:0 auto}
.wm-li{display:flex;align-items:center;gap:9px;margin-top:9px}
.wm-li i{flex:0 0 6px;height:6px;background:#1a1a1a;border-radius:1px}
.wm-li u{display:block;height:6px;width:var(--w,80%);background:#d9d9d9;border-radius:2px}
.wm-sec.dark{background:#111;border-color:#111}
.wm-sec.dark .wm-t{color:#fff}
.wm-sec.dark .wm-h{background:#fff}
.wm-sec.dark .wm-l{background:#555}
.wm-sec.dark .wm-btn{background:#fff}
.wm-sec.dark .wm-btn.o{background:transparent;border-color:#fff}
.js .wm-row{opacity:0;transform:translateY(10px);transition:opacity .5s ease,transform .5s ease}
.js .wm-row.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.js .wm-row{opacity:1;transform:none;transition:none}}
.wm-box{border-radius:3px;padding:12px 12px 14px;text-align:center}
.wm-box.blue{background:#E4E4E4}
.wm-box.grey{background:var(--ph);text-align:left}
.wm-box.blue .wm-h{margin:0 auto}
.wm-box.blue .wm-btns{justify-content:space-between;padding:0 8%}
.wm-box.blue .wm-btn{width:84px}
.wm-sub{height:8px;width:var(--w,40%);background:#1a1a1a;border-radius:2px;margin-top:14px}
.wm-photo{display:grid;grid-template-columns:96px minmax(0,1fr);gap:0;border:1px solid var(--line);border-radius:3px;overflow:hidden}
.wm-photo .wm-img{height:100%;min-height:92px;border-radius:0}
.wm-photo > div:last-child{padding:12px 14px}
.wm-sq{aspect-ratio:1/1;height:auto}
.wm-tile{border:1px solid var(--line);border-radius:3px;overflow:hidden;padding-bottom:10px}
.wm-tile .wm-img{border-radius:0}
.wm-tile .wm-h,.wm-tile .wm-l,.wm-tile .wm-btn{margin-left:8px}
.wm-tile .wm-l{width:calc(var(--w,90%) - 16px)}
.wm-tile .wm-h{margin-top:9px}
.wm-link{display:block;height:5px;width:56%;border-bottom:1px solid #1a1a1a;margin-top:10px;background:none;margin-left:0}
.wm-col{text-align:center}
.wm-col .wm-h{margin:0 auto}
.wm-col .wm-l{margin-left:auto;margin-right:auto}
.wm-col .wm-link{margin:10px auto 0}
.wm-intro{margin-top:0;margin-bottom:10px}
@media(max-width:760px){.wm-row{grid-template-columns:minmax(0,1fr)}.wm-sec,.wm-note.l,.wm-note.r{grid-column:1;justify-self:stretch}.wm-sec{grid-row:1}.wm-note.l,.wm-note.r{grid-row:2;text-align:left;max-width:none;padding:10px 4px 14px 14px;border-left:2px solid var(--text);margin:0 0 0 4px}.wm-note::before,.wm-note::after{display:none}.wm-row:not(:first-child) .wm-sec{border-top:0}}

.wm-sec.band{background:#F7F7F7;padding:10px 22px}
.wm-sec.band b{display:block;font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--text)}
.wm-sec.band span{display:block;margin-top:2px;font-size:12.5px;color:var(--muted)}
.wm-row.band-row:not(:first-child) .wm-sec{border-top:0}
.wm-banner{height:34px;border-radius:3px;background:#1a1a1a;margin-bottom:10px}
.wm-ev{display:grid;grid-template-columns:44px minmax(0,1fr);gap:12px;align-items:start;margin-top:10px}
.wm-ev .wm-img{height:44px}
.wm-ev .wm-h{height:7px}
.wm-ev .wm-l:first-of-type{margin-top:8px}
/* intake recreation */
.case-study .intake-as .as-grid{grid-template-columns:minmax(0,1fr) 120px}
.case-study .intake-as .as-colhead{padding-left:52px}
.case-study .intake-as .as-task.hl{background:#f4fbfb}
.case-study .intake-as .as-tag{font-size:12px;color:#6d6e6f;white-space:nowrap}
.case-study .intake-as .as-note{padding:10px 20px 14px 52px;font-size:13px;line-height:1.5;color:#6d6e6f;border-bottom:1px solid #edeae9}
.case-study .intake-as .as-task .as-name-cell span{white-space:normal}
@media (max-width:600px){.case-study .intake-as .as-grid{grid-template-columns:minmax(0,1fr) 30px}.case-study .intake-as .as-tag{display:none}}
/* timeline: action on top, date below */
.case-study .tl-7 .tl-day{font-size:14px;line-height:1.3}
.case-study .tl-7 .tl-what{font-size:13px;font-weight:600;color:#1d8d8f;margin-top:6px}
.case-study .tl-7 .tl-steps li.later .tl-what{color:var(--muted)}
/* results colour (same palette as the recruitment post) */
.case-study .chart .bar.lead{background:#41C0C2}
.case-study .chart .bar.c2{background:#C28942}
.case-study .chart .bar.c3{background:#384242}
.case-study table.data td.up::before{color:#1d8d8f}
.case-study .lc .line{stroke:#41C0C2;stroke-width:2.5}
.case-study .lc .dot{fill:#41C0C2}
.case-study .trend[data-series="click"] .lc .line{stroke:#C28942}
.case-study .trend[data-series="click"] .lc .dot{fill:#C28942}
.case-study .lc .avg{stroke:#384242}
.blk{border-top:1px solid var(--line);margin-top:56px;padding-top:44px}
.blk.first{border-top:0;margin-top:0;padding-top:20px}
.case-study h3{font-weight:800;font-size:17px;line-height:1.35;margin:40px 0 10px}
.case-study .blk>h3:first-child{margin-top:0}
</style>

<div class="case-study">

<div class="side-rail">
<nav aria-label="On this page" class="side-nav">
<span class="t-label">Jump to</span>
<a href="#strategy">Strategy</a>
<a href="#process">Process</a>
<a href="#results">Results</a>
</nav>
</div>

Innovation UBC's newsletter is one of its three most significant owned communications channels, alongside its website and social media.

Before I joined Innovation UBC, its newsletter had no regular schedule. Emails went out around event deadlines, with no monthly cadence. The design varied from send to send, and each email was short and featured only Innovation UBC's own content, with little room for partners.

In January 2026, I launched Innovation UBC's monthly newsletter as one of my first deliverables. Each edition brings together upcoming events and programs, original stories, news about UBC ventures and researchers, and opportunities from across the innovation ecosystem, in a five-minute read.

I also built several new processes to improve collaboration and production: a content intake system, a shared drafting workflow supported by a custom Claude skill, an analytics tracking system, and an Asana project to manage each edition from start to finish.

The newsletter now goes out every month with a cohesive design. Compared to 2025, unique opens are up 16% and unique clicks are up 19%. It is the number one driver of event registrations, ahead of the website and social media combined. I also cut its cost by over 50%.

<div class="stats" data-anim="" id="stats">
<div class="stat"><span class="stat-num" data-pre="+" data-suf="%" data-v="16">+16%</span><span class="stat-lab">unique opens per send, compared to 2025</span></div>
<div class="stat"><span class="stat-num" data-pre="+" data-suf="%" data-v="19">+19%</span><span class="stat-lab">unique clicks per send, compared to 2025</span></div>
<div class="stat"><span class="stat-num" data-suf="%" data-v="37">37%</span><span class="stat-lab">of event registrants come from the newsletter</span></div>
<div class="stat"><span class="stat-num" data-suf="%" data-v="51">51%</span><span class="stat-lab">lower Mailchimp costs</span></div>
</div>

<div class="btn-row">
<div class="btn-item"><a class="btn" href="/downloads/innovation-ubc-newsletter-2025-vs-2026.pdf" rel="noopener" target="_blank">See the 2025 and 2026 newsletters side by side <span aria-hidden="true" class="arrow">→</span></a><span class="btn-meta">PDF</span></div>
</div>

<div class="collab">
<span class="t-label">Collaborators</span>
<ul><li>
<div class="who"><strong>Adella Teja</strong><span>Digital Marketing Assistant, Innovation UBC</span></div>
<div>Co-writing, submissions management, analytics, and mailing list management</div>
</li>
<li>
<div class="who"><strong>Jaime Clanachan</strong><span>Communications Specialist (Creative Content), Innovation UBC</span></div>
<div>Design and Mailchimp build</div>
</li>
</ul>
</div>

<nav aria-label="Jump to section" class="jump">
<span class="jump-label">Jump to</span>
<a href="#strategy">Strategy</a>
<a href="#process">Process</a>
<a href="#results">Results</a>
</nav>

## Strategy

<section class="blk first">

### Audiences

I defined three audiences for the newsletter:

- UBC faculty, students and staff interested in Innovation UBC's programs, events and supports.
- Innovation UBC's close-knit community of people involved in its programs: entrepreneurs and venture founders, mentors, and Entrepreneurs in Residence.
- The external ecosystem: investors and funders, government and industry professionals, UBC alumni, and community members who follow Innovation UBC news, stories and events.


</section>

<section class="blk">

### Objectives

I set five objectives for the newsletter:

- Put the month's top priority in front of every reader.
- Drive registrations and applications for Innovation UBC's events and programs.
- Drive traffic to Innovation UBC's original stories, supports and resources.
- Celebrate the impact of UBC ventures and researchers who have come through Innovation UBC's programs and services.
- Contribute to the wider ecosystem and practise reciprocity by sharing community events and opportunities.


</section>

<section class="blk">

### Layout and design

I organized the newsletter into six sections that map to the objectives. The most valuable real estate is at the top, so I reserved sections 1 to 3 for owned content, meaning things Innovation UBC runs, hosts or publishes. Sections 4 to 6 are open to external and ecosystem content.

- Top story: the single most important thing to promote this month, usually a program actively recruiting or a flagship event with registration open.
- Upcoming events and programs
- Stories
- Recent venture and researcher news
- Community events and opportunities
- Resource spotlight

<figure class="fig wide wm-fig" aria-label="Wireframe of the newsletter’s six sections, top to bottom. Sections 1 to 3 are owned content: things Innovation UBC runs, hosts or publishes. Sections 4 to 6 are open to partner and community content. Each section has a note on the objective it serves."><div class="wm-grid">
<div class="wm-row"><div class="wm-sec"><div class="wm-banner"></div><div class="wm-l" style="--w:38%;margin-top:0"></div></div><div class="wm-note r"><b>Header</b><span>The Innovation UBC Update banner sits above the top story</span></div></div>
<div class="wm-row band-row"><div class="wm-sec band"><b>Owned content</b><span>Things Innovation UBC runs, hosts or publishes</span></div></div>
<div class="wm-row"><div class="wm-sec"><p class="wm-t">1. Top story</p><div class="wm-img" style="--h:78px"></div><div class="wm-h" style="--w:70%;margin-top:12px"></div><div class="wm-l" style="--w:92%;margin-top:10px"></div><div class="wm-l" style="--w:80%"></div><span class="wm-btn sm" style="margin-top:12px;width:72px;height:18px"></span></div><div class="wm-note l"><b>Top story</b><span>Objective 1: Put the month’s top priority in front of every reader</span></div></div>
<div class="wm-row"><div class="wm-sec"><p class="wm-t">2. Upcoming events and programs</p><div class="wm-ev"><div class="wm-img"></div><div><div class="wm-h" style="--w:60%"></div><div class="wm-l" style="--w:88%"></div><span class="wm-btn sm" style="margin-top:8px;height:14px"></span></div></div><div class="wm-ev"><div class="wm-img"></div><div><div class="wm-h" style="--w:60%"></div><div class="wm-l" style="--w:88%"></div><span class="wm-btn sm" style="margin-top:8px;height:14px"></span></div></div><div class="wm-ev"><div class="wm-img"></div><div><div class="wm-h" style="--w:60%"></div><div class="wm-l" style="--w:88%"></div><span class="wm-btn sm" style="margin-top:8px;height:14px"></span></div></div></div><div class="wm-note r"><b>Upcoming events and programs</b><span>Objective 2: Drive registrations and applications for events and programs</span></div></div>
<div class="wm-row"><div class="wm-sec"><p class="wm-t">3. Stories</p><div class="wm-two"><div class="wm-tile"><div class="wm-img" style="--h:54px"></div><div class="wm-h" style="--w:72%;height:7px"></div><div class="wm-l" style="--w:88%"></div><span class="wm-link" style="margin-left:8px"></span></div><div class="wm-tile"><div class="wm-img" style="--h:54px"></div><div class="wm-h" style="--w:72%;height:7px"></div><div class="wm-l" style="--w:88%"></div><span class="wm-link" style="margin-left:8px"></span></div></div></div><div class="wm-note l"><b>Stories</b><span>Objective 3: Drive traffic to original stories, supports and resources</span></div></div>
<div class="wm-row band-row"><div class="wm-sec band"><b>Ecosystem content</b><span>Open to partner and community content</span></div></div>
<div class="wm-row"><div class="wm-sec"><p class="wm-t">4. Recent venture and researcher news</p><div class="wm-li"><i></i><u style="--w:88%"></u></div><div class="wm-li"><i></i><u style="--w:80%"></u></div><div class="wm-li"><i></i><u style="--w:84%"></u></div><div class="wm-li"><i></i><u style="--w:72%"></u></div></div><div class="wm-note r"><b>Recent venture and researcher news</b><span>Objective 4: Celebrate the impact of UBC ventures and researchers</span></div></div>
<div class="wm-row"><div class="wm-sec"><p class="wm-t">5. Community events and opportunities</p><div class="wm-sub" style="--w:30%;margin-top:0"></div><div class="wm-li"><i></i><u style="--w:86%"></u></div><div class="wm-li"><i></i><u style="--w:78%"></u></div><div class="wm-li"><i></i><u style="--w:82%"></u></div><div class="wm-sub" style="--w:34%"></div><div class="wm-li"><i></i><u style="--w:84%"></u></div><div class="wm-li"><i></i><u style="--w:74%"></u></div><div class="wm-li"><i></i><u style="--w:80%"></u></div></div><div class="wm-note l"><b>Community events and opportunities</b><span>Objective 5: Contribute to the wider ecosystem and practise reciprocity</span></div></div>
<div class="wm-row"><div class="wm-sec"><p class="wm-t">6. Resource spotlight</p><div class="wm-box grey"><div class="wm-h" style="--w:46%"></div><div class="wm-l" style="--w:84%;margin-top:10px"></div><div class="wm-l" style="--w:70%"></div><span class="wm-btn sm" style="width:64px;height:18px;margin-top:10px"></span></div></div><div class="wm-note r"><b>Resource spotlight</b><span>Objective 3: Drive traffic to supports and resources</span></div></div>
</div></figure>

For the first two editions, in January and February, I was on my own, so I built the design in Mailchimp from scratch. In March, Jaime Clanachan joined Innovation UBC as their designer. Jaime has taken the design much further and continues to improve it with every edition.


</section>

<section class="blk">

### Editorial guidelines

I wrote editorial guidelines so every edition reads the same. This includes things like short paragraphs and active voice, speaking to the reader, making the second sentence of a story an invitation, and specific calls to action.


</section>

<section class="blk">

### Schedule

The newsletter goes out on the first Tuesday of each month. Tuesday mornings had the best engagement for the newsletter I ran at my last job, so I brought that timing with me.


</section>

<section class="blk">

### See examples of recent newsletters

<div class="btn-row">
<div class="btn-item"><a class="btn" href="/downloads/innovation-ubc-newsletter-october-2026.pdf" rel="noopener" target="_blank">View the October 2026 edition <span aria-hidden="true" class="arrow">→</span></a><span class="btn-meta">PDF</span></div>
<div class="btn-item"><a class="btn" href="/downloads/innovation-ubc-newsletter-november-2026.pdf" rel="noopener" target="_blank">View the November 2026 edition <span aria-hidden="true" class="arrow">→</span></a><span class="btn-meta">PDF</span></div>
</div>

Want to see it land in your inbox? [Subscribe to the Innovation UBC newsletter](https://ubc.us7.list-manage.com/subscribe?u=6912f2b3ab92991c5324b89d1&id=fc7f643ce5).


</section>

## Process

As a project, the newsletter takes about a week and a half, from the call for submissions to the send.

<figure class="fig wide">
<div class="tl tl-7" data-anim="">
<p class="tl-note">About a week and a half from the call for submissions to the send. Analytics are pulled a week later.</p>
<div class="tl-bracket b1"><span>About a week and a half</span></div>
<div class="tl-bracket b2"><span>A week later</span></div>
<div class="tl-row">
<div aria-hidden="true" class="tl-track solid"></div>
<div aria-hidden="true" class="tl-track dash"></div>
<ol class="tl-steps">
<li style="--d:0s"><span class="tl-dot"></span><span class="tl-day">Call for submissions</span><span class="tl-what">Day 1</span></li>
<li style="--d:.27s"><span class="tl-dot"></span><span class="tl-day">Outline created</span><span class="tl-what">Day 5</span></li>
<li style="--d:.54s"><span class="tl-dot"></span><span class="tl-day">Copy drafted</span><span class="tl-what">Day 6</span></li>
<li style="--d:.81s"><span class="tl-dot"></span><span class="tl-day">Manager review</span><span class="tl-what">Day 7</span></li>
<li style="--d:1.08s"><span class="tl-dot"></span><span class="tl-day">Mailchimp build and review</span><span class="tl-what">Day 8</span></li>
<li class="send" style="--d:1.4s"><span class="tl-dot"></span><span class="tl-day">Send (Tuesday)</span><span class="tl-what">Day 9</span></li>
<li class="later" style="--d:2.05s"><span class="tl-dot"></span><span class="tl-day">Analytics pulled</span><span class="tl-what">Day 15</span></li>
</ol>
</div>
</div>
</figure>

<section class="blk first">

### Collecting submissions

Content for each edition comes from three places:

- **Innovation UBC's content pipeline.** The marketing team schedules its next batch of original stories to publish before the newsletter goes out, so they're ready to feature.
- **Key stakeholders.** About a week and a half before send day, I email them directly and ask for submissions.
- **Ecosystem partners.** Partners submit events and opportunities to promote throughout the month.

<details class="accordion">
<summary>View the call for submissions email <span aria-hidden="true" class="plus"></span></summary>
<div class="code-block">
<div class="code-bar"><span class="code-label">Email template</span><button class="copy-btn" type="button">Copy</button></div>
<pre>Subject: Content for the next newsletter&#10;&#10;Hi [Name],&#10;&#10;I'm putting together the next edition of the [organization] newsletter. The expected publish date is [insert date]. Are there any events, programs or opportunities you'd like me to include?&#10;&#10;You can see the last edition here: [insert link]&#10;&#10;If you have content to feature in the "upcoming events and programs" or "stories" sections, I'll need:&#10;&#10;- URL to details&#10;- Image&#10;&#10;If your content is for the "community events and opportunities" section, I'll just need the URL to details.&#10;&#10;Please let me know by [date] if you'd like anything included.&#10;&#10;Thanks,</pre>
</div>
</details>


</section>

<section class="blk">

### Managing submissions in Asana

For each submission, I track the following information, which gives me a head start on drafting.

<div class="table-wrap">
<table class="fields">
<caption><span class="t-label">Fields for each submission</span></caption>
<tbody>
<tr><th scope="row">Title</th><td>Name of the event, program, story or opportunity</td></tr>
<tr><th scope="row">URL</th><td>Link to the details page</td></tr>
<tr><th scope="row">Key date</th><td>Application deadline or event date</td></tr>
<tr><th scope="row">Source</th><td>Who submitted it</td></tr>
<tr><th scope="row">Proposed section</th><td>Which of the six sections it belongs in</td></tr>
<tr><th scope="row">Notes</th><td>Anything to remember when drafting</td></tr>
</tbody>
</table>
</div>

I built a Content Intake project in Asana for this process, and we use it to assign content to all of our channels. Anyone can forward a submission, such as a partner's event, by email straight into the project. The submission is then reviewed by Adella Teja, Innovation UBC's Digital Marketing Assistant. Adella pulls the key details and assigns it to the channels that will promote it: the website, social media, the newsletter, Slack or digital signage. Each channel gets an automatic task with all the relevant details.

<figure class="fig wide">
<figcaption class="top">A recreation of one submission in the Content Intake project in Asana. Open each section and try checking a task off.</figcaption>
<div aria-label="Recreation of the Content Intake project in Asana, with one submission and the five channel tasks created from it" class="asana intake-as" role="group">
<div class="as-top"><span class="as-icon"><svg fill="none" stroke="#fff" stroke-linecap="round" stroke-width="1.8" viewbox="0 0 16 16"><path d="M5 4h8M5 8h8M5 12h8"></path><circle cx="2.2" cy="4" fill="#fff" r=".6"></circle><circle cx="2.2" cy="8" fill="#fff" r=".6"></circle><circle cx="2.2" cy="12" fill="#fff" r=".6"></circle></svg></span><span class="as-name">Content Intake</span><span class="as-chev">▾</span><div class="as-right"><div class="as-stack"><span class="av a">A</span><span class="av o">O</span></div><span class="as-share">Share</span></div></div>
<div class="as-tabs"><span>Overview</span><span class="on">List</span><span>Board</span><span>Timeline</span><span>Calendar</span><span>Workflow</span><span>Files</span></div>
<div class="as-tool"><span class="as-add">+ Add task</span><span class="as-opts"><span>Filter</span><span>Sort</span><span>Group</span><span>Options</span></span></div>
<div class="as-grid as-colhead"><span>Name</span><span class="h-assignee">Assignee</span></div>
<div class="as-section"><button aria-expanded="true" class="as-sec"><span class="caret"></span>Submission</button><div class="as-rows">
<div class="as-grid as-task done"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Entrepreneurship workshop for early-stage founders</span></div><div class="as-who"><span class="av a">A</span><span class="nm">Adella</span></div></div>
<div class="as-note">Forwarded by email. Key details pulled out: title, link, key date, source, proposed newsletter section and notes.</div>
</div></div>
<div class="as-section"><button aria-expanded="true" class="as-sec"><span class="caret"></span>Assigned to each channel</button><div class="as-rows">
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Website: Entrepreneurship workshop for early-stage founders</span></div><span class="as-tag">Automatic task</span></div>
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Social media: Entrepreneurship workshop for early-stage founders</span></div><span class="as-tag">Automatic task</span></div>
<div class="as-grid as-task hl"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Newsletter: Entrepreneurship workshop for early-stage founders</span></div><div class="as-who"><span class="av o">O</span><span class="nm">Oliver</span></div></div>
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Slack: Entrepreneurship workshop for early-stage founders</span></div><span class="as-tag">Automatic task</span></div>
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Digital signage: Entrepreneurship workshop for early-stage founders</span></div><span class="as-tag">Automatic task</span></div>
</div></div>
<div class="as-foot"></div>
</div>
</figure>


</section>

<section class="blk">

### Drafting collaboratively, with a Claude skill

Drafting is now collaborative, built around a shared Word document and a custom Claude skill that speeds up the work and keeps every edition consistent.

#### Outline and writing

I start by creating an outline that maps each submission to its section and sets the order. The copy for the whole newsletter is then drafted in a Word document, which makes it easy to share for review and to add late content as it comes in.

I co-write the newsletter with Adella. I write the top story, upcoming events and programs, stories, and resource spotlight (sections 1, 2, 3 and 6). Adella drafts recent venture and researcher news and community events and opportunities (sections 4 and 5).

#### Speeding up the process with a custom Claude skill

I built a set of written instructions that Claude loads whenever I start a newsletter. It holds all the context for the newsletter, from the six-section structure to the editorial guidelines and my preferred writing style, so I never have to explain it from scratch.

For each submission, I give Claude the URL and the section it belongs in. Claude reads the page, pulls the details and drafts the copy. Everything Claude creates is reviewed and edited by me. Once I approve, I copy it to the Word doc and move to the next item.

I share the skill with Adella so our content stays consistent. I also update it after every edition so it keeps improving.

<div class="btn-row">
<div class="btn-item"><a class="btn" href="/downloads/innovation-ubc-newsletter-skill.md" rel="noopener" target="_blank">
<svg aria-hidden="true" class="spark" fill="currentColor" viewbox="0 0 24 24"><path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z"></path></svg>
View the Claude skill (.md) <span aria-hidden="true" class="arrow">→</span>
</a><span class="btn-meta">Markdown (.md) file</span></div>
</div>

#### Review

Once the draft is complete, it goes to my manager for review. Because it's in a Word document, reviewers can leave comments and suggest edits, which I can quickly approve or address.

Once the draft is approved, I hand the Word document to Jaime, who builds it in Mailchimp. When it's built, I do a final review and schedule the newsletter.


</section>

<section class="blk">

### Tracking results

After each send, Adella logs the results in our master analytics spreadsheet, which I created to track data across all of our channels. It takes a minute and it builds a record we can learn from.

<details class="accordion">
<summary>View the analytics spreadsheet columns <span aria-hidden="true" class="plus"></span></summary>
<div class="table-wrap" style="margin-top:18px">
<table class="fields">
<tbody>
<tr><th scope="row">Send date</th><td>Date the newsletter went out</td></tr>
<tr><th scope="row">List</th><td>Which list it was sent to</td></tr>
<tr><th scope="row">Subject line</th><td>The subject line that was sent</td></tr>
<tr><th scope="row">Newsletter link</th><td>Link to view the newsletter</td></tr>
<tr><th scope="row">Recipients</th><td>Number of contacts it was sent to</td></tr>
<tr><th scope="row">Open rate</th><td>Percentage who opened</td></tr>
<tr><th scope="row">Click rate</th><td>Percentage who clicked</td></tr>
<tr><th scope="row">Most clicked item</th><td>The link with the most clicks</td></tr>
<tr><th scope="row">Second most clicked</th><td>The link with the second most clicks</td></tr>
<tr><th scope="row">Third most clicked</th><td>The link with the third most clicks</td></tr>
</tbody>
</table>
</div>
</details>

The results then feed into the monthly marketing report Adella builds. It goes to the marketing team, key stakeholders and Innovation UBC's executive team.

![Marketing report slide for the October newsletter: 6,397 recipients, 38.1% open rate, 4.9% click rate, with a summary and the top three link clicks](./marketing-report-newsletter-slide.jpg)

<p class="caption">The newsletter slide from the October 2026 marketing report.</p>


</section>

<section class="blk">

### Running the project in Asana

I built an Asana project that manages the whole process, from the first call for content to the analytics after the send. It has a section for each stage, and every task has an owner and a due date, so everyone can see who is doing what and what comes next.

<figure class="fig wide">
<figcaption class="top">A recreation of the newsletter project in Asana. Try checking off a task or collapsing a section.</figcaption>
<div aria-label="Recreation of the newsletter project in Asana" class="asana" role="group">
<div class="as-top">
<span class="as-icon"><svg fill="none" stroke="#fff" stroke-linecap="round" stroke-width="1.8" viewbox="0 0 16 16"><path d="M5 4h8M5 8h8M5 12h8"></path><circle cx="2.2" cy="4" fill="#fff" r=".6"></circle><circle cx="2.2" cy="8" fill="#fff" r=".6"></circle><circle cx="2.2" cy="12" fill="#fff" r=".6"></circle></svg></span>
<span class="as-name">Monthly newsletter</span><span class="as-chev">▾</span>
<div class="as-right">
<div class="as-stack"><span class="av o">O</span><span class="av a">A</span><span class="av j">J</span><span class="av m">M</span></div>
<span class="as-share">Share</span>
</div>
</div>
<div class="as-tabs"><span>Overview</span><span class="on">List</span><span>Board</span><span>Timeline</span><span>Calendar</span><span>Workflow</span><span>Files</span></div>
<div class="as-tool"><span class="as-add">+ Add task</span><span class="as-opts"><span>Filter</span><span>Sort</span><span>Group</span><span>Options</span></span></div>
<div class="as-grid as-colhead"><span>Name</span><span class="h-assignee">Assignee</span><span>Due date</span></div>
<div class="as-section">
<button aria-expanded="true" class="as-sec"><span class="caret"></span>Planning</button>
<div class="as-rows">
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Confirm newsletter send date</span></div><div class="as-who"><span class="av o">O</span><span class="nm">Oliver</span></div><span class="as-due">Day 1</span></div>
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Send content call to stakeholders</span></div><div class="as-who"><span class="av o">O</span><span class="nm">Oliver</span></div><span class="as-due">Day 1</span></div>
</div>
</div>
<div class="as-section">
<button aria-expanded="true" class="as-sec"><span class="caret"></span>Drafting</button>
<div class="as-rows">
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Create newsletter outline</span></div><div class="as-who"><span class="av o">O</span><span class="nm">Oliver</span></div><span class="as-due">Day 5</span></div>
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Draft newsletter copy</span></div><div class="as-who"><span class="av o">O</span><span class="nm">Oliver</span></div><span class="as-due">Day 6</span></div>
<div class="as-grid as-task sub"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Top story</span></div><span></span><span></span></div>
<div class="as-grid as-task sub"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Upcoming events and programs</span></div><span></span><span></span></div>
<div class="as-grid as-task sub"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Stories</span></div><span></span><span></span></div>
<div class="as-grid as-task sub"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Resource spotlight</span></div><span></span><span></span></div>
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Draft community and venture content</span></div><div class="as-who"><span class="av a">A</span><span class="nm">Adella</span></div><span class="as-due">Day 6</span></div>
<div class="as-grid as-task sub"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Recent venture and researcher news</span></div><span></span><span></span></div>
<div class="as-grid as-task sub"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Community events and opportunities</span></div><span></span><span></span></div>
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Review newsletter copy</span></div><div class="as-who"><span class="av m">M</span><span class="nm">Manager</span></div><span class="as-due">Day 7</span></div>
</div>
</div>
<div class="as-section">
<button aria-expanded="true" class="as-sec"><span class="caret"></span>Mailchimp: build newsletter</button>
<div class="as-rows">
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Build newsletter in Mailchimp</span></div><div class="as-who"><span class="av j">J</span><span class="nm">Jaime</span></div><span class="as-due">Day 8</span></div>
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Review Mailchimp build</span></div><div class="as-who"><span class="av o">O</span><span class="nm">Oliver</span></div><span class="as-due">Day 8</span></div>
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Publish or schedule newsletter</span></div><div class="as-who"><span class="av o">O</span><span class="nm">Oliver</span></div><span class="as-due">Day 9</span></div>
</div>
</div>
<div class="as-section">
<button aria-expanded="true" class="as-sec"><span class="caret"></span>Analytics and measurement</button>
<div class="as-rows">
<div class="as-grid as-task"><div class="as-name-cell"><button aria-label="Mark complete" class="as-check"><svg viewbox="0 0 10 10"><path d="M2 5.2l2 2 4-4.4" fill="none" stroke="#58a182" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"></path></svg></button><span>Pull newsletter analytics</span></div><div class="as-who"><span class="av a">A</span><span class="nm">Adella</span></div><span class="as-due">Day 15</span></div>
</div>
</div>
<div class="as-foot"></div>
</div>
</figure>

Asana makes it easy to collaborate across the team and give feedback. Because the project structure is the same every month, the project is easy to replicate, and I can keep building on it from one newsletter to the next.


</section>

## Results

<section class="blk first">

### Engagement rose on every measure and continues to grow

The average open rate rose from 28.7% to 33.9%, and six of the 11 editions in 2026 beat the best open rate of 2025. November's beat it by more than six points.

<div class="table-wrap">
<div class="table-scroll">
<table class="data">
<caption><span class="t-label">Newsletter engagement</span><span class="t-title">2025 compared to 2026</span></caption>
<thead>
<tr><th scope="col">Measure</th><th scope="col">2025</th><th scope="col">2026 (Jan to Nov)</th><th scope="col">Change</th></tr>
</thead>
<tbody>
<tr><th scope="row">Average open rate</th><td>28.7%</td><td>33.9%</td><td class="up">+5.2 points</td></tr>
<tr><th scope="row">Average click rate</th><td>3.2%</td><td>3.9%</td><td class="up">+0.7 points</td></tr>
<tr><th scope="row">Average unique opens per send</th><td>2,177</td><td>2,515</td><td class="up">+16%</td></tr>
<tr><th scope="row">Average unique clicks per send</th><td>246</td><td>292</td><td class="up">+19%</td></tr>
<tr><th scope="row">Best open rate</th><td>33.5% <span class="sub">(Oct)</span></td><td>39.6% <span class="sub">(Nov)</span></td><td class="up">+6.1 points</td></tr>
</tbody>
</table>
</div>
</div>

Open rates trended up through the year, from 29.9% in January to 39.6% in November, and every edition since August has been above 36%. Click rates followed, from 3.0% in January to 5.7% in November.

<figure class="fig">
<div class="trends" data-anim="" id="trends">
<div class="trend" data-series="open"><div class="chart-head"><span class="t-label">Newsletter, 2026</span><span class="t-title">Open rate by month</span></div><div class="lc"></div></div>
<div class="trend" data-series="click"><div class="chart-head"><span class="t-label">Newsletter, 2026</span><span class="t-title">Click rate by month</span></div><div class="lc"></div></div>
</div>
</figure>


</section>

<section class="blk">

### Delivering on its objectives: the number one driver of event registrations

When I looked at Innovation UBC's latest 2026 event data, the newsletter was the number one source of registrants. Second place wasn't even close. 37% of event registrants come from Innovation UBC's newsletter, 2x as much as the website, and 2.7x as much as social media. Equally interesting, this held true across all audiences: faculty, students, investors, industry. The newsletter was the top driver of event registrations for everyone.

<figure class="fig">
<div class="chart" data-anim="" id="chart">
<div class="chart-head"><span class="t-label">Event registrations, 2026</span><span class="t-title">Where event registrants heard about the event</span></div>
<div class="bars">
<span class="bar-label lead">Email newsletter</span>
<div class="track"><div class="bar lead" style="--w:73.4%;--d:0s"></div><span class="bar-val lead" data-v="36.7" style="--d:0s">36.7%</span></div>
<span class="bar-label">Innovation UBC website</span>
<div class="track"><div class="bar c2" style="--w:36.8%;--d:.2s"></div><span class="bar-val" data-v="18.4" style="--d:.2s">18.4%</span></div>
<span class="bar-label">Social media</span>
<div class="track"><div class="bar c3" style="--w:27.6%;--d:.4s"></div><span class="bar-val" data-v="13.8" style="--d:.4s">13.8%</span></div>
</div>
<div class="bars axis-wrap" style="row-gap:0">
<div></div>
<div class="axis"><span style="left:0">0%</span><span style="left:20%">10%</span><span style="left:40%">20%</span><span style="left:60%">30%</span><span style="left:80%">40%</span><span style="left:100%">50%</span></div>
</div>
</div>
</figure>

The newsletter also delivers on the other objectives I set. It puts the month's top priority in front of every reader. The top story consistently draws over 100 clicks. In October, it got 140 clicks. In November, it got 254.

It also contributes to the wider ecosystem. Each edition carries 10+ community events and 10+ opportunities from partners, which makes it one of Innovation UBC's most valuable channels for reciprocity. Partners are more willing to share Innovation UBC's content when it shares theirs.


</section>

<section class="blk">

### Cutting costs by over 50%

Mailchimp charges by the number of contacts across all of its lists, so the size of a mailing list affects cost as well as results. When I joined Innovation UBC, I inherited more than a dozen mailing lists, most of them inactive. Mailchimp was still charging for all of them. I cleaned them up in two phases with Adella.

**Phase one:** We merged as many lists as we could into one and removed duplicate emails. For everyone else, we sent a one-time re-invite, and anyone who didn't opt back in was retired. The list ended this phase at just over 8,000 contacts, and that brought Innovation UBC's Mailchimp costs down by 51%.

**Phase two:** Open and click rates were still lower than I wanted, so I took a closer look. About 2,000 contacts hadn't opened an email in 12 months. I segmented them out, and the list dropped to 6,342. As expected, unique opens barely moved, while open and click rates climbed. The next step is to remove the non-openers from Mailchimp entirely, which should lower costs again.

<div class="table-wrap">
<div class="table-scroll">
<table class="data">
<caption><span class="t-label">Mailing list cleanup</span><span class="t-title">Results by phase</span></caption>
<thead>
<tr><td></td><th scope="col">2025</th><th scope="col">Phase one cleanup</th><th scope="col">Phase two cleanup</th></tr>
</thead>
<tbody>
<tr><th scope="row">Average list size</th><td>7,580</td><td>8,106</td><td>6,440</td></tr>
<tr><th scope="row">Open rate</th><td>28.7%</td><td>31.4%</td><td>38.3%</td></tr>
<tr><th scope="row">Click rate</th><td>3.2%</td><td>3.6%</td><td>4.5%</td></tr>
<tr><th scope="row">Unique opens per send</th><td>about 2,180</td><td>about 2,550</td><td>about 2,460</td></tr>
</tbody>
</table>
</div>
</div>


</section>

## Conclusion

Innovation UBC now has a monthly newsletter. Over the last 11 months, there have been 11 newsletters. I also write a tailored Venture newsletter for current and alumni ventures in Innovation UBC's programs. It has grown from 190 to 429 recipients, with a 45% average open rate and a 5.8% average click rate.

I've been writing newsletters for 15 years, and this is a system I know works. At UBC Community Engagement, my previous role, I also launched their monthly newsletter and grew its mailing list from 0 to more than 2,000 subscribers. That newsletter had a 49% average open rate and a 9% average click rate. I bring the system with me from team to team and keep improving it.

If your unit is starting a newsletter or giving one a reset, I'd love to talk.

<div class="btn-row cta">
<div class="btn-item"><a class="btn" href="mailto:hello@olivermann.studio?subject=Starting%20a%20newsletter">Get in touch <span aria-hidden="true" class="arrow">→</span></a><span class="btn-meta">hello@olivermann.studio</span></div>
</div>

</div>

<script>
(function(){
var rows=[].slice.call(document.querySelectorAll('.wm-row'));
if(!('IntersectionObserver' in window)){rows.forEach(function(r){r.classList.add('in')})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
rows.forEach(function(r){io.observe(r)});}
})();
</script>
