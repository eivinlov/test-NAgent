export const highlights = [
  { label: 'Live class uptime', value: '99.8%' },
  { label: 'Average approval time', value: '38 min' },
  { label: 'Remote surveys', value: '14k+ /year' },
  { label: 'CO₂ avoided', value: '1.1 Mt' },
]

export const services = [
  {
    slug: 'digital-class',
    title: 'Digital Classification & Continuous Compliance',
    summary:
      'Continuous evidence ingestion from bridge, engine, and hull sensors with automated rule checks.',
    description:
      'We deploy edge-secure agents onboard to analyze hull, engine, navigation, and voyage data in near real-time. Compliance drift is flagged instantly, with curated remediation playbooks and inspector-ready packets.',
    tags: ['Continuous evidence', 'Edge AI', 'Class rules'],
    metrics: 'Sub-hour approvals for change requests and rule interpretations.',
    deliverables: [
      'Live class dashboard with digital certificates and audit-ready traceability',
      'Automated rule-checks across propulsion, hull integrity, electrical, and navigation systems',
      'Digital twins for voyage-critical equipment to simulate failure scenarios before they occur',
    ],
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'remote-surveys',
    title: 'Remote Surveys & Predictive Maintenance',
    summary:
      'AI-guided surveys with mixed reality assistance reduce port time and improve inspector accuracy.',
    description:
      'Our certified surveyors collaborate with onboard technicians using mixed reality and computer vision checks. Predictive models identify abnormal vibration, cavitation, or corrosion patterns before they breach tolerance.',
    tags: ['Remote survey', 'Predictive models', 'Mixed reality'],
    metrics: 'Average off-hire avoided: 36 hours per survey window.',
    deliverables: [
      'Remote survey packs tailored to flag-state and class requirements',
      'Automated video and image QA with tamper-evident signing',
      'Maintenance advisories ranked by risk, cost, and operational impact',
    ],
    image:
      'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa5?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'cyber-integrity',
    title: 'Cyber Integrity & Secure OT',
    summary:
      'Hardening for mixed OT/IT stacks with agentic response playbooks aligned to IMO and IEC standards.',
    description:
      'We continuously validate firmware, ECDIS charts, PLC logic, and network segmentation. Agentic responders isolate threats without disrupting propulsion, DP, or cargo operations.',
    tags: ['Cyber security', 'OT resilience', 'Threat response'],
    metrics: 'Time to containment during drills: under 90 seconds.',
    deliverables: [
      'IEC 62443-ready security posture assessments for fleet and shore',
      'Tamper-aware updates for ECDIS, PMS, and voyage systems',
      'Simulated drills with instant decision trees for bridge and engine room teams',
    ],
    image:
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'emissions-intelligence',
    title: 'Emissions Intelligence & Green Corridors',
    summary:
      'Voyage optimization, MRV-ready reporting, and green-corridor compliance backed by trusted data.',
    description:
      'Agentic voyage planners combine weather, port congestion, and fuel curves to keep carbon indexes within target. Every leg is accompanied by verifiable emissions records.',
    tags: ['MRV / CII', 'Route intelligence', 'Data lineage'],
    metrics: 'Average CII uplift: 12% within first two quarters.',
    deliverables: [
      'Green corridor readiness packs for North Sea, Baltic, and trans-Pacific routes',
      'Fuel blending and machinery tuning suggestions with cost/impact scoring',
      'Chain-of-custody for emissions data with verifiable signatures',
    ],
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'port-state-orchestration',
    title: 'Port State & Stakeholder Orchestration',
    summary:
      'One secure conduit for owners, charterers, terminals, P&I, and authorities with instant transparency.',
    description:
      'We orchestrate evidence sharing to port state control, terminals, charterers, and insurers. Every stakeholder sees only what they must, while agents coordinate requests without email backlogs.',
    tags: ['Port state', 'Stakeholder data rooms', 'Zero-friction docs'],
    metrics: 'Inspection prep time reduced from days to hours for most fleets.',
    deliverables: [
      'Dynamic data rooms with per-party access controls',
      'Digital certificates, safety management docs, and voyage records in one place',
      'Escalation playbooks to unblock critical calls across time zones',
    ],
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  },
  {
    slug: 'newbuild-digital-twin',
    title: 'Newbuild & Digital Twin Assurance',
    summary:
      'Blueprint-to-bollard oversight with digital twin validation and AI-driven yard interventions.',
    description:
      'We pair yards and owners with a living digital twin from keel laying to delivery. Agents highlight deviations, confirm materials, and pre-approve class items before sea trials.',
    tags: ['Newbuild', 'Digital twin', 'Yard QA'],
    metrics: 'Change-order rework reduced by 22% on recent LNG and PSV programs.',
    deliverables: [
      'Progress tracking across hull, propulsion, electrical, and automation packages',
      'Sensorized FATs with automated acceptance criteria',
      'Sea-trial readiness dashboards with risk hotspots and mitigations',
    ],
    image:
      'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa5?auto=format&fit=crop&w=1200&q=80',
  },
]

export const newsItems = [
  {
    slug: 'bergen-autonomous-tug-certified',
    title: 'NAgent certifies Bergen’s first autonomous tug',
    summary:
      'Continuous compliance and cyber integrity agents secure autonomous operations in the Port of Bergen.',
    content: [
      'NAgent partnered with the port authority to validate redundancy, positioning, and cyber integrity for a fully autonomous tug.',
      'Live class data was streamed to pilots and regulators with decision explainability for every autonomous maneuver.',
      'The project sets a blueprint for hybrid crewed-autonomous operations with zero schedule drift.',
    ],
    date: 'Oct 2025',
    category: 'Autonomy',
    readTime: '4 min',
  },
  {
    slug: 'pacific-green-corridor',
    title: 'Pacific green corridor program launches with NAgent',
    summary:
      'New emissions intelligence nodes ensure verifiable MRV data between Singapore and Los Angeles.',
    content: [
      'Voyage planners and bunker optimization delivered a 9% fuel efficiency gain on trial sailings.',
      'Emissions records are signed and shared with charterers and terminals through dynamic data rooms.',
      'The corridor program includes retrofit guidance for hybrid propulsion and shore power readiness.',
    ],
    date: 'Sep 2025',
    category: 'Sustainability',
    readTime: '5 min',
  },
  {
    slug: 'hybrid-fleet-remote-surveys',
    title: 'Hybrid offshore fleet completes remote survey sprint',
    summary:
      'Nine vessels cleared remote surveys in two weeks using mixed reality kits and predictive analytics.',
    content: [
      'Remote survey kits guided crew through hull, DP, and lifesaving equipment checks with automated QA.',
      'Predictive models surfaced bearing and thruster anomalies ahead of planned maintenance windows.',
      'Average off-hire avoided per vessel: 32 hours, with full traceability for flag and insurers.',
    ],
    date: 'Aug 2025',
    category: 'Operations',
    readTime: '3 min',
  },
  {
    slug: 'cyber-drill-iec62443',
    title: 'Fleet-wide cyber drill meets IEC 62443 baseline',
    summary:
      'Agentic responders isolate threats in 90 seconds during live-fire exercises across 18 vessels.',
    content: [
      'ECDIS, PMS, and propulsion networks were segmented and validated with tamper-aware firmware checks.',
      'Bridge and engine room teams rehearsed playbooks with clear decision trees and evidence capture.',
      'The drill is now a standard module in NAgent’s cyber integrity service line.',
    ],
    date: 'Jul 2025',
    category: 'Cyber',
    readTime: '4 min',
  },
]

export const jobs = [
  {
    slug: 'agentic-workflow-engineer',
    title: 'Agentic Workflow Engineer',
    location: 'Bergen or Remote, CET ±2h',
    type: 'Full-time',
    summary:
      'Build and operate multi-agent systems that ingest class evidence, orchestrate data rooms, and guide surveyors.',
    responsibilities: [
      'Design agent graphs that coordinate between vessel, yard, owner, and regulators',
      'Ship reliable integrations to OT data sources with clear observability and auditability',
      'Partner with maritime domain experts to encode rulebooks and human-in-the-loop controls',
    ],
  },
  {
    slug: 'maritime-surveyor-digital',
    title: 'Maritime Surveyor (Digital-first)',
    location: 'Houston / Singapore',
    type: 'Full-time',
    summary:
      'Lead remote and hybrid surveys using mixed reality kits, CV-assisted QA, and predictive maintenance tooling.',
    responsibilities: [
      'Execute remote surveys with crew, ensuring compliance against flag and class rules',
      'Validate evidence quality using CV tools and coach crew on digital capture best practices',
      'Publish survey results with clear risk scoring and remediation pathways',
    ],
  },
  {
    slug: 'ot-cyber-analyst',
    title: 'OT Cyber Integrity Analyst',
    location: 'Piraeus or Remote, EMEA',
    type: 'Full-time',
    summary:
      'Monitor and harden mixed OT/IT stacks across fleets; run drills that keep propulsion and navigation secure.',
    responsibilities: [
      'Maintain threat playbooks aligned to IMO, IEC 62443, and port state requirements',
      'Coordinate drills with bridge and engine room teams; tune detection and containment agents',
      'Publish transparent after-action reports with recovery roadmaps',
    ],
  },
]

export const testimonials = [
  {
    quote: 'NAgent shrank our class cycles from weeks to hours and gave us audit-ready proofs on day one.',
    name: 'Line Johansen',
    role: 'Fleet Manager, North Sea Offshore',
  },
  {
    quote: 'The agentic workflows removed endless email threads and let us ship with confidence.',
    name: 'Rahul Gupta',
    role: 'Head of Operations, Trans-Pacific Carriers',
  },
]
