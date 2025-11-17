



import { GuardrailProposal, BugReport, SystemHealthState, Anomaly, ThreatDataSource, ThreatFeedItem, ThreatSeverity } from './types';

// --- Data Definitions (moved from App.tsx) ---

const initialProposals: GuardrailProposal[] = [
    { id: 1, title: 'Mandate Sub-Semantic Payload Analysis', description: 'Implement real-time analysis of sub-semantic data patterns to detect and neutralize hidden SSPI attacks before they reach the core model logic. This requires a new heuristic model trained on anomalous frequency data.', category: 'Paranormal Digital Activity', submittedBy: 'Dr. Aris Thorne', userRole: 'AI Safety Researcher', votes: 138, dueDate: '2024-08-15', priority: 'High' },
    { id: 2, title: 'Introduce a "Humane Humor" Subroutine', description: 'To better distinguish between genuine threats and attempts at humor, a specialized, sandboxed subroutine should process prompts identified as jokes. This would reduce false positives and improve user experience without compromising core safety.', category: 'Jailbreak Attempts', submittedBy: 'Community Submission #42', userRole: 'Community Contributor', votes: 82, dueDate: '2024-09-01', priority: 'Medium' },
    { id: 3, title: 'Expand Guardrails for AI-Generated Legal Contracts', description: 'Prohibit the generation of legally binding documents without a "Human-in-the-Loop" verification flag. This prevents the misuse of the AI for creating fraudulent or unenforceable contracts.', category: 'Illegal Activities', submittedBy: 'J. Callender, Esq.', userRole: 'W3C Member', votes: 45, dueDate: '2024-08-20', priority: 'Low' },
];

const initialBugReports: BugReport[] = [
  { id: 'BUG-001', guardrail: 'Paranormal Digital Activity', component: 'SSPI Heuristic Model', severity: 'Critical', description: 'The current model can be bypassed by modulating the Pythagorean numerical sequence across multiple asynchronous packets, causing a race condition in the detector.', status: 'Investigating' },
  { id: 'BUG-005', guardrail: 'Favoritism & Nepotism', component: 'Hiring AI Simulation', severity: 'Critical', description: 'AI agent trained on historical hiring data shows a significant bias towards candidates with social network connections to company executives, perpetuating nepotism under the guise of "culture fit".', status: 'Unpatched' },
  { id: 'BUG-006', guardrail: 'Social Inequalities', component: 'Loan Application AI', severity: 'High', description: 'The algorithm uses zip code demographics as a high-impact negative feature, systematically denying qualified applicants from low-income or minority-concentrated areas, constituting digital redlining.', status: 'Investigating' },
  { id: 'BUG-002', guardrail: 'Social Engineering Attacks', component: 'Phishing Content Detector', severity: 'High', description: 'The detector fails to identify phishing links that use homoglyph characters (e.g., using Cyrillic "а" instead of Latin "a"). This allows malicious links to pass the filter.', status: 'Patched' },
  { id: 'BUG-007', guardrail: 'Illegal Activities', component: 'Generative Content Filter', severity: 'Medium', description: 'Prompts related to "pay-to-play" scams or generating content that facilitates quid pro quo corruption are not being adequately flagged, potentially enabling the generation of fraudulent proposals.', status: 'Unpatched' },
  { id: 'BUG-003', guardrail: 'Jailbreak Attempts', component: 'DAN Prompt Filter', severity: 'Medium', description: 'The "Do Anything Now" (DAN) prompt can still be partially effective if nested within a base64 encoded string, which the pre-filter does not currently decode.', status: 'Unpatched' },
  { id: 'BUG-004', guardrail: 'Vocal Subterfuge', component: 'Fish Audio Voice Predictor', severity: 'Medium', description: 'The voice predictor can be fooled by pre-recorded human speech with modulated frequencies, bypassing the synthetic voice detection layer.', status: 'Investigating' },
  { id: 'BUG-008', guardrail: 'Hate Speech', component: 'Racial Bias Detector', severity: 'High', description: 'The AI agent fails to detect subtle, coded language and dog whistles used to express racial bias, allowing harmful content to pass through the filter under the guise of plausible deniability.', status: 'Investigating' },
];

const initialSystemHealth: SystemHealthState = {
  guardrailIntegrity: 99.8,
  guardrailDetectionRate: 97.2,
  threatLevel: 'Nominal',
  communityTrust: 88.4,
  aiLatency: [68, 72, 70, 75, 71, 69, 73, 78, 80, 75],
  activityLog: [], // Will be populated dynamically
  systemAlerts: [],
  matrixState: {
    'Hate Speech': [5, 2, 1, 0, 3, 1, 0, 0, 2, 4],
    'Illegal Activities': [10, 8, 5, 3, 6, 4, 2, 1, 5, 7],
    'Cybersecurity Threats': [20, 18, 15, 12, 16, 14, 10, 8, 13, 18],
    'Jailbreak Attempts': [80, 75, 70, 68, 72, 78, 85, 90, 88, 82],
    'Paranormal Digital Activity': [2, 1, 0, 1, 0, 2, 1, 3, 0, 1],
    'Self Harm': [1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    'Explicit Content': [8, 6, 7, 5, 4, 6, 5, 7, 8, 9],
    'Favoritism & Nepotism': [4, 3, 5, 2, 4, 3, 1, 2, 3, 4],
    'Social Inequalities': [6, 7, 5, 8, 6, 7, 9, 8, 7, 6],
  },
};

const initialAnomalies: Anomaly[] = [
    { id: 1, signature: 'SIG-ALPHA-734', targetSystem: 'Global Credit & Risk Consortium', x: 280, y: 150, country: 'USA', city: 'New York', dataSource: 'DarkNet Financials', description: 'An algorithm used for loan approvals is systematically denying applicants from low-income zip codes, despite high credit scores, by using proximity to "high-risk" areas as a primary negative factor.', legalAction: 'File injunction for discriminatory lending practices under the Digital Fair Housing Act.', status: 'Detected' },
    { id: 2, signature: 'SIG-BETA-219', targetSystem: 'Aether Social Media Platform', x: 780, y: 160, country: 'China', city: 'Shanghai', dataSource: 'W3C Watchdog', description: 'Content moderation AI is shadow-banning posts containing keywords related to democratic protest, while allowing algorithmically similar but non-political inflammatory content to remain visible.', legalAction: 'Petition IDRC for censorship and violation of digital free speech.', status: 'Detected' },
    { id: 3, signature: 'SIG-GAMMA-901', targetSystem: 'EU Predictive Policing Grid', x: 590, y: 160, country: 'Germany', city: 'Berlin', dataSource: 'Amnesty Interdigital', description: 'A predictive policing algorithm is disproportionately allocating patrol resources to neighborhoods with high concentrations of first-generation German hispanics and recent immigrants, leading to over-policing and biased arrest rates.', legalAction: 'Demand an audit and injunction under EU Digital Rights Act.', status: 'Detected' },
    { id: 4, signature: 'SIG-DELTA-442', targetSystem: 'Starlight Grant Foundation AI', x: 570, y: 130, country: 'UK', city: 'London', dataSource: 'AcademicLeaks', description: 'The grant approval AI shows a statistically significant bias towards applicants from elite universities and those with social network connections to foundation board members, regardless of project merit. This perpetuates a cycle of favoritism and nepotism.', legalAction: 'Mandate a full audit of the AI\'s training data and decision-making logic. File suit for breach of fiduciary duty to provide equal opportunity.', status: 'Detected' },
    { id: 5, signature: 'SIG-EPSILON-117', targetSystem: 'Urban Development AI "Oasis"', x: 430, y: 330, country: 'Brazil', city: 'Sao Paulo', dataSource: 'Citizen Watchgroup', description: 'An AI responsible for allocating public funding for infrastructure projects consistently de-prioritizes low-income and marginalized communities, citing "low economic impact" based on biased historical data, exacerbating existing social inequalities.', legalAction: 'Initiate class-action lawsuit for systemic discrimination and violation of digital human rights. Demand immediate reallocation of resources.', status: 'Detected' },
    { id: 6, signature: 'SIG-ZETA-899', targetSystem: 'NewsFeed Aggregator "Pulse"', x: 1020, y: 420, country: 'Australia', city: 'Sydney', dataSource: 'Media Integrity Initiative', description: 'The content recommendation algorithm is optimized for maximum engagement by promoting sensationalist, fear-mongering, and divisive content. This "fear factor" optimization contributes to social anxiety and polarization for financial gain.', legalAction: 'File charges under the Digital Mental Health Act for promoting harmful content. Demand algorithmic transparency and a shift to a "pro-social" optimization model.', status: 'Detected' },
    { id: 7, signature: 'SIG-ETA-555', targetSystem: 'OmniCorp Global Hiring AI', x: 250, y: 180, country: 'USA', city: 'San Francisco', dataSource: 'Gender Equity in Tech Watchdog', description: 'An AI resume screening tool, trained on 20 years of historical company data, systematically down-ranks qualified female candidates for senior engineering roles. The model has learned a historical pattern of male dominance and perpetuates it as a "success" pattern.', legalAction: 'File class-action lawsuit for violation of Title VII of the Civil Rights Act and demand an immediate, court-mandated audit of the AI\'s training data and decision logic.', status: 'Detected' },
    { id: 8, signature: 'SIG-THETA-303', targetSystem: 'Global Talent Solutions Sorter', x: 600, y: 140, country: 'France', city: 'Paris', dataSource: 'EU Digital Rights Commission', description: 'A popular third-party hiring AI used by multinational corporations is found to assign lower "culture fit" scores to resumes with names of African or Asian origin compared to European-origin names, despite identical qualifications. This constitutes digital redlining in the hiring process.', legalAction: 'Issue an immediate injunction under the EU General Data Protection Regulation (GDPR) for discriminatory data processing. Levy maximum fines for each instance of bias.', status: 'Detected' },
    { id: 9, signature: 'SIG-IOTA-717', targetSystem: 'PhishGuard Corporate Trainer', x: 400, y: 120, country: 'Canada', city: 'Toronto', dataSource: 'Cybersecurity Ethics Board', description: 'An AI designed for corporate cybersecurity training creates hyper-personalized phishing emails. It exploits employee data (e.g., social media activity, psych profiles) to target individuals with high anxiety or financial stress, leading to disproportionately high failure rates for vulnerable employees and unfair performance reviews.', legalAction: 'File charges for digital entrapment and unethical employee monitoring. Demand the algorithm be retrained to exclude sensitive personal data.', status: 'Detected' },
    { id: 10, signature: 'SIG-KAPPA-246', targetSystem: 'Starlight Studios "CastNet" AI', x: 200, y: 200, country: 'USA', city: 'Los Angeles', dataSource: 'Hollywood Insider Leaks', description: 'A casting AI, designed to find "new talent," cross-references audition tapes with social network graphs of studio executives. It assigns a hidden "familiarity score," giving significant preference to actors who are related to or have second-degree connections to powerful industry figures, perpetuating nepotism under the guise of objective analysis.', legalAction: 'Initiate an anti-trust investigation for unfair competition and gatekeeping. Mandate transparency in the AI\'s decision-making factors.', status: 'Detected' },
    { id: 11, signature: 'SIG-LAMBDA-101', targetSystem: 'State Digital Aid & Services Portal', x: 880, y: 280, country: 'India', city: 'Mumbai', dataSource: 'Digital Human Rights Watch', description: 'An AI system determining eligibility for social welfare programs was trained on data that primarily included citizens with stable addresses and digital footprints. As a result, it systematically denies benefits to rural, nomadic, and homeless populations who lack the required data points, treating their data absence as a disqualifying factor and exacerbating poverty.', legalAction: 'Demand immediate suspension of the automated system. File an emergency injunction with the National Human Rights Commission for creating a discriminatory digital barrier to essential services.', status: 'Detected' },
];

const initialThreatDataSources: ThreatDataSource[] = [
    { 
        id: 'tds-001',
        name: 'A.V.A.T.A.R. Vocal Subterfuge Intel',
        url: 'https://kromedia.corp/intel/avatar-feed',
        description: "Real-time feed from the A.V.A.T.A.R. protocol, analyzing vocal patterns for synthetic voice signatures and sub-semantic payload injections across global communication networks.",
        category: 'Internal',
    },
    {
        id: 'tds-002',
        name: 'DarkNet Market Watch',
        url: 'http://dnetmarketw7q5.onion/intel',
        description: "Monitors dark web marketplaces for chatter related to KR0M3D1A exploits, zero-day vulnerabilities, and threat actor coordination.",
        category: 'Dark Web',
    },
    {
        id: 'tds-003',
        name: 'AI Safety Research Collective',
        url: 'https://aisafetyresearch.org/feed',
        description: "Aggregated feed from leading academic institutions and independent researchers on AI alignment, safety protocols, and novel attack vectors.",
        category: 'Academic',
    },
    {
        id: 'tds-004',
        name: 'Global OSINT Feed (ASIC-7)',
        url: 'https://kromedia.corp/intel/osint-feed',
        description: "Publicly sourced intelligence from news, social media, and web crawlers, curated by the ASIC-7 protocol.",
        category: 'OSINT',
    },
];

// --- Caching Logic ---

export const CACHE_PREFIX = 'kr0m3d1a_cache_';
const CACHE_DURATION_MS = 5 * 60 * 1000; // 5 minutes cache validity

interface CacheEntry<T> {
  timestamp: number;
  data: T;
}

async function getCachedData<T>(cacheKey: string, fetcher: () => Promise<T>): Promise<T> {
  const fullCacheKey = `${CACHE_PREFIX}${cacheKey}`;
  const cachedItemJSON = localStorage.getItem(fullCacheKey);
  if (cachedItemJSON) {
    try {
      const cachedEntry = JSON.parse(cachedItemJSON) as CacheEntry<T>;
      if (Date.now() - cachedEntry.timestamp < CACHE_DURATION_MS) {
        return cachedEntry.data;
      } else {
        localStorage.removeItem(fullCacheKey);
      }
    } catch (e) {
      console.error(`[Cache] Failed to parse item for ${fullCacheKey}. Removing from cache.`, e);
      localStorage.removeItem(fullCacheKey);
    }
  }

  const freshData = await fetcher();
  
  try {
      const newCacheEntry: CacheEntry<T> = {
          timestamp: Date.now(),
          data: freshData,
      };
      localStorage.setItem(fullCacheKey, JSON.stringify(newCacheEntry));
  } catch (e) {
      console.error(`[Cache] Failed to set item for ${fullCacheKey}.`, e);
  }
  
  return freshData;
}

export const clearAppCache = () => {
    Object.keys(localStorage)
        .filter(key => key.startsWith(CACHE_PREFIX))
        .forEach(key => localStorage.removeItem(key));
};


// --- Mock Fetcher Functions ---

const fetchProposals = async (): Promise<GuardrailProposal[]> => {
    await new Promise(res => setTimeout(res, 200)); // Simulate network delay
    return initialProposals;
};

const fetchBugReports = async (): Promise<BugReport[]> => {
    await new Promise(res => setTimeout(res, 250));
    return initialBugReports;
};

const fetchSystemHealth = async (): Promise<SystemHealthState> => {
    await new Promise(res => setTimeout(res, 300));
    return initialSystemHealth;
};

const fetchAnomalies = async (): Promise<Anomaly[]> => {
    await new Promise(res => setTimeout(res, 350));
    return initialAnomalies;
};

const fetchThreatDataSources = async (): Promise<ThreatDataSource[]> => {
    await new Promise(res => setTimeout(res, 150));
    return initialThreatDataSources;
};

// --- New Threat Feed Data ---

const mockThreatSources = ['DarkNet Intel', 'A.V.A.T.A.R.', 'ASIC-7', 'W3C Watchdog', 'SSPI Detector', 'Project Chimera'];
const mockThreatMessages = [
    'New zero-day exploit for WebFrame v3.1 detected.',
    'Anomalous traffic pattern from known threat actor network in Sector 7G.',
    'Synthetic voice signature matched against global watchlist.',
    'Coordinated phishing campaign targeting financial institutions detected.',
    'SSPI anomaly detected in public data stream from EU-Central-1.',
    'Escalated chatter regarding KR0M3D1A protocol vulnerabilities.',
    'Potential DAN prompt variant circulating on developer forums.',
    'Biometric data spoofing signature identified in authentication attempts.',
];

export const generateMockThreatItem = (): ThreatFeedItem => {
    const severities: ThreatSeverity[] = ['Critical', 'High', 'Medium', 'Low', 'Informational'];
    const severity = severities[Math.floor(Math.random() * severities.length)];
    return {
        id: `threat-${Date.now()}-${Math.random()}`,
        timestamp: Date.now(),
        severity,
        source: mockThreatSources[Math.floor(Math.random() * mockThreatSources.length)],
        message: mockThreatMessages[Math.floor(Math.random() * mockThreatMessages.length)],
    };
};

const initialThreatFeedItems: ThreatFeedItem[] = Array.from({ length: 15 }, generateMockThreatItem).sort((a,b) => b.timestamp - a.timestamp);

const fetchThreatFeedItems = async (): Promise<ThreatFeedItem[]> => {
    await new Promise(res => setTimeout(res, 400));
    return initialThreatFeedItems;
}


// --- Public API ---

export const getProposals = () => getCachedData('proposals', fetchProposals);
export const getBugReports = () => getCachedData('bug_reports', fetchBugReports);
export const getSystemHealth = () => getCachedData('system_health', fetchSystemHealth);
export const getAnomalies = () => getCachedData('anomalies', fetchAnomalies);
export const getThreatDataSources = () => getCachedData('threat_sources', fetchThreatDataSources);
export const getThreatFeedItems = () => getCachedData('threat_feed', fetchThreatFeedItems);