export const sections = [
  {
    id: 'section-1',
    number: '01',
    pathway: 'Start here',
    title: 'What is research?',
    deck: 'What research is, why it matters and how to develop your own research question.',
    source: 'heading1and2.pdf',
    blocks: [
      { type: 'cardGrid', title: 'What is research and why does it matter?', description: 'Research helps us answer questions and make decisions based on evidence.', cards: [
        { title: 'Ask a question', text: 'Think about something you want to understand.' },
        { title: 'Gather information', text: 'Speak to people, carry out surveys or read existing studies.' },
        { title: 'Learn from it', text: 'Look at the findings and see what they tell you.' },
      ] },
      { type: 'callout', title: 'For example', text: 'If people struggle to get GP appointments, research can help us understand why and what could improve access.', link: { label: 'Further reading: NIHR – What is health and care research?', url: 'https://bepartofresearch.nihr.ac.uk/what-is-health-and-care-research/' } },
      { type: 'cardGrid', title: 'Why research matters to communities', description: 'Research can help us make better decisions and find solutions to everyday problems.', cards: [
        { title: 'Better care', text: 'Find out which services or treatments work and where they could improve.' },
        { title: 'Fairer access', text: 'Identify barriers linked to income, transport, housing, language or disability.' },
        { title: 'Informed choices', text: 'Use evidence to challenge misinformation and understand health decisions.' },
      ] },
      { type: 'callout', title: 'Example from the community', text: 'If transport stops people attending GP appointments, research can explore the problem and help services respond.', link: { label: 'Source: WHO – Social determinants of health', url: 'https://www.who.int/news-room/fact-sheets/detail/social-determinants-of-health' } },
      { type: 'cardGrid', title: 'Different ways to carry out research', description: 'The approach depends on what you want to find out.', cards: [
        { title: 'Quantitative', text: 'Looks at numbers, such as how many people experience a problem.' },
        { title: 'Qualitative', text: "Explores people's experiences, often through interviews or discussions." },
        { title: 'Mixed methods', text: "Combines numbers and people's experiences." },
        { title: 'Observational', text: 'Observes what happens without assigning a treatment.' },
        { title: 'Experimental', text: 'Tests a change or treatment to see what difference it makes.' },
        { title: 'Systematic review', text: 'Brings together existing studies using a planned method.' },
      ] },
      { type: 'inlineLink', text: 'Sources: [NIHR](https://bepartofresearch.nihr.ac.uk/what-is-health-and-care-research/) and [Cochrane – What are systematic reviews?](https://www.cochrane.org/evidence/what-are-systematic-reviews)' },
      { type: 'cardGrid', title: 'How can communities get involved?', description: 'You do not need to be a researcher to contribute.', cards: [
        { title: 'Public involvement', text: 'Help shape what researchers study and how they carry out their research.' },
        { title: 'Public engagement', text: 'Learn about research, discuss findings and share ideas with researchers.' },
        { title: 'Participation', text: 'Choose to take part in a study, for example by completing a survey or attending an interview.' },
      ] },
      { type: 'callout', title: 'Taking part is your choice', text: 'You should receive clear information about the study, have the chance to ask questions and decide whether to take part.', link: { label: 'Find opportunities: NIHR Be Part of Research', url: 'https://bepartofresearch.nihr.ac.uk/' } },
    ],
    references: [],
  },
  {
    id: 'section-2',
    number: '02',
    pathway: 'Shape your question',
    title: 'What is your question?',
    deck: 'Has it been answered, and what makes yours different?',
    source: 'heading1and2.pdf',
    blocks: [
      { type: 'questionFlow', title: 'What is your question?', description: 'Has it been answered, and what makes yours different?', questions: [
        { label: 'Broad topic', text: 'Exercise and mental health' },
        { label: 'Initial question', text: 'Does walking improve mental wellbeing?' },
        { label: 'Focused question', text: 'What barriers prevent older adults in disadvantaged communities from joining walking groups?' },
      ], note: 'A good question is clear, specific, relevant, realistic and does not assume the answer.' },
      { type: 'steps', title: 'Has your question already been answered?', description: 'Start by looking at what researchers have already found.', steps: [
        { title: 'Write your question', text: 'Be clear about what you want to find out.' },
        { title: 'Choose your keywords', text: 'Use the main words, such as walking and mental health.' },
        { title: 'Search for evidence', text: 'Try a research website. Add a group, such as older adults, to narrow the search.' },
        { title: 'Read and compare', text: 'Start with the title and summary. Look for similar studies and differences in findings.' },
      ] },
      { type: 'callout', title: 'Try this search: walking AND mental health', text: 'Use AND to combine ideas and OR for alternatives, such as depression OR anxiety.', link: { label: 'Source: PubMed user guide', url: 'https://pubmed.ncbi.nlm.nih.gov/help/' } },
      { type: 'resourceGroups', title: 'Where to look for reliable information', description: 'These websites are useful starting points for health and care research.', groups: [
        { title: 'Clear summaries and evidence', resources: [
          { label: 'NHS', text: 'Health information for the public', url: 'https://www.nhs.uk/' },
          { label: 'NIHR Evidence', text: 'Plain-language research summaries', url: 'https://evidence.nihr.ac.uk/' },
          { label: 'Cochrane', text: 'Reviews of research evidence', url: 'https://www.cochrane.org/evidence' },
          { label: 'WHO', text: 'Global health information and reports', url: 'https://www.who.int/' },
        ] },
        { title: 'Original research papers', resources: [
          { label: 'PubMed', text: 'Medical and health research papers', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
          { label: 'Google Scholar', text: 'Research across many subjects', url: 'https://scholar.google.com/' },
        ] },
      ], note: 'Search engines do not guarantee quality. Some papers cost money to access; look for free full text or a plain-language summary.', instruction: 'Select any website name to visit it.' },
      { type: 'researchExample', title: 'A real research example', description: 'Does walking improve adult mental health?', statistics: [
        { value: '75', label: 'randomised trials' },
        { value: '8,636', label: 'participants' },
      ], findings: [
        { title: 'What did researchers find?', text: 'On average, walking reduced depression and anxiety symptoms compared with inactive groups.' },
        { title: 'What are the limitations?', text: 'Results varied, with no clear advantage over active comparison groups.' },
        { title: 'What could we ask next?', text: 'What stops older adults in disadvantaged communities from joining walking groups? Check whether this has already been studied.' },
      ], link: { label: 'Xu et al. (2024), systematic review · Read the research', url: 'https://doi.org/10.2196/48355' } },
      { type: 'cardGrid', title: 'What makes your research different?', description: 'A new study does not always need a completely new topic.', cards: [
        { title: 'Different people', text: 'Explore a group whose experiences may have been overlooked.' },
        { title: 'Different place', text: 'Look at a particular community or local service.' },
        { title: 'Different perspective', text: 'Ask a new question about the same issue.' },
        { title: 'Different approach', text: 'Use a different method or check whether earlier findings still apply.' },
      ] },
      { type: 'callout', title: 'Example: GP access', text: 'What difficulties do people with limited English experience when booking GP appointments? Check existing research before claiming a gap.' },
      { type: 'promptGrid', title: 'Can I trust what I find?', description: 'Before using a source, ask yourself these questions.', prompts: [
        { title: 'Who wrote it?', text: 'Are the authors or organisation credible?' },
        { title: 'When was it published?', text: 'Is the information still relevant?' },
        { title: 'How was it researched?', text: 'Are the methods and limitations explained?' },
        { title: 'Who took part?', text: 'Do the participants reflect the people you are interested in?' },
        { title: 'Who funded it?', text: 'Could an interest influence the findings?' },
        { title: 'What do other studies say?', text: 'Do other reliable sources report similar findings?' },
      ], note: 'Peer review helps, but does not guarantee a study is correct. Be cautious of claims that sound too good to be true.' },
      { type: 'definitions', title: 'Common words you’ll see', description: 'Research papers often use unfamiliar terms. Here is what they mean.', terms: [
        { term: 'Abstract', definition: 'A short summary of the study.' },
        { term: 'Participants', definition: 'People who take part in the study.' },
        { term: 'Methods', definition: 'How the research was carried out.' },
        { term: 'Results', definition: 'What the researchers found.' },
        { term: 'Conclusion', definition: 'What the researchers think the findings mean.' },
        { term: 'Bias', definition: 'Something that may unfairly influence the results.' },
        { term: 'Research gap', definition: 'A question or issue that has not been fully explored.' },
      ] },
      { type: 'steps', title: 'Have a go', description: 'Try these steps with an issue that matters to you or your community.', steps: [
        { title: 'Ask a question', text: 'What would you like to understand or improve?' },
        { title: 'Find evidence', text: 'Search for existing research using one of the websites.' },
        { title: 'Check the evidence', text: 'What has already been found? Can you trust it?' },
        { title: 'Refine your question', text: 'What is still unclear? What could you explore differently?' },
      ] },
      { type: 'linkPanel', title: 'Ready to get started?', links: [
        { label: 'NIHR Evidence', url: 'https://evidence.nihr.ac.uk/' },
        { label: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/' },
        { label: 'Be Part of Research', url: 'https://bepartofresearch.nihr.ac.uk/' },
      ] },
    ],
    references: [],
  },
  {
    id: 'section-3',
    number: '03',
    pathway: 'Test your idea',
    title: 'Make your idea testable',
    deck: 'Turn the question your community cares about into an idea that can be explored.',
    source: 'heading3and4.pdf',
    content: `## Turning a question into a testable idea

A research question can come from many different places, most importantly from you and your community. If you have found a problem or noticed a new pattern that has not been previously researched, you’ve got an opportunity to start your own research project.

The first step to research is creating a hypothesis from your research question. A hypothesis is a statement that predicts the outcome of your research based on existing knowledge or assumptions. This hypothesis is what should be tested by doing an experiment or data collection.

## How do you make your research testable?

When writing your hypothesis you must choose your independent and dependent variables. An independent variable is what you change in an experiment and your dependent variable is the measurable outcome.

For example, in a study I designed measuring plant growth: my independent variable would be the amount of light the seeds get; and the dependent variable would be the stem length in centimeters.

Experimental research proves cause and effect by changing an independent variable and measuring the different outcomes. But correlational research observes naturally occurring independent variables to spot patterns but DON'T prove cause and effect.

A correlation can go in different directions: if it is a positive correlation the two variables move in the same direction, while negative correlations show an inverse where one increases as the other decreases.

- For example, a positive correlation is that: “the more sunlight plants get the taller the stems grow”; whereas a negative correlation is that: “as the outdoor temperature increases, the cost to heat your house decreases.”

There are 2 important types of hypothesis for both experimental and correlational research. One is a directional hypothesis, which describes a specific difference between the two testable groups where a non-directional hypothesis just describes a non-specific difference.

### Directional hypothesis templates

- Experiment: [Group A] who [experience condition/intervention] will score [higher / lower] on [outcome variable], measured by [instrument/unit], than [Group B].
- Correlation: [Variable A] will be [positively / negatively] associated with [Variable B], measured by [instrument/unit].

### Non-directional hypothesis templates

- Experiment: There will be a significant difference in [outcome variable], measured by [instrument/unit], between [Group A] and [Group B].
- Correlation: There is a significant relationship between [Variable A] and [Variable B], measured by [instrument/unit].

### Examples

- Experiment: Tray A which is under a light, will grow taller on plant height, measured by stem length (cm), than Tray B who go without light.
- Positive Correlation: The amount of light received will be positively associated with plant growth, measured by stem length (cm).

`,
    references: [
      ['Research Engagement Network in South Yorkshire', 'https://quiet-forest-910.linkyhost.page'],
    ],
  },
  {
    id: 'section-4',
    number: '04',
    pathway: 'Find partners',
    title: 'How to find partners?',
    deck: 'Build trust, share the work and make your collaboration workable for everyone involved.',
    source: 'heading3and4.pdf',
    content: `## Meet the Research Community: Mapping Health Researchers and Institutes Across South Yorkshire

![Map of health researchers and institutes across South Yorkshire](/source-documents/partnership-map.png)

Figure 1: Map Image generated using Gemini. [Links to Health Research Institutes (pdf)](/source-documents/healthresearchlinks.pdf)

Aside from academic institutions you might want to form new community partners with local groups to help with your research project.

- Charities
- Schools
- Community groups
- Facility providers
- Local authorities

There are many benefits to building partnerships as it can help you pool resources together, network in wider pools, and create lasting impact through shared trust and mutual benefit.

## How should you go about building this partnership?

- Define a mutually beneficial purpose and agree on core values.
- Co-design the partnership approach.
- Define flexible working arrangements that can evolve with your community.
- Decide a way to track success of your partnership and methods of improvement.

## Potential challenges of community partnerships and how to overcome them

1. Differing objectives: regular check-ins and flexibility needed.
2. Resource constraints: be creative and turn these challenges into opportunities.
3. Lack of engagement: be encouraging and “sell” your organisation using your strengths.
4. Communications barriers: find something that works for both parties.
5. Retention of partnerships: keep communicating, stay friendly and celebrate your achievements together. And agree on a fixed term that can be extended.
6. Culture differences: Take advantage of the different personal and professional perspectives to solve difficult problems—stay open minded.

## South Yorkshire: guiding principles for working together

The companion booklet, *Guiding Principles 2025–26*, sets out a vision for health and care research in South Yorkshire that centres equity, participation and inclusion. It was co-delivered by DiverseCity Development Trust and South Yorkshire Community Foundation, with support from NHS South Yorkshire ICB and NIHR partners.

1. Be community-centred: communities must remain at the heart of research; their participation is essential for relevance, trust and impact.
2. Be respectful and practice cultural humility: recognise academic, clinical and lived expertise; commit to learning, self-reflection and unlearning bias.
3. Recognise strengths and opportunities for mutual benefit: map VCSE and community expertise, share knowledge and build lasting capacity.
4. Build lasting partnerships: invest in trust and keep open conversations about priorities, pressures and limitations.
5. Anticipate differences in calendars: co-plan around community rhythms, festivals, family commitments and Primary Care pressures.
6. Make research processes accessible, acceptable and available: use plain language and accessible formats; compensate community partners fairly and flexibly.
7. Protect communities from harm: respect rights and dignity, use trauma-informed approaches and adapt research that could cause harm.
8. Plan for sustainability and equity: build shared infrastructure, fair funding, recognition and a legacy beyond short-term projects.

The booklet also includes practical “How might we...?” prompts, four South Yorkshire case studies, a maturity matrix and acknowledgments. Open the full guide below to read all examples, prompts, partner acknowledgments and contact details.`,
    references: [
      ['Working Together in Research: Guiding Principles 2025–26 (PDF)', '/source-documents/GUIDING-PRINCIPLES-2025-26.pdf'],
      ['Research Engagement Network in South Yorkshire', 'https://quiet-forest-910.linkyhost.page'],
    ],
  },
  {
    id: 'section-5',
    number: '05',
    pathway: 'Share your results',
    title: 'Sharing your discoveries',
    deck: 'Choose a format that helps your findings reach the people who can learn from them and act on them.',
    source: 'heading5and6.pdf',
    originalHeading: '4. Sharing Your Discoveries',
    content: `## Well Done!

You have got findings from your study, whether they proved your hypotheses or not, it's important to share your research with the world and the communities that they affect.

There are a few ways to share your findings each with their own purpose:

## Poster presentations

### What is a poster presentation?

A poster presentation is a visual summary of a project, usually displayed at a health conference, community showcase, or research event. Instead of giving a formal speech on a stage, you stand beside your poster while attendees walk around, read your work, and chat with you about it.

### Why create a poster?

- Build connections — It is one of the easiest ways to meet academics, health professionals, and other community organisations working on similar issues.
- Spark new projects — Informal conversations at poster sessions often lead to future partnerships, funding bids, or ideas for your next piece of work.
- Raise your organisation’s profile — It puts community knowledge and lived experience into spaces that are often dominated by universities and NHS trusts.

### How to design a poster

Think of your poster as a visual story rather than a written report. Keep text short, use clear headings, and aim for a layout someone can understand in two to three minutes.

A good structure to follow:

1. The issue and why it matters: Briefly introduce the health topic and why your community or organisation cared about this question.
2. What you did: Explain how you gathered information (for example, community conversations, surveys, or participation forums) in plain terms.
3. What you found: Highlight your main takeaways. Use charts, quotes, diagrams, or photos (with permission) instead of heavy paragraphs.
4. What happens next: Tie your findings back to the community. What should researchers, services, or local groups do differently because of what you found?
5. Credits and references: List who was involved, thank community contributors, include your organisation’s logo, and note where any outside facts or statistics came from.

### Sources and useful links (updated as of 15/12/2026)

- [Poster Presentation Design Guidelines](https://www.theonlinescientist.com/poster-guidelines/?googsrc=ai-uk#1) – A 6-part visual guide covering essential poster elements, layout, typography, colors, and data visualization.
- [How to Design a Poster Presentation That Makes Your Research Stand Out](https://www.theonlinescientist.com/design-poster-presentation-for-your-research/?googsrc=ai-uk) – A detailed, ~30-minute deep dive into crafting engaging, story-driven conference posters.
- [How to Make an Academic Poster in PowerPoint (No Graphic Design Skills Needed)](https://www.youtube.com/watch?v=r6jJPT_dr3k&vl=en&googsrc=ai-uk) – A step-by-step video walkthrough on building a poster from scratch in PowerPoint.
- [How to Design a Research Poster? Dos and Don'ts with Examples](https://www.youtube.com/watch?v=1y2OGohQGvo&googsrc=ai-uk) – A ~10-minute video explaining what poster presentations are, complete with practical tips and examples.

## Oral presentations

### What is an oral presentation?

An oral presentation is a short, spoken talk where you share your project with an audience, usually supported by slides (such as PowerPoint or Canva). At a health conference, community event, or Research Engagement Network (REN) forum, you are typically given 5 to 15 minutes to speak, followed by a few minutes for questions and discussion with the room.

### Why do an oral presentation?

- Reach the whole room at once – Unlike a poster where you speak to people one by one, a talk puts your community’s message in front of everyone in the session at the same time.
- Influence decision-makers – Speaking directly to NHS staff, commissioners, researchers, and local leaders brings lived experience in a way written reports don’t.
- Build confidence and visibility – Presenting as a community organisation shows that local voices belong on the main stage.

### How to make a presentation

Think of your talk as a story rather than a spoken essay. Listeners only hear your words once, so keep your language simple, avoid jargon, and aim for one main message per slide.

A good slide structure to follow:

1. Title and welcome: Introduce yourself, your organisation, and what your project is about.
2. The issue and why it matters: Explain the local health problem and why your community looked into it.
3. What you did: Briefly describe how you gathered views or evidence (for example, community workshops, interviews, or surveys) in plain English.
4. What you found: Share 2 or 3 key takeaways. Use large quotes from community members, simple charts, or photos (with permission) rather than walls of text.
5. What happens next: Be clear about what needs to change. E.g. What should health services, researchers, or local groups do differently?
6. Thank you and questions: Credit everyone involved, display your organisation’s logo and contact details, and invite the audience to ask questions.

### Slide design tips

1. Use short bullet points (no more than 3–5 per slide) and a large font size (at least 24pt) so people at the back can read easily.
2. Your slides are there to back you up, not act as your script so keep them brief and engaging.

### How to present

- Practise, Practise, Practice: Run through your talk with a colleague or community member beforehand so you know it fits the time limit without rushing.
- Speak to the room, not the screen: Make eye contact, slow your pace down, and use cue cards or brief speaker notes rather than reading word-for-word off your slides.
- Co-present if you can: Sharing the stage between two community members, or a community partner and a researcher, takes the pressure off one person and shows true partnership.
- Welcome questions honestly: You do not need to know every statistic. If someone asks something outside your project, it is completely fine to say you don't know and will look into it.

### Sources and useful links (updated as of 15/12/2026)

- [Designing Effective Scientific Presentations (YouTube)](https://www.youtube.com/watch?v=Hp7Id3Yb9XQ) – A comprehensive 42 min video walkthrough by Dr. Susan McConnell on slide layout, readable fonts, visual clarity, and engaging delivery. Timestamps for specific sections available.
- [Giving Presentations - University of Reading](https://libguides.reading.ac.uk/presentations/delivering) - Guide to giving presentations with tips and how to handle nerves.
- [Public Involvement Front Door – Disseminating Your Findings](https://www.publicinvolvement.co.uk/disseminate) – Practical UK guidance on sharing research in plain language.
- [Harvard Medical School – Seven Tips for Creating Powerful Oral Presentations](https://learn.hms.harvard.edu/insights/all-insights/seven-tips-creating-powerful-oral-presentations) – A short, readable guide on shaping your talk as a story, simplifying sentences for listeners, and using clear signposts.

## Journal articles

### What is a journal article?

A journal article is a formal written report of a research project. Unlike a newsletter or blog post, most journal articles go through peer review, meaning other researchers check the work before it is published to make sure it is clear and reliable.

### Why publish a journal article?

- Influence NHS and policy decisions - Published articles carry weight with NHS commissioners, public health teams, and policymakers when they are deciding how to fund or improve local services.
- Put community knowledge on the official record - Publishing ensures that lived experience and community-led findings become part of the permanent evidence base that future researchers read and cite.
- Strengthen future funding bids - Having a published paper shows funders that your organisation can deliver trustworthy, impactful work.
- Share learning beyond your local area - While local events reach people nearby, a journal article can be found and used by health teams and community groups across the UK and internationally.

### What’s in a journal article?

Most health and social care articles follow a standard layout so readers know where to find key details:

1. Title and authors: A clear, specific title describing what the project is about, followed by the names and organisations of everyone who contributed.
2. Abstract (and plain-English summary): A short overview (usually 150–250 words) at the very top summarising why you did the work, what you did, and what you found. Many health journals also include a separate plain-English summary for public readers.
3. Introduction (or Background): Explains the health issue, what is already known about it, and why your community or team set out to explore this question.
4. Methods: Describes how you carried out the project: who took part, how you gathered views or information (for example, through surveys and participation forums), and how you protected participants' privacy.
5. Results (or Findings): Shares what you discovered using plain summaries, key themes, anonymised community quotes (with permission), or simple tables and charts.
6. Discussion and conclusion: Explains what your findings mean in practice, any limitations of the project, and what should be done differently next.
7. References and acknowledgements: Lists any earlier studies or reports you mentioned, thanks the residents and community contributors who made the work possible, and notes who funded the project.

### Tips for journal article writing

- Partner up and agree on roles early: If you are working with university or NHS researchers, discuss authorship at the start of the project. Agree who will lead the writing, how community members will shape the draft, and how everyone will be credited.
- Follow the journal’s guidelines: Every journal has an "Instructions for Authors" page setting out rules on word count (often 3,000–5,000 words), headings, and referencing style. Checking these early saves time later.
- Treat peer review as constructive feedback: After you submit your draft, independent reviewers will suggest edits or ask clarifying questions. Most articles go through at least one round of revisions before being accepted, so view their comments as help to make your work stronger.
- Avoiding paywalls (Open Access): Many academic journals charge readers to view articles. Ask your university or NHS partners whether they have funding to cover Open Access fees, or choose a free Open Access journal, so your community can read and share the finished paper without barriers.

### Sources and useful links (updated as of 15/12/2026)

- [NIHR Guidance on Co-Producing a Research Project](https://www.learningforinvolvement.org.uk/content/resource/nihr-guidance-on-co-producing-a-research-project/) – Core principles for sharing power, agreeing on roles, and giving fair recognition when community organisations and academic researchers work and publish together.
- [Elsevier Researcher Academy: Writing for Research](https://researcheracademy.elsevier.com/writing-research?stage=12) – Free, beginner-friendly modules and tips on structuring a paper, writing clear sections, and navigating the peer-review process.
- [Edinburgh University - Writing a journal article](https://edinburghuniversitypress.com/publish-with-us/early-career-researcher-hub/writing-a-journal-article) - Guidance on how to write a manuscript and navigate choosing journals.

## Community forums and events

### What are community forums and events?

Community forums and events are face-to-face or online gatherings where you share your project’s discoveries directly with local residents, community groups, health workers, and decision-makers. Unlike a one-way academic lecture, a community forum is built around two-way conversation. It gives people a chance to hear what you found in plain English, ask questions, share their own experiences, and shape what happens next.

They can take place anywhere people feel comfortable, such as a local community hub, library, place of worship, café, or neighbourhood festival.

### Why host or join a community forum or event?

- Close the feedback loop - Sharing findings back with the people who took part shows that their time and lived experience genuinely mattered, building lasting trust in your organisation.
- Turn discoveries into local action - Bringing residents into the same room as GPs, NHS commissioners, and council staff sparks practical conversations about how local services can improve.
- Sense-check what your findings mean - Hearing reactions from the wider community helps test whether your conclusions ring true and uncovers perspectives you might have missed.
- Strengthen grassroots networks - Informal chats over tea and food help community groups, local champions, and researchers form partnerships for future projects and funding bids.

### How to run a forum or event

1. Start with a clear purpose and co-plan with locals: Decide what you want people to take away or discuss, and involve community members early when choosing the venue, timing, and speakers.
2. Pick an accessible venue and check the calendar: Choose a familiar, step-free community venue near public transport rather than a hospital or university building that might feel intimidating. Check local calendars so your date does not clash with religious festivals, school holidays, or busy NHS periods.
3. Remove practical barriers to taking part: Keep the event free, provide food and drinks, and budget early for interpreters, translated handouts, childcare, or travel expenses so nobody is shut out.
4. Keep presentations short and jargon-free: Aim for 10 to 15 minutes of plain-English highlights—using visuals, real quotes, or a short video rather than text-heavy slides—and leave most of the time for open discussion.
5. Facilitate fair, supportive conversations: Agree on simple ground rules at the start so everyone gets a fair turn to speak, use small group tables so quieter voices are heard, and have a trained team member available to offer support if the health topic is sensitive.
6. Capture the discussion and follow up: Ask someone to take plain-English notes of key ideas and questions, collect quick feedback before people leave, and share a short "what we heard and what happens next" update afterwards.

## Accessible and creative media

### What does accessible and creative media mean?

Academic reports and journal articles are often long, full of technical jargon, and locked behind paywalls which makes them difficult for everyday people to read or use. Accessible and creative media means sharing your research findings through clear, visual, and inclusive formats that bring your work to life in ways your community understands.

Common examples include:

- Plain-language leaflets and summaries: Short, jargon-free takeaways written in everyday English (around a newspaper reading level) that anyone can pick up at a community hub, GP surgery, or local event.
- Easy Read guides: Documents designed alongside people with learning disabilities using large, clear fonts, short sentences with one idea at a time, and supportive pictures on the left to explain each point.
- Infographics: Visual one-pagers that turn key numbers, quotes, and themes into simple charts, icons, and illustrations you can understand at a glance.
- Translated audio and video clips: Short voice notes (easy to share on WhatsApp) or subtitled videos recorded in community languages so people who prefer listening, or who do not read English, are fully included.
- Social media posts: Bite-sized image carousels, graphics, or short vertical clips tailored for platforms like Instagram, Facebook, or TikTok.
- Short films and creative storytelling: Co-produced videos, animations, audio stories, or community art displays that capture lived experiences and human voices in ways statistics alone cannot.

### Why is accessible and creative media important?

- Honour community contributions and build relationships- When local people share their time and lived experiences, feeding findings back in formats they can actually read, watch, or listen to shows that their voices mattered and builds lasting trust.
- Remove barriers to inclusion - Relying only on dense written English excludes people with learning disabilities, sight loss, or lower literacy, as well as people who speak heritage languages or experience digital exclusion.
- Spark real-world action - Clear, relatable stories and visuals help residents, health workers, and NHS decision-makers quickly grasp what needs to change and act on your findings.
- Reach people where they already are - Most people do not attend academic conferences, but they do scroll social media, listen to WhatsApp voice notes, visit community centres, and chat in local barbershops, cafes, or faith spaces.

### How to choose the right format?

Different audiences engage with information in different ways. Matching your format to the people you want to reach makes your findings much more likely to be seen and understood. See table below for some guidance.

| If you want to reach... | Consider using... | Practical tips |
| --- | --- | --- |
| Busy local residents and families | Plain-language leaflets or social media carousels | Stick to 3–5 headline takeaways and include a clear next step or local support contact. |
| People with learning disabilities or lower literacy | Easy Read guides or short narrated animations | Test your draft with community reviewers before printing to check that every word and image makes sense. |
| Communities speaking other languages | Translated audio clips, subtitled videos, or multilingual posters | Share through trusted community WhatsApp groups. |
| NHS commissioners, clinicians, and policymakers | One-page infographics or a 3-minute short film | Pair key numbers with real community quotes (with permission) to show both the evidence and the human impact. |

### Tips and guidance for creating accessible media

- Co-design with your community: Involve the people your project is about when choosing formats, selecting images, and testing drafts. A quick sense-check with community members will spot confusing words or unsuitable visuals before you print or publish.
- Keep language plain and direct: Avoid academic jargon, acronyms, and complex medical terms. Aim for short sentences, use active phrasing ("we found" rather than "it was found by the team"), and break text up with clear headings and bullet points.
- Design for easy reading: Use clean fonts and allow plenty of white space, and high colour contrast (such as dark text on an off-white background). Avoid placing text over busy photos or printing on glossy paper that reflects light.
- Offer both digital and offline options: Pair digital tools, such as QR codes linking to media, with printed copies so people without internet access are never left out.
- Build in translation and sensory accessibility: Add accurate closed captions (subtitles) to every video, write descriptive alt text for images posted online, and consider interpreting, translation, or voiceovers in local community languages.
- Credit contributors and protect privacy: Always get clear, informed consent before using anyone’s photo, voice, or personal story, and visibly thank the community partners, volunteers, and residents who made the work possible.

### Examples

- [NIHR Evidence: Decision Aid for Pregnant Women with High Blood Pressure](https://evidence.nihr.ac.uk/alert/decision-aid-helps-pregnant-women-with-high-blood-pressure/) – A co-designed plain-English summary and visual decision aid created so women with lower literacy or English as an additional language can weigh treatment options alongside their clinicians.
- [NIHR Yorkshire and Humber PSRC: Safe Care for People with Learning Disabilities in Hospital (Easy Read PDF)](https://psrc-yh.nihr.ac.uk/wp-content/uploads/2021/10/Easy-Read-Summary-October-2021.pdf) – A regional Yorkshire and Humber example pairing short, jargon-free sentences with supportive imagery to explain hospital safety findings.
- [Transformation Partners in Health and Care (NHS): Translated Health and Vaccination Materials Library](https://www.transformationpartners.nhs.uk/programmes/homeless-health/covid-vaccination-toolkit-for-homeless-health/translated-materials/) – A hub of multilingual leaflets, social media graphics, and videos in over 15 community languages (including Arabic, Bengali, Farsi, Polish, Punjabi, Romanian, Somali, and Urdu), developed with Doctors of the World and community partners.
- [University of Plymouth: FIND ME – My Dementia Guide for Children (Comic)](https://www.plymouth.ac.uk/news/comic-to-help-young-people-better-understand-dementia) – A co-created comic book translating young-onset dementia research into an accessible story for children and families.

### Sources and useful links (updated as of 16/12/2026)

- [NIHR Plain English Summaries Guidance](https://www.nihr.ac.uk/about-us/who-we-are/policies-and-guidelines/plain-english-summaries) – Practical rules, real examples, and readability tools from the National Institute for Health and Care Research for writing clear, jargon-free research summaries.
- [HRA Writing a Plain Language (Lay) Summary](https://www.hra.nhs.uk/planning-and-improving-research/best-practice/writing-plain-language-lay-summary-your-research-findings/) – Step-by-step guidance from the Health Research Authority on what to include when sharing study results back with participants and the public.
- [Mencap: Make It Clear – A Guide to Making Information Easy to Read and Understand](https://www.apictureofhealth.southwest.nhs.uk/wp-content/uploads/easy-read-tools/Make_It_Clear1.pdf?googsrc=ai-uk) – Essential advice co-produced with people with learning disabilities covering layout, font sizes, colours, and how to pair pictures with text.`,
    references: [
      ['Poster Presentation Design Guidelines', 'https://www.theonlinescientist.com/poster-guidelines/?googsrc=ai-uk#1'],
      ['How to Design a Poster Presentation That Makes Your Research Stand Out', 'https://www.theonlinescientist.com/design-poster-presentation-for-your-research/?googsrc=ai-uk'],
      ['How to Make an Academic Poster in PowerPoint (No Graphic Design Skills Needed)', 'https://www.youtube.com/watch?v=r6jJPT_dr3k&vl=en&googsrc=ai-uk'],
      ["How to Design a Research Poster? Dos and Don'ts with Examples", 'https://www.youtube.com/watch?v=1y2OGohQGvo&googsrc=ai-uk'],
      ['Designing Effective Scientific Presentations (YouTube)', 'https://www.youtube.com/watch?v=Hp7Id3Yb9XQ'],
      ['Giving Presentations — University of Reading', 'https://libguides.reading.ac.uk/presentations/delivering'],
      ['Public Involvement Front Door — Disseminating Your Findings', 'https://www.publicinvolvement.co.uk/disseminate'],
      ['Harvard Medical School — Seven Tips for Creating Powerful Oral Presentations', 'https://learn.hms.harvard.edu/insights/all-insights/seven-tips-creating-powerful-oral-presentations'],
      ['NIHR Guidance on Co-Producing a Research Project', 'https://www.learningforinvolvement.org.uk/content/resource/nihr-guidance-on-co-producing-a-research-project/'],
      ['Elsevier Researcher Academy: Writing for Research', 'https://researcheracademy.elsevier.com/writing-research?stage=12'],
      ['Edinburgh University — Writing a journal article', 'https://edinburghuniversitypress.com/publish-with-us/early-career-researcher-hub/writing-a-journal-article'],
      ['NIHR Evidence — Decision Aid for Pregnant Women with High Blood Pressure', 'https://evidence.nihr.ac.uk/alert/decision-aid-helps-pregnant-women-with-high-blood-pressure/'],
      ['NIHR Yorkshire and Humber PSRC — Safe Care Easy Read PDF', 'https://psrc-yh.nihr.ac.uk/wp-content/uploads/2021/10/Easy-Read-Summary-October-2021.pdf'],
      ['Transformation Partners in Health and Care — Translated materials', 'https://www.transformationpartners.nhs.uk/programmes/homeless-health/covid-vaccination-toolkit-for-homeless-health/translated-materials/'],
      ['University of Plymouth — FIND ME comic', 'https://www.plymouth.ac.uk/news/comic-to-help-young-people-better-understand-dementia'],
      ['NIHR Plain English Summaries Guidance', 'https://www.nihr.ac.uk/about-us/who-we-are/policies-and-guidelines/plain-english-summaries'],
      ['HRA Writing a Plain Language (Lay) Summary', 'https://www.hra.nhs.uk/planning-and-improving-research/best-practice/writing-plain-language-lay-summary-your-research-findings/'],
      ['Mencap: Make It Clear — A Guide to Making Information Easy to Read and Understand', 'https://www.apictureofhealth.southwest.nhs.uk/wp-content/uploads/easy-read-tools/Make_It_Clear1.pdf?googsrc=ai-uk'],
    ],
  },
  {
    id: 'section-6',
    number: '06',
    pathway: 'Explore the word bank',
    title: 'Research word bank',
    deck: 'Search plain-language definitions for the terms you may meet along your research journey.',
    source: 'heading5and6.pdf',
    wordBank: true,
    content: `This word bank helps define some of the jargon and words used in research that you may not understand. Not all the words you will come across will be in this word bank but use the other resources below and google search to find the definition for other words.`,
    terms: [
      {
        category: 'Different roles in research (who is who?)',
        terms: [
          ['Clinician', 'A healthcare professional who works directly with patients, rather than working solely in a lab or university (e.g. a doctor, nurse, physiotherapist, or pharmacist).'],
          ['Principal Investigator (PI)', 'The lead researcher who has overall responsibility for the design, funding, and running of a research project.'],
          ['Public Contributor / PPIE Representative', 'Members of the public, patients, or community members who advise on how research is designed and run. (PPIE stands for Patient and Public Involvement and Engagement).'],
          ['Sponsor / Funder', 'The organisation paying for the research (e.g., a charity, government body like the NIHR, or a university) and ensuring it is run legally and safely.'],
        ],
      },
      {
        category: 'The different ways we are included in research',
        terms: [
          ['Participation', 'Taking part in a study as a subject: for example, filling out a survey, giving a blood sample, or testing a new service.'],
          ['Involvement', 'Research carried out with members of the public rather than for them. For example, helping write the interview questions or sitting on a steering group.'],
          ['Engagement', 'Sharing information and knowledge about research with the public: for example, hosting a community workshop to share study findings.'],
          ['Co-production', 'A step above involvement where researchers and community members share power and responsibility equally from the very start of a project to the end.'],
          ['Consultation', 'Asking community members for their views on a project, though the researchers still make the final decisions.'],
        ],
      },
      {
        category: 'Keywords used in research',
        terms: [
          ['Research', 'A step-by-step investigation used to answer questions and solve problems.'],
          ['Sample / Sample Size', 'The specific group of people chosen to take part in a study, meant to represent a larger population.'],
          ['Recruitment', 'The process of inviting, informing, and signing people up to take part in a study.'],
          ['Quantitative Research', 'Research that collects numbers and statistics (e.g. how many people in a postcode have asthma).'],
          ['Qualitative Research', 'Research that collects experiences, opinions, and stories, usually through interviews or focus groups, to understand the "why" behind the numbers. (e.g. asking ideas on why more people have asthma in a certain area).'],
          ['Control Group', 'A group in a study that does not receive the new treatment or programme being tested, used as a comparison to see if the new thing actually works.'],
          ['Inclusion / Exclusion Criteria', 'The checklist of rules deciding who can or cannot take part in a study (e.g., based on age, location, or a specific health condition).'],
          ['Pilot Study', 'A small-scale "test run" of a research project to see if the idea works in practice before spending money on a much larger study.'],
          ['Abstract', 'A small summary of what you did during your study and results of a research study. Usually includes background to the research, research methods, research results, discussion and conclusion.'],
        ],
      },
      {
        category: 'Ethics, safety & data (what protects us?)',
        terms: [
          ['Ethics Committee (REC)', 'An independent group of experts and members of the public who review a research plan before it starts to ensure it is fair, safe, and respects participants’ rights.'],
          ['Informed Consent', 'Giving someone clear, honest information about a study, including any risks, so they can freely decide whether to take part, with the right to drop out at any time without affecting their healthcare.'],
          ['Anonymisation', 'Removing names, addresses, and any other details from data so that no one reading the research can find out who took part.'],
          ['Data Governance / GDPR', 'The strict legal rules on how personal information is collected, stored safely, used, and eventually destroyed.'],
          ['Safeguarding', 'The steps researchers must take to protect the health, wellbeing, and human rights of participants and what they must do if someone discloses they are at risk of harm.'],
        ],
      },
      {
        category: 'Impact of research keywords',
        terms: [
          ['Health Inequalities', 'Unfair and avoidable differences in health across the population, and between different groups within society (often linked to income, ethnicity, housing, or geography).'],
          ['Evidence Base', 'The collection of all the reliable research findings currently available on a specific topic, used by doctors and policymakers to make decisions.'],
          ['Dissemination', 'Sharing the results of a study widely. Not just in academic journals and conferences, but back to the communities who took part, in formats they can actually use.'],
          ['Intervention', 'Any new action, treatment, support group, or policy being tested to see if it improves health or wellbeing.'],
        ],
      },
    ],
    references: [
      ['Keele University Research User Group Glossary', 'https://www.keele.ac.uk/iau/patientandpublicinvolvementinresearchandknowledgemobilisation/ppie-glossary-feb-2024.pdf?googsrc=ai-uk'],
      ['NIHR Cambridge Biomedical Research Centre (BRC) Jargon Buster', 'https://cambridgebrc.nihr.ac.uk/patient-and-public-involvement-in-research/jargon-buster/?googsrc=ai-uk'],
      ['Think Local Act Personal (TLAP) Care and Support Jargon Buster', 'https://thinklocalactpersonal.org.uk/jargon-buster/?googsrc=ai-uk'],
      ['NIHR School for Public Health Research (SPHR) Public Health Glossary', 'https://sphr.nihr.ac.uk/public-involvement/public-health-glossary-for-public-partners/?googsrc=ai-uk'],
    ],
  },
];
