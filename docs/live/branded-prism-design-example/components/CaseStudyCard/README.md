The overview card for one case study: title, availability badge, tagline, brief description, up to six tech tags, and a "Read case study" link row. The whole card is a link.

Use it only on the work index. For other content compose `GlassPanel` + `Stack` + `Grid`.

**Consumer provides:** `caseStudy` (a `CaseStudyData` record: `slug`, `title`, `tagline`, `briefDescription`, `techStack`, `availability`). The link goes to `/work/<slug>`.

`availability` picks the badge: `open-source` (emerald, "Open source") or `commercial-preserved` (amber, "Commercial"). These badge variants are for case-study contexts only; for another semantic chip, add a `.tech-tag` variant.

Tech tags beyond six collapse into "+N more".
