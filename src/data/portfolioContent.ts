// PUBLIC LINK SETUP
// Replace each empty string ('') with your real public URL.
// Keep the quotation marks. Do not paste passwords, tokens, or private links here.
export const portfolioLinks = {
  product: '#product',
  caseStudy: '#case-study',
  // PASTE LINKEDIN URL: https://www.linkedin.com/in/your-profile
  linkedin: 'https://www.linkedin.com/in/rahul-yedavalli/',
  // PASTE EMAIL LINK: mailto:your.name@example.com
  email: 'mailto:rahul.yedavalli@gmail.com',
  // PASTE GITHUB URL: https://github.com/your-username
  github: 'https://github.com/rahulyedavalli-ai/commercialization-copilot',
  // PASTE PUBLIC RESUME URL: https://your-domain.com/rahul-yedavalli-resume.pdf
  resume: '',
  // PASTE LIVE-DEMO URL: https://your-demo-domain.com
  liveDemo: 'https://commercialization-copilot.vercel.app/',
} as const

// Public attribution link for the engineering partner named in the About section.
export const collaboratorLinks = {
  engineeringPartnerLinkedin: 'https://www.linkedin.com/in/sruthi-pisipati/',
} as const

export const productConcepts = [
  {
    title: 'Launch Readiness Copilot',
    problem: 'Launch inputs and cross-functional decisions are often distributed across teams, making readiness gaps and ownership difficult to see.',
    targetUser: 'Launch leaders, product marketing, product teams, and cross-functional launch partners.',
    workflow: 'Bring together product, market, and launch inputs → assess readiness → surface risks and actions → prepare executive updates.',
    intendedValue: 'Create shared visibility, clearer ownership, and a more decision-ready launch plan.',
  },
  {
    title: 'VOC Studio',
    problem: 'Customer interviews can be time-consuming to synthesize while preserving the evidence behind key themes.',
    targetUser: 'Customer insights, product marketing, product leaders, and strategy teams.',
    workflow: 'Organize interviews → identify needs and jobs-to-be-done → develop personas → connect evidence to recommendations.',
    intendedValue: 'Make customer understanding faster, more structured, and easier to trace back to source evidence.',
  },
  {
    title: 'Portfolio Strategy Copilot',
    problem: 'Portfolio investment decisions require teams to compare customer, market, competitive, and portfolio signals that may not share a common structure.',
    targetUser: 'Portfolio leaders, product leaders, commercial strategy, and business decision teams.',
    workflow: 'Structure decision signals → compare opportunities → identify tradeoffs → support investment prioritization.',
    intendedValue: 'Enable more consistent, evidence-informed portfolio conversations and prioritization decisions.',
  },
  {
    title: 'Competitive Intelligence Copilot',
    problem: 'Competitive launches, positioning, pricing signals, and field feedback can be fragmented and difficult to translate into action.',
    targetUser: 'Product marketing, competitive intelligence, commercial strategy, and field leadership.',
    workflow: 'Capture competitive signals → interpret implications → identify differentiation → develop strategic recommendations.',
    intendedValue: 'Help teams respond with more timely, differentiated messaging and strategic direction.',
  },
]

export const productWorkflow = ['Customer Research', 'VOC Insights', 'Opportunity Assessment', 'Value Proposition', 'Commercialization Strategy', 'Executive Recommendation']

export const workingProcess = ['Business Problem', 'Customer Need', 'Product Concept', 'Requirements', 'AI Workflow', 'Prototype', 'Test & Iterate']

export const productDetails = [
  { title: 'Problem', body: 'Customer evidence is often dispersed across interviews, notes, and market inputs. Teams spend significant time synthesizing it and can struggle to preserve a clear line from evidence to recommendation.' },
  { title: 'Users', body: 'Commercialization, product-marketing, customer-insights, portfolio, and cross-functional decision teams.' },
  { title: 'Inputs', body: 'A bounded set of synthetic stakeholder interviews and market context for a fictional healthcare software launch.' },
  { title: 'Workflow', body: 'Review customer research, structure evidence, identify VOC patterns, inspect source support, and frame an executive recommendation.' },
  { title: 'Outputs', body: 'Evidence-grounded VOC themes, visible assumptions and gaps, strategic risks, success measures, and a bounded next recommendation.' },
  { title: 'Business Value', body: 'Reduce manual synthesis, improve evidence traceability, and create a clearer shared narrative for commercial decisions.' },
]

export const productDecisions = [
  'Linked recommendations to source evidence so decision makers can inspect the reasoning.',
  'Chose a structured workflow over a free-form chatbot to produce more consistent, decision-ready outputs.',
  'Made assumptions, uncertainty, and missing information visible instead of presenting them as facts.',
  'Prioritized executive-ready synthesis while retaining the evidence needed for human review.',
]

export const roadmap = [
  { horizon: 'Current', title: 'Evidence-grounded insight', body: 'Validate clarity, traceability, and decision usefulness.' },
  { horizon: 'Next', title: 'Audience and opportunity', body: 'Explore higher-quality prioritization decisions.' },
  { horizon: 'Later', title: 'Value and commercialization', body: 'Explore stronger cross-functional decision alignment.' },
]

export const featuredProductOwnership = [
  {
    title: 'My Role: Product Lead',
    body: 'Product concept, business problem definition, target users, workflow, product requirements, AI use-case design, feature prioritization, testing, and product direction.',
  },
  {
    title: 'Engineering Collaboration',
    body: 'Engineering implementation is developed collaboratively with Sruthi Pisipati, Engineering Partner, while product direction and commercialization framing remain led by Rahul.',
  },
]
