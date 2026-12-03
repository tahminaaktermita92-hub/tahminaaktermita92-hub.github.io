// All site content lives here. Edit this file to update the site; no other file needs to change.
window.SITE = {
  name: "Tahmina Akter Bhuya Mita",
  initials: "TM",
  photo: "photo.jpg", // profile photo (from her Google Scholar profile); set to "" to hide
  location: "Brooklyn, New York",
  github: "tahminaaktermita92-hub",
  scholar: "https://scholar.google.com/citations?user=JwQQTcMAAAAJ&hl=en",
  tagline: "Explainable, fair and auditable machine learning for credit risk and insurance underwriting.",
  about: [
    "I work where finance meets information technology. I spent seven years in accounting and finance operations, working with ERP systems, reconciliation and financial records, and then completed a Master of Science at St. Francis College in New York with a specialization in information technology management.",
    "My research asks a practical question: when a bank, lender or insurer lets a model make a decision about a person, can it explain that decision, show that it treats groups and segments consistently, and prove afterwards that the record was not changed? I publish research on these questions and build open-source tools that put the methods to work.",
  ],
  focus: [
    {
      title: "Explainable credit decisions",
      text: "Turning the output of machine-learning default models into specific, ranked reasons a lender can give an applicant and a reviewer can check.",
    },
    {
      title: "Fairness and stability testing",
      text: "Checking underwriting and credit models slice by slice: by group, state, tier and time period, for ranking quality, calibration, drift and approval-rate gaps.",
    },
    {
      title: "Audit trails for financial automation",
      text: "Tamper-evident records for automated decisions, human overrides and reconciliation runs, so that controls can be verified after the fact.",
    },
  ],
  // Shown if the live GitHub request fails (offline, rate limit).
  toolsFallback: [
    { name: "reasoncodes", description: "Specific, per-applicant reason codes for machine-learning credit models", language: "Python" },
    { name: "segmentaudit", description: "Subgroup fairness and segment stability checks for credit and underwriting models", language: "Python" },
    { name: "auditchain", description: "Tamper-evident audit trail for automated decisions and financial reconciliation", language: "Python" },
  ],
  publications: [
    {
      year: 2025, topic: "Credit risk",
      authors: "Mita, T. A. B.",
      title: "Machine Learning-Driven Credit Risk Modeling: Transforming Loan Default Prediction and Portfolio Management in U.S. Commercial Banking",
      venue: "American Journal of Data Science and Analytics, 6(12), 01–42", doi: "10.63125/0z894070",
    },
    {
      year: 2022, topic: "Insurance",
      authors: "Mita, T. A. B., & Sultana, R.",
      title: "AI-Assisted Underwriting Models for Improving Risk Assessment Accuracy in U.S. Insurance Markets",
      venue: "American Journal of Interdisciplinary Studies, 3(1), 65–102", doi: "10.63125/kegg1076",
    },
    {
      year: 2024, topic: "Financial controls",
      authors: "Khan, F., & Mita, T. A. B.",
      title: "Automated Financial Reconciliation Systems for Enhancing Efficiency and Transparency in Enterprise Accounting Workflows",
      venue: "International Journal of Business and Economics Insights, 4(4), 134–172", doi: "10.63125/0mf6qw97",
    },
    {
      year: 2023, topic: "Financial controls",
      authors: "Kamal, M., & Mita, T. A. B.",
      title: "Strengthening Regulatory Compliance and Financial Governance in International Banking Through Blockchain-Enabled Audit Trails and Secure Ledger Systems",
      venue: "American Journal of Advanced Technology and Engineering Solutions, 3(2), 01–32", doi: "10.63125/e6k0e047",
    },
    {
      year: 2023, topic: "Security",
      authors: "Khan, F., & Mita, T. A. B.",
      title: "Cybersecure Documentation and Record-Keeping Protocols for Safeguarding Sensitive Financial Information Across Business Operations",
      venue: "International Journal of Scientific Interdisciplinary Research, 4(3), 117–152", doi: "10.63125/cz2gwm06",
    },
    {
      year: 2024, topic: "Analytics",
      authors: "Hossain, M. N., & Mita, T. A. B.",
      title: "An Empirical Study of Big Data-Enabled Predictive Analytics and Their Impact on Financial Forecasting and Market Decision-Making",
      venue: "Review of Applied Science and Technology, 3(1), 143–182", doi: "10.63125/1mjfqf10",
    },
    {
      year: 2026, topic: "Financial controls",
      authors: "Islam, M. M., & Mita, T. A. B.",
      title: "Role of FinTech Accounting Automation in Minimizing Manual Errors and Supporting Digital Marketing Decision-Making in Financial Operations",
      venue: "American Journal of Advanced Technology and Engineering Solutions, 6(1), 90–127", doi: "10.63125/8f0g1d59",
    },
    {
      year: 2026, topic: "Explainable AI",
      authors: "Nashid, S., Jahan, I., Chowdhury, R., & Mita, T. A. B.",
      title: "A National Framework for Explainable and Bias-Resistant AI in U.S. Healthcare Decision Systems",
      venue: "Power System Protection and Control, 54(1), 684–696", doi: "",
    },
  ],
  otherWork: [
    {
      kind: "Book",
      title: "Digital Empires: Technology and the New Global Trade Order",
      detail: "Co-author. Geh Press, 2026. ISBN 978-1-972547-60-1.",
    },
    {
      kind: "Registered design",
      title: "Data processing equipment with visual dashboard",
      detail: "United Kingdom Registered Design No. 6505149. Co-owner. Registered 8 February 2026, granted 28 April 2026.",
    },
  ],
  education: [
    { degree: "Master of Science, Management", detail: "Specialization in Information Technology Management", school: "St. Francis College, Brooklyn, New York", year: "2026" },
    { degree: "Master of Business Administration", detail: "Finance and Banking", school: "International Islamic University Chittagong, Bangladesh", year: "2014" },
    { degree: "Bachelor of Business Administration", detail: "Finance and Banking", school: "International Islamic University Chittagong, Bangladesh", year: "2013" },
  ],
  experience: [
    {
      role: "Business Analyst", org: "TDS Insurance Brokerage Corp., Brooklyn, New York", period: "July 2025 – present",
      points: ["Policy renewal and binding through digital underwriting systems", "Claims processing on web-based platforms", "Structured insurance databases and audit-ready documentation"],
    },
    {
      role: "Senior Officer, Accounts and Finance", org: "SNM Trade Corporation, Chattogram, Bangladesh", period: "February 2015 – March 2022",
      points: ["ERP-based vouchers, journal entries and ledger posting", "Bank reconciliation and payment records", "Financial documentation and reporting"],
    },
  ],
  skills: ["Python", "SQL", "R", "Tableau", "Power BI", "Excel", "Google Cloud Platform", "Machine learning", "ERP systems", "Reconciliation"],
};
