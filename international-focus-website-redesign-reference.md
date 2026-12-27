# International Focus Website --- Corporate Website Redesign & Rebuild Brief

**Document purpose:** Single source of reference for the agreed redesign
direction, established facts, implementation decisions, technical
constraints, content requirements, and completion criteria.

**Project:** International Focus corporate website\
**Repository:** `Vertrix-Technology/international-focus-website`\
**Production website:** https://internationalfocus.mooo.com\
**Related e-commerce store:**
https://store-internationalfocus.mooo.com/\
**Working branch:** `feature/corporate-website-redesign`\
**Baseline commit:** `ba44c672e4a14538ab381ab3db9d3018dbb1b818`
(`ba44c67`)\
**Document date:** 26 December 2026\
**Status:** Discovery and strategy complete; Figma prototype
intentionally skipped; implementation not yet started.

------------------------------------------------------------------------

# 1. Project mandate

The work is a **complete redesign and rebuild of the existing corporate
website's experience**, not a sequence of cosmetic edits to isolated
sections.

The existing implementation is a source of factual content and a
technical foundation to inspect, not a visual design that must be
preserved. The new website should be designed and implemented as one
coherent experience, including:

-   A distinct visual identity and design system.
-   Intentional page compositions and editorial storytelling.
-   Purposeful motion, transitions and interaction details.
-   Strong, relevant imagery and image-led storytelling.
-   Responsive layouts across desktop, tablet and mobile.
-   Accessible interactions and readable content.
-   Clear navigation and conversion paths.
-   A consistent shared shell and reusable page patterns.
-   Production-quality implementation, testing and documentation.

Do not reduce the agreed redesign to replacing text, swapping colours,
or making small edits to the current components. Existing useful code
and factual content may be retained where appropriate, but the new
visual experience must be implemented deliberately across the site.

## 1.1 Desired quality

The finished result should feel like a considered, professionally
art-directed engineering organisation website. It must not look like:

-   A generic AI-generated corporate template.
-   A generic SaaS landing page.
-   A stock-photo collage with unrelated decorative elements.
-   A conventional holding-company website that implies legal
    relationships that do not exist.
-   A highly technical interface that loses the human story behind
    International Focus.
-   An over-designed page full of gratuitous animation, effects,
    gradients or visual clutter.

The design should balance confidence, character, warmth, clarity and
technical credibility.

## 1.2 What success means

A first-time visitor should quickly understand:

1.  What International Focus is.
2.  Why it exists and how its founding story still informs its work.
3.  How it supports students, young engineers and emerging innovators.
4.  What Oblivion Technologies does.
5.  What Altair Unmanned Technologies does.
6.  That the businesses operate independently while being connected by
    the International Focus identity.
7.  How to make contact or visit the separate e-commerce store.

------------------------------------------------------------------------

# 2. Established facts and content rules

These are confirmed project facts. Treat them as the content source of
truth unless the user supplies an explicit correction.

## 2.1 International Focus identity

-   International Focus is a shared identity connecting independently
    operating businesses.
-   It is **not** a legally registered holding company or parent
    company.
-   Do not describe the businesses as subsidiaries.
-   Do not imply shared legal ownership, a parent-subsidiary structure,
    or a single legal corporate identity.
-   Each business has its own area of expertise, responsibilities and
    operations.
-   The founding story remains relevant to International Focus's
    identity today. It must not be relegated to a minor historical
    footnote.

## 2.2 Founding story and purpose

International Focus began with a shared ambition among graduate
engineers in Ghana to bridge the gap between academic learning and
practical engineering: building, testing and applying what people learn.

The early focus included supporting students and emerging innovators
near the end of their academic journey with practical guidance in areas
such as electronics project development, circuit design, simulation,
embedded systems, robotics, automation, programming and prototype
development.

The continuing purpose is to connect knowledge with practical
application and help people develop the confidence and capability to
work on real engineering challenges.

Preserve the substance of this story. Do not invent a founding date,
named founders, participant numbers, funding, awards, partners,
milestones or measurable outcomes.

## 2.3 People development --- confirmed current activity areas

International Focus actively supports students, young engineers and
emerging innovators through:

-   Mentorship sessions.
-   Student training.
-   Internships.
-   Engineering workshops.
-   Project collaborations.
-   Practical demonstrations.
-   Support for student-led projects.

These activities must be visible and understandable on the redesigned
website, particularly on the homepage. Do not invent programme names,
schedules, participant numbers, institutions, outcomes or specific
partnerships.

## 2.4 Oblivion Technologies

**Focus:** Electronics and embedded engineering.

Confirmed areas of work:

-   Electronics engineering.
-   Embedded systems.
-   Internet of Things (IoT) and connected technologies.
-   Hardware development.
-   Firmware development.
-   Prototyping.

The current site describes work connecting hardware, firmware and
connected technologies to practical applications. Preserve the factual
meaning without inventing products, clients, deployments, certifications
or project outcomes.

## 2.5 Altair Unmanned Technologies

**Focus:** UAV engineering and unmanned aviation.

Confirmed areas of work:

-   UAV engineering.
-   Drone development and manufacturing.
-   Pilot training.
-   Aircraft maintenance.
-   Flight testing.

The existing positioning includes the headline:

> We build drones. Then we teach Africa to fly them.

The current profile also states that the people who design and
flight-test its aircraft are the ones who teach on them. The user has
confirmed the existing site details are accurate. Preserve this claim
and its meaning; do not repeatedly ask the user to reconfirm it.

Do not invent aircraft models, flight records, operational approvals,
clients, partnerships, locations, safety certifications or measurable
results.

## 2.6 Related e-commerce store

The store is a separate commercial destination:

https://store-internationalfocus.mooo.com/

The corporate website should explain International Focus and its
businesses. It should **not** duplicate the store's product catalogue,
shopping cart or checkout.

The **Visit Store** CTA must be visually distinct from ordinary
navigation links.

Required placements:

-   Header: prominent Visit Store CTA, separated visually from the main
    navigation.
-   Homepage: contextual store feature or CTA that makes sense within
    the wider story.
-   Footer: secondary route to the store.
-   Mobile: accessible, discoverable store route without overcrowding
    the navigation.

Use the exact URL above. Do not replace it with an invented route or an
assumed internal page.

## 2.7 Existing legal and contact facts

-   The contact form currently performs client-side validation only.
-   It is not connected to a backend or contact API.
-   A valid form submission must not be represented as an enquiry
    successfully sent.
-   Do not invent an endpoint, backend contract, delivery guarantee or
    success state.
-   Privacy Policy contains placeholders for the responsible website
    operator and verified privacy contact.
-   Legal pages distinguish the shared International Focus identity from
    the independently operating businesses.
-   Terms state that the corporate site is informational and that the
    store and individual businesses may have separate terms.
-   Ghana is stated as the governing jurisdiction in the current Terms
    of Use.
-   Do not invent missing legal operator details, privacy contacts,
    registration information or legal commitments.
-   Legal review remains outstanding.

------------------------------------------------------------------------

# 3. Creative direction

## 3.1 Selected direction: The Engineering Journal

The selected direction is **The Engineering Journal**, evolved with
technical precision from The Engineering Atlas and restrained expressive
energy from Built from Curiosity.

The design should combine:

-   Editorial storytelling.
-   Human warmth.
-   Technical credibility.
-   Strong typographic hierarchy.
-   Asymmetric but controlled composition.
-   Intentional image crops and layouts.
-   Thoughtful use of whitespace.
-   Restrained technical annotations, captions, numbering and
    diagram-inspired details.
-   Brand accents used with purpose rather than everywhere.

It should feel like an established, thoughtful engineering organisation
with a human story, not a retro publication or a generic technology
company.

## 3.2 Supporting influences

**From The Engineering Atlas:**

-   Structured information.
-   Grid discipline.
-   Technical labels and annotations.
-   Precision and clarity.
-   Carefully used diagrams and technical visual language.

**From Built from Curiosity:**

-   Expressive but restrained brand accents.
-   Strong photography.
-   Energetic composition where it helps communicate the story.
-   A clear sense of movement from learning and ideas to practical
    application.

## 3.3 Visual rhythm

-   Predominantly warm, light backgrounds.
-   Occasional dark sections to create depth and emphasis.
-   White surfaces where they improve clarity.
-   Brand colours used as intentional accents.
-   Avoid making every section a card or boxed panel.
-   Vary section composition so the page has a deliberate visual rhythm.
-   Do not make the site uniformly sparse, cold, dark or technical.

## 3.4 Nostalgia and character

"Nostalgic" means depth, character, warmth and tactile/editorial
quality. It does **not** mean vintage, retro, dated or skeuomorphic
styling.

------------------------------------------------------------------------

# 4. Brand and design-system foundations

## 4.1 Official logo colours

The inspected official logo SVG uses these colours:

-   `#017798`
-   `#2190A6`
-   `#53A8B4`
-   `#FE7721`
-   `#FE9A37`
-   `#FEB20C`

These are the verified logo palette. They should guide the brand accent
system. Do not assume the existing Tailwind token values are the exact
official logo values.

The existing tokens currently use:

-   `--color-brand-teal: #00808b`
-   `--color-brand-aqua: #00a9b5`
-   `--color-brand-orange: #f7941e`
-   `--color-brand-yellow: #ffc20e`
-   `--color-charcoal: #1a1a1a`
-   `--color-surface: #f9fafb`
-   `--color-border-subtle: #e5e7eb`

The redesign should reconcile the design tokens with the official logo
palette while maintaining usable contrast and a coherent interface. Do
not blindly replace every current colour without checking contrast and
actual usage.

## 4.2 Proposed supporting palette

These are art-direction proposals, not existing official brand colours.
Validate and implement them as design tokens if they remain appropriate:

-   Warm paper: `#F5F3ED`
-   Charcoal: `#202629`
-   Body text: `#50585B`
-   Muted text: `#777F81`
-   Border: `#E5E5E0`
-   White: `#FFFFFF`

Suggested overall balance: approximately 65% warm/light surfaces, 20%
white and 15% charcoal/dark sections. This is a visual guide, not a
rigid per-page formula.

## 4.3 Typography

Use deliberate typographic roles:

1.  **Editorial display face:** distinctive, confident headlines and
    selected statements.
2.  **Modern sans-serif:** navigation, body text, controls, captions and
    functional UI.
3.  **Restrained monospace:** technical labels, section numbering,
    metadata or annotations where appropriate.

Typography must remain readable and performant. Check font licensing,
supported weights, loading strategy and fallback stacks. Avoid loading
excessive weights or multiple families without a clear design reason.

Previously discussed sizing guidance:

  Role                          Desktop guidance   Mobile guidance
  --------------------------- ------------------ -----------------
  Homepage hero headline               64--80 px         40--48 px
  Page headline                        56--68 px         38--44 px
  Section heading                      40--48 px         30--36 px
  Body copy                            16--18 px         15--17 px
  Eyebrow / technical label            11--12 px         11--12 px

Treat these as starting ranges. Final sizes, line lengths and responsive
scaling must be judged in the actual layouts.

## 4.4 Layout system

-   Preserve a clear maximum content width; the existing site uses a
    90rem / 1440px maximum.
-   Use consistent page gutters that scale with the viewport.
-   Use a 12-column desktop grid where it materially helps composition.
-   Simplify the grid for tablet and mobile.
-   Define a coherent spacing scale and reusable layout primitives.
-   Use asymmetry deliberately, not randomly.
-   Avoid unnecessary nested containers and inconsistent one-off spacing
    values.
-   Reuse existing `Container` and `Section` primitives if they remain
    suitable; improve them only when the design system requires it.

## 4.5 Current styling files

`src/styles/tokens.css` currently defines Tailwind theme tokens and root
variables. `src/index.css` imports Tailwind and tokens and provides:

-   Global box sizing.
-   Minimum 320px viewport width.
-   Smooth scrolling.
-   Body defaults.
-   Inherited form-control font.
-   Link/button tap-highlight behaviour.
-   Focus-visible outline.
-   Selection styling.
-   Reduced-motion overrides.

These files have been inspected. The current design tokens are a
starting point, not a finished redesign system.

------------------------------------------------------------------------

# 5. Information architecture and navigation

## 5.1 Site structure

Retain the established page destinations unless implementation
inspection reveals a concrete routing issue:

-   `/` --- Home.
-   `/about` --- About International Focus.
-   `/companies` --- Companies overview.
-   `/companies/oblivion-technologies` --- Oblivion Technologies
    profile.
-   `/companies/altair-unmanned-technologies` --- Altair Unmanned
    Technologies profile.
-   `/contact` --- Contact.
-   `/privacy-policy` --- Privacy Policy.
-   `/terms-of-use` --- Terms of Use.
-   Wildcard route --- Not Found.

## 5.2 Page roles

**Home:** Introduce International Focus, communicate its purpose and
founding story, foreground people development, introduce the independent
businesses, show the connection between knowledge and application, and
direct visitors to the store or contact.

**About:** Explain the organisation's identity, founding story, ongoing
purpose, philosophy, vision, mission and values in greater depth. Avoid
simply repeating the homepage.

**Companies:** Explain the relationship between the shared identity and
independent businesses, then introduce each business and its specialist
focus.

**Company profiles:** Give each business its own distinct visual
personality and clear explanation of its capabilities while maintaining
shared site foundations.

**Contact:** Make it easy to understand how to get in touch while
remaining truthful about the form's current backend status.

**Legal pages:** Preserve accurate legal distinctions and unresolved
placeholders. Do not fabricate missing information.

**Not Found:** Provide a useful recovery path and retain correct
indexing behaviour.

## 5.3 Header navigation

The intended navigation includes:

-   Home (the logo may continue to link to Home).
-   About.
-   Companies.
-   Contact.
-   A visually distinct **Visit Store** CTA.

The desktop header should be balanced and uncluttered. The store CTA
should not look like an ordinary text navigation item.

On mobile, maintain a clear, accessible menu and a discoverable store
route without crowding the header or menu.

------------------------------------------------------------------------

# 6. Homepage content and composition

The homepage must tell a coherent story, not read like a collection of
unrelated feature sections.

## 6.1 Agreed narrative

Three complementary dimensions:

1.  **Develop people:** Support students, young engineers and emerging
    innovators through mentorship, training, collaboration and practical
    opportunities.
2.  **Advance engineering:** Develop and deliver practical solutions
    through Oblivion Technologies and Altair Unmanned Technologies.
3.  **Connect ideas to application:** Create opportunities for
    knowledge, experimentation and engineering practice to meet
    real-world needs.

Working central message:

> From knowledge to capability. From ideas to real-world engineering.

This is a strategic message, not a requirement to use it verbatim in
every section.

## 6.2 Homepage section sequence

1.  **Editorial hero**
    -   Strong editorial headline.
    -   Concise explanation of International Focus.
    -   Large, relevant engineering image.
    -   Clear routes to explore companies and discover the story.
    -   Responsive split composition on desktop; intentional stacked
        composition on smaller screens.
    -   No text embedded inside the image.
2.  **Organisation identity**
    -   Explain the shared International Focus identity.
    -   Make independent operations clear without turning the section
        into a legal disclaimer.
3.  **Founding story**
    -   Prominent, emotionally grounded section.
    -   Explain the graduate-engineer beginnings in Ghana and the gap
        between academic knowledge and practical application.
    -   Show that this purpose continues today.
    -   A darker section may create contrast and depth.
4.  **People development**
    -   A prominent section, not a minor footer-like mention.
    -   Clearly present mentorship, student training, internships,
        engineering workshops, project collaborations, practical
        demonstrations and support for student-led projects.
    -   Use meaningful imagery and a considered layout.
    -   Do not invent numbers, programme names or results.
5.  **Engineering businesses**
    -   Feature Oblivion Technologies and Altair Unmanned Technologies.
    -   Give each a distinct visual treatment and relevant imagery.
    -   Explain each area of expertise.
    -   Make the independent-business distinction clear.
6.  **Practical application**
    -   Connect knowledge, experimentation and engineering practice to
        real-world needs.
    -   Do not invent case studies or claim unverified project outcomes.
7.  **Visit Store**
    -   Distinct, contextual feature.
    -   Link to the exact e-commerce URL.
    -   Do not recreate shopping functionality.
8.  **Contact invitation**
    -   Clear invitation to enquire, connect or collaborate.
    -   Link to Contact.
9.  **Footer**
    -   Useful navigation, company links, social links and secondary
        Visit Store route.

## 6.3 Homepage acceptance

-   [ ] A first-time visitor can identify International Focus and its
    purpose quickly.
-   [ ] The founding story is prominent and connected to the present.
-   [ ] All seven confirmed people-development activity areas are
    represented accurately.
-   [ ] Oblivion and Altair are clearly differentiated.
-   [ ] Independent operations are not misrepresented.
-   [ ] Practical application is communicated without invented proof
    points.
-   [ ] Visit Store is distinct and links to the exact store URL.
-   [ ] Contact route is obvious.
-   [ ] Desktop, tablet and mobile compositions are intentional, not
    merely compressed.
-   [ ] Imagery supports the story and is not falsely represented as
    actual company work.

------------------------------------------------------------------------

# 7. About page requirements

The About page should deepen the story introduced on Home.

Preserve the existing factual content:

-   International Focus connects independent businesses with distinct
    expertise.
-   Its origin among graduate engineers in Ghana.
-   The intention to bridge academic learning and practical engineering.
-   Support for students and emerging innovators near the end of their
    academic journey.
-   Practical guidance in electronics project development, circuit
    design, simulation, embedded systems, robotics, automation,
    programming and prototype development.
-   The continuing emphasis on practical problem-solving.

Preserve the existing vision:

> To be a world-class organization and a catalyst for effective
> innovation, engineering solutions, and positive impact in the society
> and beyond.

Preserve the existing mission:

> To engineer innovative solutions and deliver exceptional services that
> solve real-world problems, drive progress, and create lasting impact
> in the communities we serve.

Preserve the existing values and their intended meaning:

-   Integrity.
-   Innovation.
-   Excellence.
-   Impact.
-   Collaboration.
-   Accountability.
-   Respect.

The page should also retain the existing forward-looking direction:
curiosity, practical thinking, better ways of doing things and creating
value through engineering.

Requirements:

-   [ ] The founding story is given appropriate depth.
-   [ ] The current purpose is clearly connected to the founding
    motivation.
-   [ ] The page does not simply duplicate the homepage.
-   [ ] Vision, mission and values remain accurate.
-   [ ] The page is visually consistent with the selected creative
    direction.
-   [ ] Mobile reading flow and heading hierarchy are deliberate.

------------------------------------------------------------------------

# 8. Companies overview and profile requirements

## 8.1 Companies overview

The page should:

-   Explain that International Focus connects independent businesses.
-   State that each company manages its own operations and specialist
    work.
-   Present Oblivion and Altair with distinct imagery and descriptions.
-   Help visitors understand which company is relevant to their
    interests.
-   Link to each full profile.
-   Avoid language that implies subsidiaries or a parent-company legal
    structure.

## 8.2 Oblivion Technologies profile

Preserve its electronics and embedded engineering focus and the six
capability areas:

1.  Electronics engineering.
2.  Embedded systems.
3.  Connected technologies / IoT.
4.  Hardware development.
5.  Firmware development.
6.  Prototyping.

Use relevant imagery such as circuit design, electronic components,
embedded hardware, development boards or prototype work. Images must not
be presented as actual Oblivion projects unless they are supplied and
verified as such.

## 8.3 Altair Unmanned Technologies profile

Preserve its unmanned aviation focus and capability areas:

1.  UAV engineering.
2.  Drone development.
3.  Pilot training.
4.  Maintenance.
5.  Flight testing.

Use relevant aviation/UAV imagery, with appropriate care around
authenticity. Preserve the current headline and training narrative.

## 8.4 Profile design

-   Shared International Focus foundations.
-   Distinct personalities for Oblivion and Altair.
-   Different visual emphasis should arise from the actual disciplines,
    not arbitrary colour changes alone.
-   Strong hero composition with relevant imagery.
-   Clear capability hierarchy.
-   Useful transitions between overview and profile pages.
-   Avoid icon-only hero compositions as the primary visual storytelling
    device.
-   Avoid inventing client work, aircraft, hardware, products or project
    outcomes.

Acceptance:

-   [ ] Both businesses have distinct, coherent profile experiences.
-   [ ] All confirmed capability areas are represented.
-   [ ] Descriptions retain their factual meaning.
-   [ ] Independent operations are communicated accurately.
-   [ ] Images are relevant, replaceable and honestly described.
-   [ ] Internal navigation works across all company routes.

------------------------------------------------------------------------

# 9. Imagery and asset strategy

## 9.1 Principles

-   Imagery is part of the storytelling and art direction, not
    decoration.
-   Use large, intentional compositions and considered crops.
-   Match images to the relevant engineering discipline or human
    activity.
-   Do not use an image merely because it looks technologically
    impressive.
-   Do not present stock imagery as actual International Focus people,
    events, projects, aircraft or products.
-   The user has authentic images and intends to replace temporary
    public images manually later.
-   Temporary images should therefore be easy to identify and replace.

## 9.2 Proposed image directory

Use an organised, central location such as:

``` text
public/
└── images/
    ├── home/
    │   ├── hero-engineering.jpg
    │   ├── founding-story.jpg
    │   ├── student-development.jpg
    │   └── practical-workshop.jpg
    ├── oblivion/
    │   ├── electronics-engineering.jpg
    │   ├── embedded-systems.jpg
    │   └── prototyping.jpg
    ├── altair/
    │   ├── uav-engineering.jpg
    │   ├── aircraft-maintenance.jpg
    │   └── flight-testing.jpg
    └── shared/
        └── store-feature.jpg
```

This is a proposed structure, not a claim that these files already
exist. Confirm actual assets before referencing them.

Centralise image paths or image metadata rather than scattering
third-party image URLs across components.

## 9.3 Existing image assets

The inspected repository contains:

-   `public/international-focus-logo.svg`
-   `public/international-focus-logo.png` --- 506 × 493.
-   `public/international-focus.jpg` --- 1080 × 1080.
-   `src/assets/hero.png` --- 343 × 361.
-   `public/favicon.svg`
-   `public/icons.svg`

Inspect the actual visual content of existing raster assets before
assigning them to a specific story or page.

The official logo SVG should be used as the brand source where
appropriate.

## 9.4 Image implementation requirements

-   [ ] Images are organised by purpose.
-   [ ] Temporary imagery is clearly documented and replaceable.
-   [ ] Image paths are centralised.
-   [ ] No broken or guessed asset paths.
-   [ ] Appropriate alternative text is provided.
-   [ ] Decorative images use empty alt text where appropriate.
-   [ ] Intrinsic dimensions or aspect ratios prevent layout shift.
-   [ ] Responsive image sizes are used where beneficial.
-   [ ] Below-the-fold images are lazy-loaded where appropriate.
-   [ ] Hero/LCP imagery is not accidentally lazy-loaded.
-   [ ] Image crops and focal points are checked at all breakpoints.
-   [ ] No stock image is misrepresented as authentic company work.
-   [ ] Image licensing and attribution requirements are respected.

------------------------------------------------------------------------

# 10. Motion, transitions and interaction design

Motion and interaction were part of the redesign brief from the
beginning. They must not be omitted or reduced to incidental
hover-colour changes.

Use motion to clarify hierarchy, guide attention, create continuity and
give the experience character.

Potential motion treatments, selected according to the final
composition:

-   Subtle hero entrance sequence.
-   Carefully timed text and image reveals.
-   Scroll-triggered section entrances where they genuinely aid
    storytelling.
-   Image mask or crop reveals.
-   Refined hover states on company features and links.
-   Small directional movement on arrows and interactive affordances.
-   Smooth menu opening and closing.
-   Page/section transitions where appropriate and technically sound.
-   Subtle movement in technical annotations or graphic details where it
    adds meaning.

Rules:

-   Motion must feel deliberate, refined and restrained.
-   Avoid autoplay video.
-   Avoid excessive scroll effects.
-   Avoid parallax or continuous animation that distracts from content.
-   Avoid animating every element.
-   Do not make content inaccessible while waiting for an animation.
-   Respect `prefers-reduced-motion`.
-   Maintain keyboard accessibility and predictable focus.
-   Avoid layout shifts caused by animation.
-   Do not make essential information dependent on motion.
-   Test performance on realistic mobile devices and slower connections.

Motion acceptance:

-   [ ] The hero has a considered entrance or reveal treatment.
-   [ ] Important section transitions/reveals are implemented where
    appropriate.
-   [ ] Interactive elements have coherent hover, focus, active and
    open/closed states.
-   [ ] Motion timing and easing are consistent.
-   [ ] Reduced-motion preferences are respected.
-   [ ] No distracting or unnecessary continuous effects.
-   [ ] No content is hidden or unusable when animation is disabled.
-   [ ] Motion does not cause layout shift or unacceptable performance
    degradation.

------------------------------------------------------------------------

# 11. Responsive design

Responsive behaviour must be designed deliberately, not left to
automatic stacking alone.

Required breakpoints/contexts:

-   Wide desktop.
-   Standard desktop.
-   Tablet / narrow laptop.
-   Mobile.
-   Narrow mobile down to the existing 320px minimum viewport.

Key expectations:

-   Hero: split composition on larger screens; readable stacked
    composition on mobile.
-   Editorial story sections: balanced image/text layout on desktop;
    logical reading order on mobile.
-   People-development content: multi-column layout on wide screens,
    reduced columns on tablet, readable single-column or compact layout
    on mobile.
-   Company features: side-by-side where space allows; stacked with
    adequate separation on mobile.
-   Header: desktop navigation and distinct store CTA; accessible mobile
    menu and store route.
-   Footer: columns adapt without awkward orphaned items.
-   Images: crops and focal points adapt to viewport.
-   Typography: scales without clipping, awkward wraps or oversized
    mobile headlines.
-   Interactive targets: comfortable touch size and spacing.
-   No horizontal overflow.

Responsive acceptance:

-   [ ] 320px wide.
-   [ ] 375--390px mobile.
-   [ ] 768px tablet.
-   [ ] 1024px narrow desktop/tablet landscape.
-   [ ] 1280px desktop.
-   [ ] 1440px and wider.
-   [ ] No horizontal scrolling or clipped content.
-   [ ] Navigation remains usable.
-   [ ] Text remains readable.
-   [ ] Images retain useful focal points.
-   [ ] Layouts look intentionally composed at each size.

------------------------------------------------------------------------

# 12. Accessibility and usability

Target **WCAG 2.2 AA**.

Requirements include:

-   Semantic landmarks and heading hierarchy.
-   Keyboard-accessible navigation and controls.
-   Visible focus indicators.
-   Sufficient text and UI contrast.
-   Meaningful accessible names for icon-only controls.
-   Appropriate alt text and decorative-image handling.
-   Form labels, instructions and field errors associated with inputs.
-   Errors communicated in text, not colour alone.
-   Focus management for menus and validation errors.
-   Escape-key support for dismissible navigation overlays where
    appropriate.
-   Touch targets and spacing suitable for mobile use.
-   Reduced-motion support.
-   No essential content available only on hover.
-   Links and buttons use the correct semantic element.
-   External links that open new tabs identify that behaviour
    accessibly.
-   Avoid inaccessible custom controls when native controls are
    sufficient.

Accessibility acceptance:

-   [ ] Keyboard-only navigation tested.
-   [ ] Focus order is logical.
-   [ ] Focus is visible on all interactive elements.
-   [ ] Navigation menu can be opened, used and closed by keyboard.
-   [ ] Escape closes the mobile menu where appropriate.
-   [ ] Focus is not lost behind an open menu.
-   [ ] Headings and landmarks are logical.
-   [ ] Images have appropriate alt treatment.
-   [ ] Contrast checked for text, controls and interactive states.
-   [ ] Forms have accessible labels and errors.
-   [ ] Reduced-motion behaviour tested.
-   [ ] No essential hover-only interaction.

------------------------------------------------------------------------

# 13. Performance, SEO and technical quality

## 13.1 Performance

Performance should be considered during implementation, not postponed
until the end.

Targets and practices:

-   Aim for Core Web Vitals good thresholds, including LCP at or below
    2.5 seconds at the 75th percentile where field data is available.
-   Optimise hero imagery and other large assets.
-   Use modern, appropriately compressed image formats where practical.
-   Avoid unnecessarily large images and font payloads.
-   Lazy-load below-the-fold imagery.
-   Avoid unnecessary dependencies and heavy animation libraries.
-   Prevent layout shifts with image dimensions/aspect ratios and stable
    layout.
-   Avoid rendering-blocking or expensive effects without clear benefit.
-   Keep motion smooth on mobile hardware.

## 13.2 SEO and metadata

Preserve and verify:

-   Page-specific titles and descriptions.
-   Canonical URL behaviour.
-   Open Graph and social metadata.
-   Correct production origin: `https://internationalfocus.mooo.com`.
-   Sitemap and robots configuration.
-   Sensible heading hierarchy.
-   Descriptive internal links.
-   Not Found page `noindex, nofollow` behaviour.
-   No accidental canonical URL on the Not Found page.

Do not invent structured business details, reviews, addresses, awards or
other SEO claims.

## 13.3 Existing technical stack

Retain the current stack unless a concrete, documented need justifies a
change:

-   React 19.
-   TypeScript.
-   Vite.
-   Tailwind CSS 4.
-   React Router 7.
-   Lucide React.
-   React Icons.

Existing project scripts include:

-   `npm run dev`
-   `npm run build` --- runs TypeScript build checks and Vite build.
-   `npm run lint`
-   `npm run preview`

Do not add dependencies simply because they are fashionable. If a new
dependency is genuinely needed, explain why, check compatibility and
impact, and keep the change scoped.

------------------------------------------------------------------------

# 14. Existing implementation audit and preservation notes

The repository is not a blank slate. Reuse useful architecture and
factual content, but do not allow the existing visual implementation to
dictate the redesign.

## 14.1 Existing architecture

Relevant files observed:

``` text
src/
├── main.tsx
├── app/
│   └── App.tsx
├── index.css
├── styles/
│   └── tokens.css
├── features/
│   ├── home/
│   │   ├── pages/HomePage.tsx
│   │   └── components/HomeSections.tsx
│   ├── about/
│   │   ├── pages/AboutPage.tsx
│   │   └── components/AboutSections.tsx
│   ├── companies/
│   │   └── pages/CompaniesPages.tsx
│   ├── contact/
│   │   └── pages/ContactPage.tsx
│   ├── legal/
│   │   ├── pages/PrivacyPolicyPage.tsx
│   │   └── pages/TermsOfUsePage.tsx
│   └── not-found/
│       └── pages/NotFoundPage.tsx
└── shared/
    ├── components/
    │   ├── SiteHeader.tsx
    │   └── SiteFooter.tsx
    └── layout/
        ├── SiteLayout.tsx
        ├── Container.tsx
        └── Section.tsx
```

The exact current tree should be rechecked before implementation if the
working tree changes.

## 14.2 Useful foundations to retain where appropriate

-   Feature-based page organisation.
-   Shared site layout.
-   Existing route destinations.
-   Container and Section primitives.
-   Brand asset files.
-   Metadata management in SiteLayout.
-   Existing responsive navigation behaviour where it remains suitable.
-   Reduced-motion global CSS foundation.
-   Focus-visible styling.
-   Existing factual content and capability descriptions.
-   Existing contact validation and honest backend notice.
-   Legal independence distinction.
-   Not Found indexing behaviour.

## 14.3 Current header audit

`src/shared/components/SiteHeader.tsx` currently:

-   Uses React state, refs and effects.
-   Has About and Companies desktop/mobile links.
-   Uses a Contact CTA labelled "Get in touch".
-   Logo links to Home.
-   Has a responsive mobile menu.
-   Handles Escape to close the menu and return focus to the menu
    button.
-   Closes the menu when the viewport crosses the desktop breakpoint.
-   Has no Visit Store CTA.
-   Uses the existing logo PNG.

Redesign requirements:

-   Preserve or improve keyboard and focus behaviour.
-   Include the distinct Visit Store CTA.
-   Ensure the mobile store route is accessible without overcrowding the
    menu.
-   Consider explicit Home navigation if it improves usability.
-   Keep header layout responsive and visually balanced.

## 14.4 Current footer audit

`src/shared/components/SiteFooter.tsx` currently:

-   Contains the International Focus logo and short description.
-   Has Explore links.
-   Has company profile links.
-   Has social links for X, Facebook, Instagram, TikTok and WhatsApp
    Channel.
-   Has a Contact CTA.
-   Does not link to the store.
-   Contains a mojibake separator rendered as `Â·`.

Redesign requirements:

-   Preserve existing social URLs unless verified changes are required.
-   Include the secondary Visit Store route.
-   Retain useful company and legal links.
-   Correct the encoding issue.
-   Rework the layout and hierarchy to fit the new design system.

## 14.5 Current companies page audit

`src/features/companies/pages/CompaniesPages.tsx` currently includes:

-   Companies overview hero.
-   Explanation of the shared direction and independent operations.
-   Directory cards for Oblivion and Altair.
-   Company closing CTA.
-   Company profile data.
-   Profile hero and capability sections.
-   Profile closing sections.

The current design is primarily icon-led. The redesign should introduce
appropriate imagery and stronger editorial composition while preserving
factual descriptions and capability areas.

## 14.6 Current contact page

The inspected portion shows:

-   Client-side form state and validation.
-   Field errors.
-   Focus to the first invalid field.
-   A truthful notice when details are valid but the form is not
    connected.
-   Fields for full name, email, optional organisation, enquiry type,
    subject and message.
-   Privacy link and contact context.

Preserve this behaviour unless a real API contract is supplied. Never
show a false success state.

## 14.7 Current legal and Not Found pages

-   Privacy Policy contains placeholders for responsible operator and
    privacy contact.
-   Terms explain the independent-business relationship.
-   Not Found sets `noindex, nofollow` and removes canonical metadata.
-   Not Found contains the same `Â·` encoding issue.
-   Preserve legal accuracy and indexing behaviour.
-   Correct encoding defects when those files are redesigned.

## 14.8 Current design tokens and global CSS

`src/styles/tokens.css` currently contains the brand tokens and root
variables listed in Section 4.

`src/index.css` currently imports Tailwind and tokens and provides
global reset, typography, focus, selection and reduced-motion defaults.

These files are the first implementation target. Rework them as a
coherent design system rather than layering scattered overrides over the
existing tokens.

------------------------------------------------------------------------

# 15. Implementation approach and milestone sequence

The discovery, content audit and design strategy are complete. The Figma
prototype was explicitly skipped by the user. Proceed to implementation
without claiming that a Figma prototype exists.

Work in controlled milestones. Do not attempt an uncontrolled rewrite of
every page in one change.

## Milestone 0 --- Pre-implementation baseline

-   [ ] Confirm branch is `feature/corporate-website-redesign`.
-   [ ] Confirm working tree status before edits.
-   [ ] Confirm baseline commit remains the expected starting point, or
    document any changes since the audit.
-   [ ] Inspect current files before modifying them.
-   [ ] Preserve unrelated work and untracked files.
-   [ ] Confirm no unexpected changes have appeared.
-   [ ] Do not run destructive cleanup commands.

## Milestone 1 --- Design foundation and shared primitives

Scope:

-   Refine `src/styles/tokens.css`.
-   Refine `src/index.css`.
-   Define official brand accents and supporting surfaces.
-   Define typography roles and font-loading strategy.
-   Establish spacing, content width, layout and responsive conventions.
-   Establish shared button/link/focus/interaction conventions.
-   Review Container and Section primitives and adjust only where
    required.
-   Establish motion tokens or shared motion conventions if useful.
-   Avoid premature page-specific styling.

Completion checklist:

-   [ ] Official logo colours are represented accurately in the token
    system.
-   [ ] Supporting colours are coherent and have adequate contrast.
-   [ ] Typography roles, font files/URLs and fallbacks are settled.
-   [ ] Font loading does not introduce unnecessary layout shift.
-   [ ] Spacing and content-width conventions are defined.
-   [ ] Responsive gutters work from 320px upward.
-   [ ] Focus-visible styling is clear.
-   [ ] Reduced-motion rules are preserved and effective.
-   [ ] Existing Tailwind utilities still compile correctly.
-   [ ] No widespread one-off overrides or duplicate tokens.
-   [ ] Lint and production build pass.
-   [ ] Visual foundation has been checked in browser at representative
    widths.

## Milestone 2 --- Image system and asset preparation

Scope:

-   Establish organised image directories.
-   Inspect existing images.
-   Select temporary, relevant and replaceable images.
-   Centralise asset references.
-   Record which images are temporary and which are authentic.

Completion checklist:

-   [ ] Image directory exists and is organised.
-   [ ] All referenced files exist.
-   [ ] Temporary assets are clearly identified.
-   [ ] Authentic assets are not confused with stock imagery.
-   [ ] Image path references are centralised.
-   [ ] Alt text strategy is applied.
-   [ ] Dimensions/aspect ratios are specified where appropriate.
-   [ ] Responsive and lazy-loading behaviour is considered.
-   [ ] Licensing/attribution obligations are respected.
-   [ ] No broken images in the site.

## Milestone 3 --- Shared site shell

Scope:

-   Header.
-   Desktop navigation.
-   Mobile navigation.
-   Distinct Visit Store CTA.
-   Footer.
-   Shared page background and layout integration.

Completion checklist:

-   [ ] Header reflects the selected visual direction.
-   [ ] Logo is clear and correctly proportioned.
-   [ ] Navigation routes work.
-   [ ] Visit Store uses the exact external URL.
-   [ ] Visit Store is visually distinct from ordinary navigation.
-   [ ] Mobile navigation is usable by touch and keyboard.
-   [ ] Escape closes the mobile menu where appropriate.
-   [ ] Focus management is correct.
-   [ ] Menu closes appropriately after route navigation and breakpoint
    changes.
-   [ ] Footer contains all required navigation routes.
-   [ ] Footer includes company profile links.
-   [ ] Footer preserves the verified social links.
-   [ ] Footer includes the secondary Visit Store link.
-   [ ] Encoding defects are corrected.
-   [ ] Header/footer work across all routes and breakpoints.

## Milestone 4 --- Homepage

Implement the agreed sequence in Section 6, including:

-   Editorial hero.
-   Identity.
-   Founding story.
-   People development.
-   Company features.
-   Practical application.
-   Visit Store.
-   Contact invitation.

Completion checklist: use every item in Section 6.3, plus the motion,
imagery, responsive and accessibility checklists.

## Milestone 5 --- About page

Implement the deeper narrative and preserve all established content.

Completion checklist: use every item in Section 7.

## Milestone 6 --- Companies overview and profiles

Implement the overview, Oblivion profile and Altair profile.

Completion checklist: use every item in Section 8.

## Milestone 7 --- Contact, legal and Not Found

Scope:

-   Contact page visual redesign while preserving honest form behaviour.
-   Privacy Policy presentation and placeholder transparency.
-   Terms of Use presentation and legal distinction.
-   Not Found redesign while preserving `noindex, nofollow`.

Completion checklist:

-   [ ] Contact validation works.
-   [ ] First invalid field receives focus.
-   [ ] Field errors are accessible.
-   [ ] Form never claims to have sent an enquiry without backend
    confirmation.
-   [ ] Backend integration is not fabricated.
-   [ ] Privacy placeholders remain visible until verified details are
    supplied.
-   [ ] Terms preserve independent-business/legal distinction.
-   [ ] No invented legal details or promises.
-   [ ] Not Found page has a clear recovery path.
-   [ ] Not Found remains `noindex, nofollow`.
-   [ ] Not Found canonical behaviour remains correct.
-   [ ] Encoding defects are corrected.

## Milestone 8 --- Whole-site integration and quality assurance

Test the complete experience, not just individual components.

Completion checklist:

-   [ ] All routes load directly.
-   [ ] Internal links work.
-   [ ] External links point to correct destinations.
-   [ ] Visit Store points to the exact URL.
-   [ ] No broken images or assets.
-   [ ] No horizontal overflow.
-   [ ] No console errors or unhandled runtime warnings.
-   [ ] No React key warnings.
-   [ ] No dead buttons or inert controls presented as interactive.
-   [ ] Header and footer work on every route.
-   [ ] Responsive checks pass at agreed widths.
-   [ ] Keyboard navigation passes.
-   [ ] Reduced-motion behaviour passes.
-   [ ] Contrast and accessibility checks pass.
-   [ ] Metadata and canonical URLs are correct.
-   [ ] Not Found indexing behaviour is correct.
-   [ ] Performance is acceptable, especially hero/LCP imagery.
-   [ ] Contact form remains truthful and functional.
-   [ ] Legal placeholders remain transparent.
-   [ ] Final visual review confirms a coherent site-wide art direction.

------------------------------------------------------------------------

# 16. Engineering workflow and Git safeguards

These are explicit working rules for this project.

## 16.1 Branch strategy

-   Corporate website repository targets **`main` directly** for
    eventual integration.
-   This project does not use a `dev` integration branch.
-   Current work should remain on `feature/corporate-website-redesign`.
-   Do not confuse this repository with the separate International Focus
    e-commerce repository, which has a different `dev`-branch workflow.
-   Do not push changes directly to `main`; use the feature branch and
    an appropriate review/merge process.

## 16.2 Preserve existing work

-   Inspect before editing.
-   Check `git status` before every milestone.
-   Never use `git add .` or `git add -A`.
-   Stage only the files belonging to the completed milestone.
-   Do not discard unrelated modifications.
-   Do not run broad destructive cleanup commands such as
    `git clean -fd`.
-   Do not overwrite files based on assumptions about their current
    contents.
-   Keep each architectural change scoped and reviewable.
-   Avoid unrelated refactors.

## 16.3 Validation

At minimum, run:

``` powershell
git diff --check
npm run lint
npm run build
```

Also:

-   Review `git diff` for unintended changes.
-   Inspect the changed-file list.
-   Test critical user paths manually.
-   Test direct route loading and navigation.
-   Test mobile menu and Visit Store route.
-   Test the contact form's validation and truthful not-connected state.
-   Test keyboard navigation and reduced motion.
-   Check browser console and network for errors.
-   Check visual layout at representative screen widths.

A milestone is not complete merely because the code compiles.

## 16.4 Commit discipline

-   Commit coherent milestones, not arbitrary collections of edits.
-   Use clear, descriptive commit messages.
-   Do not stage unrelated files.
-   Do not merge to `main` without the user's approval and review
    process.
-   Report the branch, changed files, tests run and any remaining issues
    at each milestone.

------------------------------------------------------------------------

# 17. Explicit non-goals and prohibited assumptions

Do not:

-   Treat International Focus as a legally registered holding company or
    parent company.
-   Describe Oblivion or Altair as subsidiaries.
-   Invent ownership or legal relationships.
-   Invent founding dates, founders' names, milestones, metrics,
    partners, clients, awards or results.
-   Invent products, aircraft models, deployments, certifications or
    case studies.
-   Present stock photos as actual company projects or people.
-   Invent contact API endpoints or claim that the contact form sends
    successfully.
-   Invent legal operator details or privacy contacts.
-   Duplicate the e-commerce store's product catalogue, cart or
    checkout.
-   Make Visit Store a normal top-level text navigation link.
-   Replace the selected Engineering Journal direction with a generic
    template.
-   Omit the agreed motion and transition design.
-   Add gratuitous animations, autoplay video or distracting scroll
    effects.
-   Make essential content dependent on animation or hover.
-   Add dependencies without a concrete reason.
-   Refactor unrelated architecture.
-   Delete unrelated work or untracked files.
-   Start implementing by changing isolated sections without a site-wide
    design plan.
-   Claim a Figma prototype was produced. The prototype was
    intentionally skipped.

------------------------------------------------------------------------

# 18. Definition of complete --- final project acceptance

The redesign/rebuild can be called complete only when **all applicable
items below have been checked and verified**.

## Strategy and content

-   [ ] The site clearly communicates what International Focus is.
-   [ ] The shared identity and independent-business relationship are
    accurate.
-   [ ] The founding story is prominent and relevant to the present.
-   [ ] People development is clearly represented with all confirmed
    activities.
-   [ ] Oblivion Technologies is accurately represented.
-   [ ] Altair Unmanned Technologies is accurately represented.
-   [ ] No unverified claims or invented facts have been introduced.
-   [ ] The store is positioned as a separate commercial destination.
-   [ ] Contact and legal content remain truthful.

## Visual design and experience

-   [ ] The Engineering Journal direction is evident across the whole
    site.
-   [ ] Editorial storytelling, human warmth and technical precision are
    balanced.
-   [ ] The site has a coherent visual identity and design system.
-   [ ] The homepage has a strong, responsive editorial hero.
-   [ ] Page compositions have intentional visual rhythm.
-   [ ] Company pages have distinct visual personalities.
-   [ ] Imagery is relevant, optimised and replaceable.
-   [ ] Motion, transitions and interaction details are intentionally
    implemented.
-   [ ] Reduced-motion users receive an equally usable experience.
-   [ ] No generic-template appearance or gratuitous effects.
-   [ ] The Visit Store CTA is distinct and consistently placed.

## Functionality

-   [ ] All routes work on direct load and through internal navigation.
-   [ ] Header and footer work across all pages.
-   [ ] Desktop and mobile navigation work correctly.
-   [ ] Visit Store opens the correct external destination.
-   [ ] Company profile links work.
-   [ ] Contact validation and error handling work.
-   [ ] Contact form does not falsely report successful delivery.
-   [ ] Legal and Not Found routes work correctly.
-   [ ] No dead controls, broken links or broken assets.

## Responsive and accessible quality

-   [ ] 320px minimum width works.
-   [ ] Mobile, tablet, laptop and desktop layouts are visually
    reviewed.
-   [ ] No horizontal overflow or clipped content.
-   [ ] Keyboard navigation works.
-   [ ] Focus is visible and logical.
-   [ ] Contrast and text readability meet WCAG 2.2 AA expectations.
-   [ ] Semantic structure and heading order are correct.
-   [ ] Images have appropriate alternative text.
-   [ ] Forms are accessible.
-   [ ] Reduced motion is respected.
-   [ ] Touch interactions are usable.

## Performance and technical quality

-   [ ] Production build passes.
-   [ ] ESLint passes.
-   [ ] TypeScript checks pass as part of the build.
-   [ ] `git diff --check` passes.
-   [ ] No material console/runtime errors.
-   [ ] Images and fonts are appropriately optimised.
-   [ ] No avoidable layout shifts.
-   [ ] Hero/LCP experience is performant.
-   [ ] Metadata and canonical URLs are correct.
-   [ ] Not Found indexing behaviour is correct.
-   [ ] No unnecessary dependencies or unrelated refactors.
-   [ ] Final diff is reviewed and contains only intended work.

## Delivery

-   [ ] Work is on `feature/corporate-website-redesign`.
-   [ ] Changes are committed in coherent milestones.
-   [ ] Only intended files were staged.
-   [ ] Final test results are documented.
-   [ ] Remaining known limitations are documented.
-   [ ] Any required legal details still awaiting verification are
    clearly identified.
-   [ ] User has reviewed and approved the completed experience before
    merge.
-   [ ] Merge to `main` happens through the agreed review process.

------------------------------------------------------------------------

# 19. Current status and immediate next action

  Area                                              Status
  ------------------------------------------------- -----------------------------------
  Repository and architecture audit                 Complete
  Existing content audit                            Complete
  Established facts and legal distinctions          Documented
  Creative directions explored                      Complete
  Engineering Journal direction selected            Complete
  Information architecture and homepage blueprint   Complete
  Design-system direction                           Agreed; implementation pending
  Image strategy                                    Agreed; asset preparation pending
  Figma prototype                                   Intentionally skipped
  Local feature branch                              Created and verified
  Design tokens/global CSS inspected                Complete
  Implementation                                    Not started
  Testing and final acceptance                      Pending

**Immediate next action:** Begin Milestone 0 verification, then
implement Milestone 1 (design foundation and shared primitives). Do not
jump straight into isolated homepage sections. Once the foundation is
established and validated, proceed through the milestones in order.

------------------------------------------------------------------------

# 20. Reference principles

When making a design or implementation decision, apply these principles
in order:

1.  **Truth before presentation:** factual and legal accuracy must not
    be sacrificed for marketing language.
2.  **Purpose before decoration:** every visual or motion choice should
    help communicate, orient, or improve interaction.
3.  **People and engineering together:** do not let technical imagery
    erase the human founding story and people-development work.
4.  **Distinct businesses, shared identity:** communicate the connection
    without implying legal ownership.
5.  **Editorial, not generic:** use composition, typography, imagery and
    narrative to create a recognisable experience.
6.  **Motion with restraint:** intentional transitions are required;
    gratuitous animation is not.
7.  **Mobile is a designed experience:** do not treat it as a squeezed
    desktop layout.
8.  **Accessible by default:** keyboard, contrast, semantics and reduced
    motion are part of the design, not post-launch extras.
9.  **Performance is part of quality:** large images, fonts and
    animation must be handled responsibly.
10. **Protect the repository:** inspect, scope, preserve unrelated work
    and validate every milestone.
11. **One coherent rebuild:** implement the agreed system across the
    entire site rather than making disconnected section replacements.
12. **No unsupported claims:** when a fact is missing, preserve the
    known limitation or use a clearly temporary placeholder instead of
    guessing.

------------------------------------------------------------------------

**End of reference brief.**
