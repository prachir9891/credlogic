export const BRAND = {
  name: 'CredLogic',
  tagline: 'Track • Manage • Recover',
  description:
    'Smartphone Financing, EMI Management & Mobile Device Management (MDM) Platform for Retailers, Distributors, and NBFCs.',
  phone: '8882653043',
  phoneHref: 'tel:+918882653043',
  whatsappHref:
    'https://wa.me/918882653043?text=Hi%20CredLogic%20team%2C%20I%20would%20like%20to%20schedule%20a%20live%20product%20demo.',
  email: 'info@adityacrm.com',
  supportEmail: 'info@adityacrm.com',
  businessHours: 'Monday – Saturday, 9:30 AM – 6:30 PM IST',
  location: 'New Delhi, India • Pan-India Partner Operations',
};

export const HERO_STATES = {
  active: {
    id: 'active',
    label: 'EMI Active & Current',
    badge: 'Protected Mode • Current',
    badgeTone: 'emerald',
    deviceModel: 'Android 5G Enterprise Profile',
    accountId: 'Account #CL-1042',
    installmentAmount: '₹2,450',
    dueDate: 'Due in 3 Days (05th)',
    screenHeadline: 'Upcoming EMI Scheduled',
    screenMessage:
      'Friendly pre-due reminder delivered via in-app notice and SMS. Device remains in standard unrestricted operation.',
    accessState: 'Full Device Access Active',
    actionLabel: 'Pay via UPI / Partner Link',
    policyNote: 'Pre-due reminder stage • Automatic schedule sync',
    emergencyStatus: 'Emergency Dialer & Support Ready',
  },
  overdue: {
    id: 'overdue',
    label: 'Overdue Policy Active',
    badge: 'Policy Restricted • 4d Overdue',
    badgeTone: 'amber',
    deviceModel: 'Android 5G Enterprise Profile',
    accountId: 'Account #CL-1042',
    installmentAmount: '₹2,450',
    dueDate: '4 Days Past Agreed Date',
    screenHeadline: 'Installment Overdue Notice',
    screenMessage:
      'Agreed grace period elapsed. Authorized device policy restricts non-essential apps while preserving emergency calling and payment access.',
    accessState: 'Restricted Mode (SOS & Pay Active)',
    actionLabel: 'Complete Payment to Unlock',
    policyNote: 'Authorized MDM policy • Instant unlock on settlement',
    emergencyStatus: 'Emergency Dialer Always Preserved',
  },
};

export const PRODUCTS = [
  {
    slug: 'mdm-guard',
    id: 'product-mdm',
    eyebrow: 'Product 01 • Authorized MDM Control',
    name: 'CredLogic EMI Locker & Remote Guard',
    headline: 'Enforce Authorized Device Controls Without Compromising Borrower Safety',
    oneLiner:
      'Apply policy-governed remote locks and instant payment unlocks on financed Android smartphones while preserving emergency calling at all times.',
    bullets: [
      {
        title: 'Zero-Touch & QR Provisioning',
        detail: 'Enroll eligible Android phones cleanly in under 2 minutes before customer handover.',
      },
      {
        title: 'Instant Remote Lock & Release',
        detail: 'Update device restriction status in real time from your counter phone or web console.',
      },
      {
        title: 'Mandatory SOS Dialer Guardrail',
        detail: 'Emergency calling and verified store support remain accessible even in restricted mode.',
      },
      {
        title: 'Automatic Final Loan Unenroll',
        detail: 'Permanently release device management policies once the final EMI is settled.',
      },
    ],
    simulatorType: 'remote-control',
    ctaLabel: 'Explore EMI Locker Details',
    overview:
      'CredLogic EMI Locker & Remote Guard equips mobile retailers and lending institutions with enterprise-grade Android Device Owner policies tailored for consumer durable financing. Every lock, reminder, and release action requires role-verified authorization and writes to an immutable audit log.',
    specs: [
      { label: 'Supported OS', value: 'Android Enterprise / Device-Owner Ready' },
      { label: 'Onboarding Time', value: '~2 Minutes via QR / Guided Setup' },
      { label: 'Safety Guardrail', value: 'Emergency SOS & Verified Support Preserved' },
      { label: 'Audit Logging', value: 'Operator ID + Timestamp on Every Command' },
    ],
  },
  {
    slug: 'smart-collect',
    id: 'product-reminders',
    eyebrow: 'Product 02 • EMI Reminder Engine',
    name: 'Smart Collect Automated Reminder Engine',
    headline: 'Automate Respectful Payment Reminders Across Every Installment Stage',
    oneLiner:
      'Notify borrowers automatically before due dates and during grace windows so store teams stop wasting hours on manual follow-up calls.',
    bullets: [
      {
        title: 'Multi-Stage Alert Cadence',
        detail: 'Configure pre-due (-3 days), due-day, and grace-period notifications automatically.',
      },
      {
        title: 'Transparent On-Screen Summary',
        detail: 'Display exact installment amount, due date, and verified UPI or store contact info.',
      },
      {
        title: 'Flexible Repayment Calendars',
        detail: 'Support weekly, bi-weekly, or monthly EMI schedules alongside down-payment logs.',
      },
      {
        title: 'Zero Awkward Calling',
        detail: 'Reduce overdue friction through predictable, polite digital notifications.',
      },
    ],
    simulatorType: 'timeline-selector',
    ctaLabel: 'Explore Reminder Engine',
    overview:
      'Smart Collect eliminates scattered paper EMI notebooks and awkward manual phone calls. Borrowers receive clear, respectful reminders ahead of due dates, while store owners track verified receipts and pending queues from one organized ledger.',
    specs: [
      { label: 'Reminder Channels', value: 'On-Screen Device Prompt + SMS / App Notice' },
      { label: 'Schedule Types', value: 'Weekly, Bi-Weekly & Monthly Tenure Plans' },
      { label: 'Customer Clarity', value: 'Exact EMI Amount, Tenure Progress & Store Info' },
      { label: 'Receipt Ledger', value: 'Dual-Checked UTR / Cash Verification' },
    ],
  },
  {
    slug: 'keysync-wallet',
    id: 'product-keys',
    eyebrow: 'Product 03 • Digital Key Distribution',
    name: 'KeySync Digital Activation Wallet',
    headline: 'Allocate & Audit Activation Keys Across Your Entire Retail Network',
    oneLiner:
      'Issue, transfer, and monitor prepaid digital activation keys across distributors, sub-dealers, and mobile stores with zero paper vouchers.',
    bullets: [
      {
        title: 'Instant Electronic Transfers',
        detail: 'Credit activation key batches to approved retail counters in a single click.',
      },
      {
        title: 'Live Store Balance Alerts',
        detail: 'Spot low-balance mobile shops before weekend counter sales stall.',
      },
      {
        title: 'Sub-Dealer Territory Hierarchy',
        detail: 'Organize distributors, city zones, and field reps with scoped visibility.',
      },
      {
        title: 'Immutable Issuance Ledger',
        detail: 'Track every key transfer and IMEI binding with complete timestamp accountability.',
      },
    ],
    simulatorType: 'key-allocator',
    ctaLabel: 'Explore Digital Key Wallet',
    overview:
      'KeySync replaces spreadsheets and manual WhatsApp tallies with an instant digital wallet for activation keys. Distributors maintain full visibility over unallocated stock, retail consumption velocity, and territory-wide activations.',
    specs: [
      { label: 'Transfer Speed', value: 'Instant Real-Time Store Credit' },
      { label: 'Hierarchy', value: 'Distributor → Sub-Dealer → Retail Counter' },
      { label: 'Low-Stock Alerts', value: 'Configurable Threshold Warnings' },
      { label: 'Export Formats', value: 'Accounting-Ready CSV & PDF Reports' },
    ],
  },
  {
    slug: 'portfolio-hub',
    id: 'product-workspace',
    eyebrow: 'Product 04 • Multi-Role Command Hub',
    name: 'CredLogic Partner & NBFC Portfolio Hub',
    headline: 'One Role-Scoped Workspace for Retailers, Distributors & Lending Partners',
    oneLiner:
      'Bring store counters, distribution zones, and NBFC credit teams onto one unified console with live fleet insights and API readiness.',
    bullets: [
      {
        title: 'Role-Based Access Governance',
        detail: 'Each participant sees only their authorized territory, stores, and customer plans.',
      },
      {
        title: 'Live Fleet & Aging Visibility',
        detail: 'Filter enrolled devices by current, upcoming 7-day due, or overdue status.',
      },
      {
        title: 'Verified Settlement Reconciliation',
        detail: 'Tie every device policy unlock directly to confirmed installment entries.',
      },
      {
        title: 'LMS & Webhook Integration',
        detail: 'Enterprise-ready REST endpoints and webhooks for existing NBFC systems.',
      },
    ],
    simulatorType: 'role-switcher',
    ctaLabel: 'Explore Portfolio Hub',
    overview:
      'Designed for high-volume mobile retail chains and regulated lending partners, the CredLogic Portfolio Hub unifies territory oversight, repayment aging cohorts, and compliance audit trails in one fast web and mobile console.',
    specs: [
      { label: 'Partner Roles', value: 'Retailer, Distributor & NBFC Auditor Views' },
      { label: 'Data Privacy', value: 'No Access to Unrelated Personal Photos/Files' },
      { label: 'Enterprise APIs', value: 'Configurable REST & LMS Webhook Sync' },
      { label: 'Uptime & Footprint', value: 'Lightweight Agent for Everyday Androids' },
    ],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Setup Partner Network & Keys',
    description:
      'Configure distributor territories, verify retail store KYC profiles, and allocate digital activation keys electronically.',
  },
  {
    number: '02',
    title: 'Enroll Financed Smartphone',
    description:
      'Register the buyer’s eligible Android phone at checkout via QR setup with explicit borrower disclosure and EMI calendar.',
  },
  {
    number: '03',
    title: 'Automate Reminders & Policy',
    description:
      'Dispatch scheduled pre-due alerts and enforce authorized restrictions only if agreed grace periods expire.',
  },
  {
    number: '04',
    title: 'Verify Payment & Release',
    description:
      'Confirm installment settlement to restore full access immediately and unenroll the device upon final EMI closure.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Role-Based Governance',
    description: 'Scoped permissions isolate distributors, retail counters, and lending auditors cleanly.',
  },
  {
    title: 'Unlimited Scale Ready',
    description: 'Manage single-counter retail cohorts or multi-city NBFC portfolios seamlessly.',
  },
  {
    title: 'Android Enterprise Support',
    description: 'Reliable QR & zero-touch enrollment with minimal battery and storage footprint.',
  },
  {
    title: 'Audit-Logged & Transparent',
    description: 'Every action is timestamped, borrower disclosure is clear, and SOS calls stay open.',
  },
];

export const SERVICES = [
  {
    slug: 'white-label-emi-app',
    title: 'White-Label EMI App',
    shortDesc: 'Launch a custom-branded Android EMI Locker & partner console with your logo, domain, and colors.',
    badge: 'Custom Branding',
    deliverables: [
      'Custom Android partner & borrower lock-screen branding with your logo and palette',
      'Branded web admin portal on your custom domain (portal.yourbrand.com)',
      'Configurable reminder copy, store support links, and policy grace rules',
      'Dedicated staging sandbox and guided rollout across your store network',
    ],
  },
  {
    slug: 'nbfc-lms-integration',
    title: 'NBFC LMS & API Integration',
    shortDesc: 'Connect CredLogic webhooks and REST APIs directly with your Loan Management System for auto-unlocks.',
    badge: 'Enterprise API',
    deliverables: [
      'Real-time payment gateway & LMS webhook listeners for instant policy release',
      'Automated loan origination sync for IMEI binding and EMI schedule creation',
      'Portfolio aging exports (CSV/PDF/JSON) formatted for credit & audit teams',
      'Compliance review support for borrower consent and emergency call guardrails',
    ],
  },
  {
    slug: 'distributor-territory-setup',
    title: 'Distributor Territory Setup',
    shortDesc: 'Structure multi-tier sub-dealers, regional key wallets, and automated low-stock replenishment workflows.',
    badge: 'Network Scale',
    deliverables: [
      'Multi-zone hierarchy separating regional managers, sub-dealers, and retail counters',
      'Bulk digital activation key provisioning with configurable low-balance alerts',
      'Real-time store activation velocity and key consumption dashboards',
      'Self-service retailer KYC intake and territory tagging workflows',
    ],
  },
  {
    slug: 'retail-counter-onboarding',
    title: 'Retail Counter Onboarding',
    shortDesc: 'Equip mobile showroom teams with counter enrollment SOPs, QR kits, and live IST technical support.',
    badge: 'Store Enablement',
    deliverables: [
      'Printable counter QR onboarding kits and borrower disclosure checklists',
      'Live staff training sessions for 2-minute smartphone enrollment at checkout',
      'Companion counter mobile app setup for instant due-list checks & unlocks',
      'Dedicated IST support desk (Mon–Sat, 9:30 AM – 6:30 PM) via call & WhatsApp',
    ],
  },
];

export const FAQS = [
  {
    q: 'Which smartphones are compatible with the CredLogic platform?',
    a: 'CredLogic is built for eligible Android smartphones that support enterprise / device-owner enrollment workflows. Specific Android versions and OEM compatibility profiles are verified during your partner onboarding.',
  },
  {
    q: 'How long does it take to enroll a financed smartphone at the retail counter?',
    a: 'Once a store account and digital activation key balance are ready, guided QR or zero-touch provisioning at the sales counter typically takes around 2 minutes prior to customer handover.',
  },
  {
    q: 'Does a restricted device still allow emergency calls?',
    a: 'Yes. Preserving access to the emergency SOS dialer and verified store or lender support contact details is a mandatory, non-negotiable guardrail on all CredLogic-managed devices.',
  },
  {
    q: 'How do digital activation keys work for distributors and retailers?',
    a: 'Each digital key authorizes the enrollment of one financed smartphone. Distributors hold bulk key wallets and transfer batches electronically to verified retail counters with full audit history and low-stock alerts.',
  },
  {
    q: 'Can retailers customize installment frequencies and due dates?',
    a: 'Yes. During device enrollment, authorized partners configure monthly, bi-weekly, or weekly installment intervals, tenure length, down-payment records, and scheduled due dates matching the agreed customer plan.',
  },
  {
    q: 'What happens after the borrower pays the final EMI?',
    a: 'Once all scheduled installments are verified as settled, the authorized partner triggers final loan closure—automatically unenrolling the device management profile so the customer holds completely unrestricted ownership.',
  },
  {
    q: 'Does CredLogic access unrelated personal photos or messages on a customer phone?',
    a: 'No. CredLogic focuses strictly on operational enrollment state, IMEI policy status, and EMI schedules—never collecting personal photos, private messages, or unrelated consumer media.',
  },
  {
    q: 'Can we launch CredLogic under our own brand name and connect our NBFC LMS?',
    a: 'Yes. Through our Custom & White-Label Services, NBFCs and large distributors can deploy custom-branded Android & web portals and integrate automated payment webhooks with existing loan management systems.',
  },
];
