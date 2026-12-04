# HUMANITY 2046

## The Living Museum of Humanity's Achievements

### Product Vision, Experience Design, Content Framework & Technical Implementation Specification

**Project type:** Immersive 3D web experience\
**Context:** Nuit de l'Info 2026\
**Core period:** 2006--2046\
**Document version:** 2.0 --- Complete Product & Engineering Brief\
**Status:** Hackathon-ready product specification\
**Primary language:** English (content architecture must support
multilingual localization)

------------------------------------------------------------------------

# 1. Executive Summary

**HUMANITY 2046** is an immersive, interactive digital museum dedicated
to the achievements of humanity from **2006 to 2046**.

The experience invites each visitor to enter a virtual museum, discover
major breakthroughs across science, technology, health, culture and
society, and travel through forty years of human progress. Rather than
presenting a conventional list of inventions, the museum tells the story
behind each achievement:

> A human challenge → an idea → research and collaboration → a
> breakthrough → a real or potential impact on humanity.

The experience combines: - A visually rich 3D museum environment. - A
chronological journey from 2006 to 2046. - Thematic galleries dedicated
to major fields of human progress. - Interactive exhibits that explain
discoveries in accessible language. - A personal visitor identity and
optional avatar. - A transparent evidence system distinguishing
historical facts from future scenarios. - Dedicated challenge modules
that can be integrated into the museum, including critical thinking and
digital sobriety/performance features where required by the competition.

The museum must make one distinction unmistakable:

  -----------------------------------------------------------------------
  Period                  Editorial treatment     Evidence status
  ----------------------- ----------------------- -----------------------
  2006--2026              What humanity has       Historical facts,
                          actually achieved,      supported by reliable
                          discovered, deployed,   sources
                          debated or learned      

  2026--2036              What current research   Current research and
                          and credible roadmaps   plausible projections
                          may make possible       

  2036--2046              Possible futures        Scenarios, explicitly
                          humanity may build      labelled as uncertain
  -----------------------------------------------------------------------

**The future must never be presented as already-realized fact.** Every
exhibit must show its evidence status, source basis and uncertainty.

------------------------------------------------------------------------

# 2. Product Vision

## 2.1 Vision statement

Create a museum where visitors do not simply read about human progress:
they physically explore it, interact with it, question it and imagine
what humanity could achieve next.

## 2.2 Core promise

**"Travel through 40 years of human achievement --- and help imagine the
next chapter."**

## 2.3 Product principles

1.  **Human impact first:** An invention matters because of the problem
    it helps solve and the people it affects.
2.  **Evidence before spectacle:** Visual effects must never replace
    factual accuracy.
3.  **Past and future are different:** Historical milestones and future
    scenarios must have different labels and visual treatments.
4.  **Exploration over information overload:** Visitors discover a
    curated selection of meaningful achievements rather than an endless
    catalogue.
5.  **Accessible by design:** The experience must remain usable without
    a powerful computer, a 3D-capable device or perfect vision/hearing.
6.  **Privacy by default:** Profile photos and visitor information are
    optional and must not be retained without a clear reason and
    consent.
7.  **One coherent museum:** Competition challenges should be integrated
    into the main experience as galleries or laboratories, not
    disconnected websites.
8.  **Performance is part of quality:** The 3D environment must load
    progressively and provide a lightweight alternative.

## 2.4 What the product is not

-   Not a generic timeline with cards.
-   Not a collection of AI-generated futuristic claims.
-   Not a game that rewards speed over learning.
-   Not a 3D scene that makes essential information inaccessible.
-   Not a fact-checking tool that claims certainty without evidence.
-   Not a website requiring an account before visitors can explore.

------------------------------------------------------------------------

# 3. Target Users and User Needs

## 3.1 Primary audiences

-   Students and young visitors curious about science and technology.
-   Teachers and educators looking for an engaging learning resource.
-   General visitors interested in humanity's achievements.
-   Researchers, innovators and professionals exploring the evolution of
    their fields.
-   Visitors with disabilities or limited hardware who need accessible
    alternatives.

## 3.2 User needs

Visitors should be able to: - Understand what changed between 2006 and
2026. - Discover the people, teams and communities behind major
achievements. - Understand how a breakthrough works without requiring
specialist knowledge. - Distinguish proven achievements from ongoing
research and future speculation. - Explore by year or by theme. -
Compare the promises of an innovation with its real-world limitations. -
Share a discovery or save it to a personal collection. - Use the museum
on desktop, tablet and mobile.

------------------------------------------------------------------------

# 4. Information Architecture

## 4.1 Main navigation

The main website contains the following destinations:

1.  **Home / Welcome**
2.  **Enter the Museum**
3.  **The Timeline: 2006--2046**
4.  **Thematic Galleries**
5.  **The Critical Thinking Laboratory**
6.  **Digital Sobriety Observatory**
7.  **My Discoveries**
8.  **About the Museum / Sources**

The exact competition challenges selected by the team should be
integrated into this architecture. They should not create separate,
visually unrelated products.

## 4.2 Suggested route structure

``` text
/
├── /museum
├── /timeline
│   └── /timeline/[year]
├── /galleries
│   ├── /health
│   ├── /artificial-intelligence
│   ├── /water-food
│   ├── /climate-biodiversity
│   ├── /energy-materials
│   ├── /space
│   ├── /cities-mobility
│   ├── /education-accessibility
│   ├── /cooperation
│   └── /arts-culture
├── /laboratory/critical-thinking
├── /observatory/digital-sobriety
├── /discoveries
└── /about
```

Routes may be adapted to the chosen framework, but the information
architecture should remain clear.

------------------------------------------------------------------------

# 5. The Visitor Journey

## 5.1 Stage 1 --- Welcome portal

The visitor arrives at a cinematic landing page.

**Visual direction:** - A monumental museum silhouette. - A slowly
moving light source or animated energy core. - Subtle particles and
architectural depth. - A clear title: HUMANITY 2046. - One primary call
to action: **Enter the Museum**. - A secondary action: **Explore the
Timeline**.

The landing page must communicate the 2006--2046 period immediately.

## 5.2 Stage 2 --- Optional visitor identity

Before entering, visitors may personalize their experience.

Fields: - Display name (optional). - Avatar selection (optional). -
Profile photo (optional). - Accessibility preferences (optional).

**Privacy and implementation requirements:** - Never require a photo to
enter the museum. - Explain why a photo is requested and how it will be
processed. - Do not upload a photo to a third-party service without
explicit consent. - Prefer local processing when a stylized avatar can
be created in the browser. - Do not promise photorealistic 3D
reconstruction unless the implementation genuinely supports it. -
Provide preset avatars and a no-avatar option. - Do not retain the
original photo after avatar creation unless the visitor explicitly
requests it and the system has a secure retention policy.

The visitor identity should be a lightweight personalization layer, not
an authentication barrier.

## 5.3 Stage 3 --- The central atrium

The visitor enters a large 3D atrium.

Key elements: - A central luminous structure representing collective
human knowledge. - Ten thematic gallery entrances. - A visible
chronological staircase or timeline structure. - A short welcome message
from the museum guide. - A visible option to switch to a 2D accessible
mode.

The visitor should understand where to go within a few seconds.

## 5.4 Stage 4 --- The chronological journey

The central chronological structure is the signature experience.

It must cover **every year from 2006 through 2046 inclusive**: 41 annual
markers.

The visitor begins at 2006 and progresses towards 2046. The visual
metaphor may be: - A spiral staircase. - A vertical archive tower. - A
sequence of connected museum platforms. - A monumental corridor with
year portals.

The staircase is a proposed signature design, not a requirement to make
navigation physically difficult. Visitors must also be able to select a
year directly from a timeline.

### Mandatory chronology rules

-   The first historical marker is **2006**.
-   The final future marker is **2046**.
-   The historical section ends at **2026**.
-   The future-facing section starts after the 2026 boundary.
-   All years from 2006 to 2046 must be navigable, even if some years
    contain fewer exhibits.
-   Do not invent one major invention for every year just to fill the
    timeline.
-   A year may contain a milestone, a policy change, a research result,
    a deployment, a setback, a social debate or a meaningful
    collaboration.
-   The timeline must support filtering by theme and evidence status.

### Three chronological zones

**Zone A --- 2006--2026: The documented era**

This zone contains historical events and achievements that occurred by
the end of 2026. Every factual claim must be supported by a reliable
source and a date.

**Zone B --- 2027--2036: The near-future horizon**

This zone contains current research trajectories, announced programmes
and plausible projections. Each item must explain what is known today,
what remains uncertain and what conditions must be met.

**Zone C --- 2037--2046: The possible futures**

This zone contains scenarios, not predictions. Each scenario must be
framed as one possible path, with assumptions and barriers clearly
explained.

The year 2026 is a transition point: achievements already realized by
the competition date belong to the documented era; developments expected
after that date belong to the future-facing zones.

## 5.5 Stage 5 --- Thematic galleries

Visitors may enter any gallery directly, without following the staircase
in order.

Each gallery includes: - A distinctive architectural identity. - A short
introduction. - A curated set of exhibits. - A gallery timeline. - A
"human challenge" framing. - A "what changed?" summary. - Links to
related exhibits in other galleries.

## 5.6 Stage 6 --- Exhibit interaction

Each exhibit should have two layers:

**Layer 1 --- Immersive discovery** - A 3D object, model, environment or
visual metaphor. - A short headline. - A simple explanation. - One
meaningful interaction.

**Layer 2 --- Evidence and deeper learning** - What problem was being
addressed? - Who contributed? - What happened and when? - How does it
work? - What changed for people? - What limitations remain? - What
evidence supports the claim? - What is still uncertain?

A visitor must be able to understand the key idea without opening a long
technical panel.

## 5.7 Stage 7 --- Personal discovery collection

Visitors may save exhibits to "My Discoveries".

Possible features: - Saved exhibits. - Recently visited years. -
Favourite galleries. - A shareable summary of discoveries. - A "What I
learned" reflection.

For the hackathon MVP, local browser storage may be used for
non-sensitive preferences. Do not store profile photos or personal
information unnecessarily.

------------------------------------------------------------------------

# 6. The 2006--2046 Content Framework

## 6.1 Editorial rule

The museum is not expected to include every invention made between 2006
and 2046. That would be impossible and would reduce the quality of the
experience.

Instead, curate a representative selection of achievements with
significant scientific, social, cultural or environmental impact.

Each exhibit must answer:

1.  What human problem existed?
2.  What idea or discovery helped address it?
3.  Who contributed?
4.  What happened and when?
5.  What changed in practice?
6.  Who benefited, and who may have been left behind?
7.  What limitations, risks or controversies remain?
8.  What evidence supports the exhibit?

## 6.2 Recommended thematic galleries

### Gallery 1 --- Health & Medicine

**Concept:** The Human Repair Project

Explore how science and medicine seek to prevent disease, diagnose
earlier, treat more precisely and improve quality of life.

Possible topics: - mRNA vaccine technology and its development and
deployment. - CRISPR gene editing and the progression from research to
clinical applications. - Advances in medical imaging and AI-assisted
analysis. - Precision and personalized medicine. - Genomic sequencing
and its growing role in healthcare. - Regenerative medicine and tissue
engineering. - Remote care and digital health. - Public health
preparedness and lessons from global health emergencies.

Future-facing questions: - Which genetic conditions may become
treatable? - How could AI support clinicians while preserving human
responsibility? - What are the ethical and access challenges of
personalized medicine? - Which regenerative treatments remain
experimental?

### Gallery 2 --- Artificial Intelligence & Human Capability

**Concept:** Human + Machine

Explore the development of AI systems and their impact on knowledge,
creativity, work and decision-making.

Possible topics: - Deep learning progress. - Generative AI. - Multimodal
systems. - AI-assisted scientific discovery. - Robotics and
automation. - Human-computer interaction. - AI in education and
accessibility. - Responsible AI, governance and evaluation.

Future-facing questions: - How can humans remain accountable when AI
systems assist decisions? - What forms of work may change? - How can AI
become more accessible without deepening inequality? - What are the
risks of unreliable or biased systems?

### Gallery 3 --- Water & Food Security

**Concept:** The Blue-Green Revolution

Explore how humanity can secure clean water and resilient food systems.

Possible topics: - Water purification and desalination. - Wastewater
treatment and reuse. - Precision agriculture. - Climate-resilient
crops. - Food preservation and supply-chain innovation. - Soil
monitoring. - Alternative proteins and sustainable production. - Water
governance and community-led solutions.

Future-facing questions: - How can cities reuse more water safely? - How
can agriculture produce more with less environmental pressure? - Which
innovations are affordable and scalable in water-stressed regions?

### Gallery 4 --- Climate & Biodiversity

**Concept:** The Planetary Restoration Mission

Explore scientific understanding of climate change and practical efforts
to reduce environmental harm.

Possible topics: - Climate observation and modelling. - Renewable-energy
deployment. - Conservation technology. - Ecosystem restoration. -
Satellite monitoring. - Biodiversity research. - Climate adaptation. -
Carbon removal research, including its limitations and risks.

Future-facing questions: - Which ecosystems can be restored, and on what
timescale? - How can cities adapt to heat and extreme weather? - What
can technology do, and what requires policy and behavioural change?

### Gallery 5 --- Clean Energy & Advanced Materials

**Concept:** Powering Tomorrow

Possible topics: - Solar and wind energy improvements. - Battery
chemistry and storage. - Smart grids. - Electrification. - Green
hydrogen research and deployment. - Nuclear energy developments. -
Fusion research, clearly distinguished from commercial power
generation. - Recycling and advanced materials.

Future-facing questions: - How can energy systems become reliable and
affordable? - What are the material and environmental costs of the
energy transition? - Which technologies are mature, emerging or
speculative?

### Gallery 6 --- Space Exploration

**Concept:** Beyond the Blue Planet

Possible topics: - Reusable launch systems. - Earth observation. - Space
telescopes and astronomical discoveries. - Planetary exploration
missions. - Commercial space activity. - Lunar exploration programmes. -
Space science and international cooperation.

Future-facing questions: - What would a sustainable lunar research
presence require? - What can Mars missions realistically achieve? - How
can space activity avoid increasing orbital debris?

### Gallery 7 --- Cities & Mobility

**Concept:** The Living City

Possible topics: - Electric mobility. - Public transport innovation. -
Urban digital systems. - Smart infrastructure. - Accessible design. -
Low-carbon buildings. - Autonomous mobility research and deployment. -
Urban resilience.

Future-facing questions: - How can cities become more liveable,
inclusive and climate-resilient? - How can connected infrastructure
protect privacy? - What is the balance between automation and human
control?

### Gallery 8 --- Education & Accessibility

**Concept:** Knowledge Without Barriers

Possible topics: - Online learning. - Open educational resources. -
Assistive technologies. - Speech recognition and text-to-speech. -
Translation tools. - Inclusive design. - Digital access initiatives. -
New forms of collaborative learning.

Future-facing questions: - How can learning become more personal without
isolating students? - How can technology support people with
disabilities? - How can digital access gaps be reduced?

### Gallery 9 --- Human Cooperation

**Concept:** The Greatest Human Invention

This gallery focuses on the systems that make collective achievement
possible.

Possible topics: - International scientific collaborations. -
Open-source communities. - Global health cooperation. - Disaster
response networks. - Citizen science. - Humanitarian innovation. -
Scientific data sharing. - Standards and institutions that enable
cooperation.

Core message:

**A breakthrough is rarely the work of one person. Human progress is
built through shared knowledge, disagreement, trust, institutions and
collaboration.**

### Gallery 10 --- Arts, Culture & Communication

**Concept:** The Human Imagination

Possible topics: - Digital creation tools. - New forms of
storytelling. - Virtual and augmented experiences. - Digital
preservation of cultural heritage. - Creative collaboration across
borders. - Accessibility in cultural spaces. - The relationship between
human creativity and generative systems.

Future-facing questions: - How will cultural heritage be preserved? -
How can new tools expand creative participation? - What does authorship
mean when humans create with AI?

------------------------------------------------------------------------

# 7. Exhibit Data Model and Content Governance

## 7.1 Required exhibit structure

Every exhibit should use a consistent structured content model.

Suggested JSON structure:

``` json
{
  "id": "example-exhibit-id",
  "title": "Exhibit title",
  "subtitle": "Short explanation",
  "year": 2020,
  "yearEnd": null,
  "periodType": "historical",
  "evidenceStatus": "verified_history",
  "gallery": "health",
  "humanChallenge": "The problem people were trying to solve.",
  "breakthrough": "What changed or was discovered.",
  "howItWorks": "A simple explanation of the mechanism.",
  "humanImpact": "The documented or expected impact on people.",
  "contributors": [],
  "limitations": [],
  "risksAndEthics": [],
  "sources": [
    {
      "title": "Source title",
      "publisher": "Institution or publication",
      "url": "https://example.org/source",
      "publishedAt": "YYYY-MM-DD",
      "accessedAt": "YYYY-MM-DD",
      "sourceType": "primary"
    }
  ],
  "uncertaintyNote": "",
  "interactionType": "explore_model",
  "visualAsset": "/assets/exhibits/example.glb"
}
```

This is a schema example. Replace placeholder data with verified content
before publication.

## 7.2 Evidence status labels

Use these exact editorial categories:

  -----------------------------------------------------------------------
  Status                  Meaning                 Visual treatment
  ----------------------- ----------------------- -----------------------
  VERIFIED HISTORY        The event or            Solid, stable marker
                          achievement occurred    
                          and is supported by     
                          reliable evidence       

  CURRENT RESEARCH        Active research or a    Research/blueprint
                          technology under        motif
                          development             

  PLAUSIBLE SCENARIO      A future outcome        Scenario/amber motif
                          supported by            
                          identifiable trends and 
                          assumptions             

  SPECULATIVE FUTURE      An imaginative          Clearly fictional or
                          possibility with        speculative motif
                          substantial uncertainty 

  UNRESOLVED              Evidence is incomplete, Open-question motif
                          contested or not yet    
                          conclusive              
  -----------------------------------------------------------------------

Never use colour alone to communicate status. Include text labels and
accessible icons.

## 7.3 Source quality hierarchy

Prefer: 1. Peer-reviewed research and systematic reviews. 2. Official
scientific institutions and research agencies. 3. United Nations
agencies and intergovernmental scientific bodies. 4. Government
statistics and official programme documentation. 5. Universities and
established research institutes. 6. Reputable science journalism for
context, not as the only evidence for major claims.

Possible research institutions and source starting points: - World
Health Organization --- https://www.who.int/ - NASA ---
https://www.nasa.gov/ - European Space Agency --- https://www.esa.int/ -
Intergovernmental Panel on Climate Change --- https://www.ipcc.ch/ -
International Energy Agency --- https://www.iea.org/ - UNESCO ---
https://www.unesco.org/ - National Institutes of Health ---
https://www.nih.gov/ - Nature --- https://www.nature.com/ - Science ---
https://www.science.org/ - Our World in Data ---
https://ourworldindata.org/

These are starting points, not citations for every exhibit. Each
published claim needs a source that directly supports it.

## 7.4 Future scenario template

Every future-facing exhibit must include:

-   **Scenario:** What could happen?
-   **Current basis:** What research, technology or trend makes it
    conceivable?
-   **Assumptions:** What must go right?
-   **Barriers:** What could prevent it?
-   **Risks:** Who or what could be harmed?
-   **Confidence:** Qualitative explanation, not a fabricated
    probability.
-   **Status:** PLAUSIBLE SCENARIO or SPECULATIVE FUTURE.

Do not present a scenario as a forecast unless a credible source
explicitly provides a forecast and its methodology.

## 7.5 Editorial review checklist

Before an exhibit is published: - Confirm the date and historical
context. - Verify the central claim with a reliable source. - Separate
invention, discovery, prototype, approval and deployment. - Identify the
people, teams or communities involved without falsely attributing sole
credit. - Include limitations and unresolved questions. - Label future
content clearly. - Check that images and 3D assets are licensed or
original. - Use accessible language and define technical terms. - Review
for misleading statistics or exaggerated impact.

------------------------------------------------------------------------

# 8. 3D Experience and Art Direction

## 8.1 Visual identity

**Mood:** Monumental, intelligent, hopeful, cinematic and human.

Suggested palette: - Deep graphite / midnight blue for the
architecture. - Warm ivory for readable text and exhibit surfaces. -
Restrained cyan for scientific and digital elements. - Amber or warm
gold for discovery and future-facing transitions. - Gallery-specific
accent colours used sparingly.

Avoid: - Excessive neon. - Constant particle effects. - Overloaded HUD
interfaces. - Small text floating in 3D space. - Decorative motion that
harms performance or readability.

## 8.2 Main 3D spaces

### A. Welcome portal

A monumental entrance that introduces the museum identity.

### B. Central atrium

A large open space with a central knowledge structure and visible
gallery entrances.

### C. Chronological staircase

A spiral or vertical structure with 41 annual markers from 2006 through
2046.

### D. Thematic galleries

Each gallery has a distinct spatial metaphor and one recognisable
central exhibit.

### E. Reflection chamber

A quieter space at the end of the journey, inviting visitors to consider
what progress should mean.

## 8.3 Interaction model

Desktop: - WASD or arrow keys: move. - Mouse: look around. - E or click:
interact. - Escape: close an exhibit or pause. - On-screen controls and
keyboard instructions must be available.

Mobile: - Touch joystick or simplified directional controls. - Tap to
interact. - Avoid requiring precise camera movement. - Provide a 2D
navigation option.

Accessibility: - Keyboard navigation. - Visible focus indicators. -
Reduced-motion mode. - Adjustable text size where practical. - Captions
and transcripts for audio/video. - No essential information conveyed
only by colour, sound or 3D positioning. - A 2D mode with equivalent
content. - Avoid flashing effects and disorienting camera motion.

## 8.4 Avatar design

The avatar is optional.

Recommended implementation order: 1. Preset stylized avatars. 2.
Customizable colour, clothing and accessories. 3. Optional image-based
visual personalization only if privacy and technical constraints are
handled. 4. Photorealistic reconstruction only if a suitable, secure and
reliable implementation is available.

Do not block the experience if avatar generation fails.

## 8.5 3D asset strategy

Use: - Low- and medium-poly GLB models. - Reusable modular
architecture. - Compressed textures. - Level of detail where useful. -
Instancing for repeated objects. - Lazy loading by gallery. - Optimized
lighting and shadows. - Static or baked lighting where dynamic lighting
is not essential.

Every 3D object should have a purpose: explain, guide, represent or
invite interaction.

------------------------------------------------------------------------

# 9. Critical Thinking Laboratory --- "Info or Intox?"

This module can be integrated as a dedicated museum laboratory and can
support a competition challenge focused on mathematics, AI and critical
thinking.

## 9.1 Purpose

Help visitors examine a statement, understand why it may be reliable or
misleading, and learn how to evaluate evidence.

The module must not pretend that an AI model can determine truth with
certainty from text alone.

## 9.2 Visitor flow

1.  Visitor opens the Critical Thinking Laboratory.
2.  Visitor pastes a statement or short text.
3.  The system analyses the claim structure and available evidence.
4.  The system presents a transparent assessment.
5.  The visitor sees the criteria, limitations and suggested
    verification steps.

## 9.3 Output structure

-   Claim summary.
-   Preliminary assessment.
-   Evidence available.
-   Source quality.
-   Date and context.
-   Logical or statistical warning signs.
-   Missing information.
-   Confidence explanation.
-   Suggested verification steps.

Possible assessment labels: - Supported by available evidence. -
Misleading or missing context. - Contradicted by available evidence. -
Insufficient evidence to assess.

Do not output a fake precision score such as "97.43% true" unless the
score has a defensible, validated methodology and is clearly explained.

## 9.4 Explainable assessment

A transparent method may consider: - Source credibility. -
Primary-source availability. - Corroboration by independent sources. -
Date relevance. - Statistical context. - Logical consistency. - Whether
the statement is falsifiable. - Whether the evidence actually supports
the claim.

The user interface must show why each criterion matters.

## 9.5 Safety and limitations

-   Do not treat a language model response as proof.
-   Do not fabricate citations.
-   If browsing or source retrieval is unavailable, say so.
-   Clearly separate the text's rhetorical signals from verified factual
    contradictions.
-   Encourage visitors to inspect original sources.

------------------------------------------------------------------------

# 10. Digital Sobriety Observatory --- EROOM / Performance Challenge

This module is designed to integrate a digital sobriety or page-weight
optimization challenge into the main museum.

The precise implementation must follow the official challenge rules
supplied by the organizers. The following is a technical design pattern,
not a substitute for those rules.

## 10.1 Purpose

Demonstrate that a carefully designed website can reduce unnecessary
data transfer while preserving the visitor experience.

## 10.2 User-facing monitor

A small persistent panel may show: - Current page transfer size. -
Cumulative session transfer size. - Change compared with the previous
page. - Optimization status. - The measurement method and its
limitations.

## 10.3 Measurement principles

-   Use real browser performance/resource measurements where available.
-   Clearly distinguish transferred bytes, resource size and compressed
    transfer size.
-   Do not fabricate measurements.
-   Do not artificially inflate the initial page.
-   Account for cached resources and explain whether cache is included.
-   Measure the same metric consistently across page transitions.
-   Provide a clear fallback if the browser does not expose a
    measurement.

## 10.4 Optimization strategy

-   Load the 3D environment progressively.
-   Use compressed GLB assets and textures.
-   Lazy-load gallery-specific models.
-   Use responsive image formats and appropriate sizes.
-   Split JavaScript bundles.
-   Avoid unnecessary third-party scripts.
-   Cache reusable assets.
-   Use lightweight previews before loading high-detail models.
-   Offer a low-bandwidth mode.
-   Avoid autoplaying large video files.

## 10.5 Challenge-specific compliance

Before implementation, the team must transcribe the exact official
requirements: - What counts as a page transition? - Which byte metric is
evaluated? - Is cache included? - What is the required reduction
threshold? - What is the minimum permitted page weight? - How is the
first page treated? - How must cumulative session weight be displayed?

The implementation and monitor must follow those exact rules. Never
claim compliance based only on an estimate.

------------------------------------------------------------------------

# 11. Technical Architecture

## 11.1 Recommended stack

**Frontend** - Next.js - React - TypeScript - Tailwind CSS

**3D** - Three.js - React Three Fiber - Drei - GLB / glTF assets

**Motion and interface** - Framer Motion for interface transitions. -
CSS animations for lightweight effects. - Zustand or React Context for
shared client state.

**Content** - Structured JSON or TypeScript data for the hackathon
MVP. - A content management system may be added later if the project
grows.

**Backend --- optional for MVP** - Next.js route handlers or a small API
service. - Supabase or another managed service only if persistent
accounts or shared collections are genuinely needed.

**AI --- optional and bounded** - An AI guide may answer questions using
a curated museum knowledge base. - Use retrieval-augmented generation
(RAG) only when the team can provide reliable source documents and
citations. - The core museum must remain usable if the AI service is
unavailable.

## 11.2 High-level architecture

``` text
Visitor
  |
  v
Next.js Application
  |
  +--> 2D Interface and Accessible Navigation
  |
  +--> 3D Museum (React Three Fiber / Three.js)
  |       |
  |       +--> Atrium
  |       +--> Timeline 2006–2046
  |       +--> Thematic Galleries
  |       +--> Exhibit Interactions
  |
  +--> Content Layer
  |       |
  |       +--> Timeline Data
  |       +--> Exhibit Data
  |       +--> Sources and Evidence Status
  |
  +--> Challenge Modules
  |       |
  |       +--> Critical Thinking Laboratory
  |       +--> Digital Sobriety Observatory
  |
  +--> Optional API / AI Guide
          |
          +--> Curated Knowledge Base
          +--> Retrieval and Source References
```

## 11.3 Suggested project structure

``` text
humanity-2046/
├── public/
│   ├── assets/
│   │   ├── museum/
│   │   ├── galleries/
│   │   ├── exhibits/
│   │   ├── avatars/
│   │   └── audio/
│   ├── fonts/
│   └── icons/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── museum/
│   │   ├── timeline/
│   │   ├── galleries/
│   │   ├── laboratory/
│   │   ├── observatory/
│   │   └── discoveries/
│   ├── components/
│   │   ├── ui/
│   │   ├── navigation/
│   │   ├── accessibility/
│   │   └── exhibit/
│   ├── features/
│   │   ├── visitor-profile/
│   │   ├── museum/
│   │   ├── timeline/
│   │   ├── galleries/
│   │   ├── critical-thinking/
│   │   └── digital-sobriety/
│   ├── three/
│   │   ├── scenes/
│   │   ├── objects/
│   │   ├── materials/
│   │   ├── interactions/
│   │   └── loaders/
│   ├── data/
│   │   ├── years/
│   │   ├── exhibits/
│   │   ├── galleries/
│   │   └── sources/
│   ├── lib/
│   ├── hooks/
│   ├── store/
│   └── styles/
├── docs/
│   ├── content-guidelines.md
│   ├── source-policy.md
│   └── challenge-compliance.md
├── tests/
├── README.md
└── package.json
```

## 11.4 Core data entities

-   `Year`: year number, period zone, title, summary, exhibit IDs.
-   `Gallery`: ID, title, description, visual identity, exhibit IDs.
-   `Exhibit`: structured content, evidence status, sources,
    interaction.
-   `Source`: title, publisher, URL, publication date, source type.
-   `VisitorProfile`: optional display name, avatar selection,
    preferences.
-   `SavedExhibit`: exhibit ID and local save metadata.

## 11.5 State management

Keep the following state separate: - Navigation state. - 3D
camera/player state. - Active exhibit. - Selected year. - Visitor
preferences. - Saved exhibits. - Accessibility settings. -
Challenge-module state.

Avoid placing every state variable in one global store.

------------------------------------------------------------------------

# 12. Performance, Reliability and Security

## 12.1 Performance goals

Set measurable targets during implementation. Suggested targets: -
Landing page should render useful content before the 3D scene is
ready. - Visitors should be able to enter a lightweight mode quickly. -
Load only the assets needed for the current gallery. - Avoid large
initial JavaScript and 3D asset downloads. - Maintain acceptable frame
rates on representative mid-range devices. - Provide a graceful fallback
when WebGL is unavailable.

Do not claim a performance score until it has been measured on the
target devices.

## 12.2 Reliability

-   Handle missing or failed 3D assets.
-   Provide a loading indicator with meaningful progress where possible.
-   Provide a retry action for failed exhibit loads.
-   Keep exhibit text available if the 3D scene fails.
-   Do not make the AI service a single point of failure.
-   Validate all content data before deployment.

## 12.3 Security and privacy

-   Validate user input.
-   Sanitize text before rendering.
-   Do not expose API keys in client-side code.
-   Rate-limit public AI endpoints if used.
-   Avoid collecting unnecessary personal data.
-   Do not store uploaded images without explicit consent.
-   Explain any third-party processing.
-   Provide a clear way to reset local visitor preferences.
-   Use HTTPS in deployment.

------------------------------------------------------------------------

# 13. Accessibility and Inclusive Design

Accessibility is a core product requirement, not a final polish task.

Minimum requirements: - Semantic HTML for all text and controls. -
Keyboard-accessible navigation. - Visible focus state. - Sufficient text
contrast. - Captions or transcripts for media. - Alt text for meaningful
images. - Reduced-motion support. - No information communicated by
colour alone. - Text alternatives for 3D exhibits. - A fully usable 2D
mode. - Responsive layout and touch-friendly controls. - Clear language,
with technical terms explained.

Test with keyboard-only navigation and at least one screen-reader
workflow where possible.

------------------------------------------------------------------------

# 14. Content and Localization Strategy

The content model should support multiple languages even if the first
release uses one language.

Recommended initial language: - English or French, depending on the
team's delivery strategy.

Potential later languages: - French. - English. - Arabic.

Rules: - Do not hard-code user-facing text inside 3D scene components. -
Keep content in structured data. - Use translation keys or localized
content files. - Ensure Arabic layouts can support right-to-left
direction. - Avoid text embedded directly in images where possible.

------------------------------------------------------------------------

# 15. Hackathon Delivery Strategy

A large concept must be delivered as a stable, demonstrable MVP. The
team should prioritize a coherent visitor journey over the number of
unfinished features.

## 15.1 MVP --- Must Have

1.  A polished landing page.
2.  A working museum entry.
3.  A central atrium or convincing 3D museum scene.
4.  A navigable timeline covering 2006--2046.
5.  Clear historical/future separation.
6.  At least three complete thematic galleries.
7.  At least one high-quality interactive exhibit per implemented
    gallery.
8.  Evidence status labels and source links.
9.  A usable 2D fallback.
10. Responsive behaviour.
11. A working critical-thinking module if required by the selected
    challenge.
12. A working digital-sobriety monitor if required by the selected
    challenge.

## 15.2 Should Have

-   All ten thematic galleries represented.
-   Optional visitor avatar.
-   Saved discoveries.
-   Gallery-specific sound design with mute control.
-   AI museum guide using curated sources.
-   Search and filters.
-   More advanced 3D interactions.

## 15.3 Could Have

-   Photorealistic avatar reconstruction.
-   Multiplayer visitors.
-   Live collaborative tours.
-   Personalized AI-generated tours.
-   Complex physics interactions.
-   User-submitted exhibits.

These features should not be attempted until the MVP is stable.

## 15.4 Suggested implementation phases

### Phase 1 --- Foundation

-   Confirm the official competition requirements.
-   Create the Next.js project.
-   Define design tokens and typography.
-   Build the landing page and navigation.
-   Create the content schema.

### Phase 2 --- Museum shell

-   Build the atrium.
-   Add gallery entrances.
-   Implement movement and interaction.
-   Add a 2D fallback.

### Phase 3 --- Timeline and content

-   Generate all year markers from 2006 to 2046.
-   Add historical exhibits for 2006--2026.
-   Add clearly labelled research and scenario content for 2027--2046.
-   Add sources and evidence labels.

### Phase 4 --- Galleries

-   Build the first three complete galleries.
-   Add one polished exhibit interaction per gallery.
-   Add cross-links between related achievements.

### Phase 5 --- Competition challenges

-   Integrate the critical-thinking module.
-   Integrate the digital-sobriety monitor.
-   Test each against the official challenge wording.

### Phase 6 --- Quality and demo

-   Test desktop and mobile.
-   Test keyboard and 2D navigation.
-   Optimize asset loading.
-   Verify all factual claims.
-   Prepare a short guided demo path.
-   Ensure the deployment works from a clean browser session.

------------------------------------------------------------------------

# 16. Acceptance Criteria

The project is ready for demonstration when:

## Experience

-   A visitor can enter without creating an account.
-   The visitor can reach the atrium.
-   The visitor can navigate to a year directly.
-   The timeline includes all years from 2006 through 2046.
-   The visitor can enter a gallery and open an exhibit.
-   The visitor can understand the exhibit without needing 3D
    interaction.
-   The visitor can return to the main museum easily.

## Chronology and evidence

-   2006--2026 content is presented as historical only when supported by
    evidence.
-   2027--2036 content is labelled as research or plausible projection.
-   2037--2046 content is labelled as scenario or speculation.
-   No future scenario is presented as a confirmed fact.
-   Each factual exhibit has at least one relevant source.
-   Limitations and uncertainty are visible.

## Accessibility

-   A 2D alternative exists.
-   Core navigation works with a keyboard.
-   Reduced-motion preferences are respected.
-   Text remains readable on mobile.
-   3D failure does not make the content inaccessible.

## Performance and reliability

-   The landing page has useful content before the 3D scene finishes
    loading.
-   Gallery assets load progressively.
-   Missing assets do not crash the whole application.
-   Measurements shown by the digital-sobriety module are real and
    consistently defined.
-   The application can be deployed and opened from a clean browser
    session.

## Privacy

-   Profile creation is optional.
-   Photo upload is optional.
-   Visitors are told how their photo is used.
-   No unnecessary personal information is collected.

------------------------------------------------------------------------

# 17. Demo Narrative

A concise demonstration should tell one coherent story.

Suggested 3--4 minute path:

1.  **Welcome:** "Humanity has never stopped trying to solve its
    greatest challenges."
2.  **Enter:** The visitor enters the museum atrium.
3.  **Travel to 2006:** The timeline begins at the correct historical
    starting point.
4.  **Explore a historical achievement:** Open one well-sourced exhibit
    from 2006--2026.
5.  **Show a cross-disciplinary connection:** Link the exhibit to
    another gallery.
6.  **Enter the future zone:** Move to a 2030s or 2040s scenario and
    show the uncertainty label.
7.  **Critical thinking:** Demonstrate how a claim is assessed and why
    evidence matters.
8.  **Digital sobriety:** Show the real performance monitor and explain
    the optimization choices.
9.  **Closing:** "The museum does not tell us that the future is
    guaranteed. It reminds us that the future is something humanity
    builds together."

------------------------------------------------------------------------

# 18. Risks and Mitigation

  -----------------------------------------------------------------------
  Risk                    Impact                  Mitigation
  ----------------------- ----------------------- -----------------------
  Too much scope          Incomplete product      Build a coherent MVP
                                                  and prioritize a few
                                                  polished galleries

  Heavy 3D assets         Slow loading and poor   Compression, lazy
                          mobile experience       loading, 2D fallback

  Inaccurate historical   Loss of credibility     Source review and
  claims                                          editorial checklist

  Future speculation      Misleading experience   Mandatory evidence
  presented as fact                               labels and scenario
                                                  template

  AI hallucinations       False information       Curated sources,
                                                  visible citations,
                                                  explicit limitations

  Avatar feature consumes Delays core experience  Preset avatars first;
  time                                            photo feature optional

  Challenge modules feel  Weak overall product    Integrate them as
  disconnected                                    museum laboratories

  Measurement             Challenge               Follow official metric
  misunderstandings       non-compliance          definitions and test
                                                  real browser data

  Accessibility added too Exclusion and rework    Design accessible
  late                                            alternatives from the
                                                  beginning
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 19. Team Roles

A small team may combine roles, but ownership should be explicit.

  -----------------------------------------------------------------------
  Role                                Responsibilities
  ----------------------------------- -----------------------------------
  Product / Team Lead                 Scope, priorities, competition
                                      requirements, integration

  3D Developer                        Museum environment, navigation,
                                      assets, performance

  Frontend Developer                  Pages, components, responsive UI,
                                      state

  Content & Research Lead             Timeline, sources, exhibit writing,
                                      evidence labels

  AI / Backend Developer              Critical-thinking module, optional
                                      RAG guide, APIs

  UX / Visual Designer                Visual identity, interaction flows,
                                      accessibility
  -----------------------------------------------------------------------

Every feature must have one accountable owner.

------------------------------------------------------------------------

# 20. Instructions for an AI Development Agent

You are the senior product engineer responsible for implementing
HUMANITY 2046.

Follow these instructions strictly:

1.  Treat this document as the product specification.
2.  The core timeline is **2006--2046 inclusive**. Never change it to
    2026--2046.
3.  Build one coherent museum website. Do not create disconnected
    microsites for challenge modules.
4.  Do not fabricate historical achievements, dates, sources, statistics
    or research results.
5.  Do not present future scenarios as confirmed facts.
6.  Keep evidence status visible in the interface and in the data model.
7.  Make the 3D environment impressive but ensure the content remains
    usable in 2D.
8.  Do not make profile creation or photo upload mandatory.
9.  Do not implement photorealistic avatar generation unless the
    available technology, privacy approach and time budget support it.
10. Prioritize a stable end-to-end visitor journey over unfinished
    advanced features.
11. Optimize 3D assets and load them progressively.
12. Keep content separate from UI components.
13. Keep API keys and secrets on the server.
14. Do not claim performance or challenge compliance without actual
    measurements.
15. Before coding, inspect the existing repository and preserve working
    code where appropriate.
16. Work in small, testable stages.
17. After each stage, run the available checks and report what works,
    what remains and any blockers.
18. Do not silently remove existing features.
19. Use clear, maintainable TypeScript and reusable components.
20. When a requirement is ambiguous, state the assumption and choose the
    simplest implementation that preserves the product vision.

## Required first actions for the development agent

1.  Inspect the existing project and report its framework, structure and
    current state.
2.  Identify the official Nuit de l'Info challenge requirements that the
    team intends to satisfy.
3.  Propose a short implementation plan and identify risks.
4.  Define the content schema and evidence labels.
5.  Build the landing page and the basic museum navigation.
6.  Implement the complete 2006--2046 timeline structure.
7.  Add a small set of fully sourced exhibits before expanding the
    content.
8.  Integrate challenge modules into the main museum.
9.  Validate accessibility, performance and deployment.

------------------------------------------------------------------------

# 21. Final Product Definition

HUMANITY 2046 is a living museum about the human effort to understand
the world, overcome limitations and build a better future.

Its central message is not that technology alone will save humanity. It
is that meaningful progress emerges when knowledge, creativity,
responsibility and cooperation come together.

The visitor should leave with three ideas:

-   **The past proves what humanity has already achieved.**
-   **The present shows what humanity is still trying to solve.**
-   **The future depends on the choices humanity makes together.**

**HUMANITY 2046 --- The future is not an exhibit waiting to be
discovered. It is a story still being written.**
