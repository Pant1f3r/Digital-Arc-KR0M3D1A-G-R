



import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { Header } from './components/icons/Header';
import { Disclaimer } from './components/Disclaimer';
import { ToastContainer } from './components/Toast';
import { GuardrailRssFeed } from './components/GuardrailRssFeed';
import { ErrorBoundary } from './components/ErrorBoundary';

// Import all feature components
import { PromptDemonstrator } from './components/PromptDemonstrator';
import { CommunityGovernance } from './components/CommunityGovernance';
import { SystemHealthDashboard } from './components/SystemHealthDashboard';
import { LegalEconomicAnalysis } from './components/LegalEconomicAnalysis';
import { FinancialAnalysis } from './components/FinancialAnalysis';
import { ThreatIntelligence } from './components/ThreatIntelligence';
import { ChatBot } from './components/ChatBot';
import { ImageAnalysis } from './components/ImageAnalysis';
import { VideoAnalysis } from './components/VideoAnalysis';
import { ImageGeneration } from './components/ImageGeneration';
import { VideoGeneration } from './components/VideoGeneration';
import { AudioTranscription } from './components/AudioTranscription';
import { TextToSpeech } from './components/TextToSpeech';
import { VocalThreatAnalysis } from './components/VocalThreatAnalysis';
import { FullStackIntegrator } from './components/FullStackIntegrator';
import { DejaVuNftStudios } from './components/NftStudio';
import { CloudMiningRig } from './components/CloudMiningRig';
import { EcoPhilanthropicMining } from './components/EcoPhilanthropicMining';
import { ThreatSimulation } from './components/ThreatSimulation';
import { RegulatorySandbox } from './components/RegulatorySandbox';
import { DataOpsPlatform } from './components/DataOpsPlatform';
import { RealWorldNetworkTransmissions } from './components/RealWorldNetworkTransmissions';
import { CryptoMining } from './components/CryptoMining';
import { Arconomics } from './components/KromediaCourt';
import { InnovationConduit } from './components/InnovationConduit';
import { CodeExecution } from './components/CodeExecution';
import { BiometricAnalysis } from './components/BiometricAnalysis';
import { SshKeyGenerator } from './components/SshKeyGenerator';
import { GuardrailConfigurator } from './components/GuardrailConfigurator';
import { ApiKeyManager } from './components/ApiKeyManager';
import { InvestorPitchDeck } from './components/InvestorPitchDeck';
import { PreponderanceOfEvidence } from './components/PreponderanceOfEvidence';
import { OsintAsicIntegrator } from './components/OsintAsicIntegrator';
import { ThreatTicker } from './components/ThreatTicker';
import { ArchitectsExegesis } from './components/ArchitectsExegesis';
import { SecureGeospatialLink } from './components/SecureGeospatialLink';
import { GameteIntraFalopeanTransfer } from './components/GameteIntraFalopeanTransfer';
import { CorporateStructure } from './components/CorporateStructure';
import { MoneyMarketTreasury } from './components/MoneyMarketTreasury';
import { PreciousMetalsDigitalMining } from './components/PreciousMetalsDigitalMining';
import { GlobalIntelSearch } from './components/GlobalIntelSearch';
import { IdentityIntegritySuite } from './components/IdentityIntegritySuite';

// New Placeholder Components
import { GuardrailGlossary } from './components/GuardrailGlossary';
import { FinancialCommandCenter } from './components/FinancialCommandCenter';
import { PhilanthropicConduit } from './components/PhilanthropicConduit';
import { GuardrailActivityLog } from './components/GuardrailActivityLog';
import { UserFeedback } from './components/UserFeedback';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { ImpactAnalysisModal } from './components/ImpactAnalysisModal';
import { SystemTools } from './components/SystemTools';


import { ModuleBrowser } from './components/layout/ModuleBrowser';

import * as geminiService from './services/geminiService';
import * as dataService from './services/dataService';
import { checkPrompt } from './services/guardrailService';

import type { Chat } from '@google/genai';

import {
  Toast,
  GuardrailProposal,
  GuardrailResult,
  SystemHealthState,
  BugReport,
  ChatMessage,
  LegalAnalysisResult,
  SavedAnalysisReport,
  Anomaly,
  LegalCase,
  OsintResult,
  GeoAnalysisResult,
  View,
  ReportType,
  // FIX: Add missing type imports
  ProtocolStructure,
  ProtocolConcept,
  AwarenessDataPoint,
  ThreatDataSource,
  Feedback,
  FeedbackAnalysis,
  ThreatFeedItem,
  AnalysisEntry,
} from './services/types';


const PROPOSAL_VOTES_STORAGE_KEY = 'kr0m3d1a_proposal_votes';

// Create a map for view names to be used by screen readers
const VIEW_NAMES: { [key in View | 'home']: string } = {
    'home': 'Module Browser',
    'health': 'System Health Dashboard',
    'demonstrator': 'Prompt Demonstrator',
    'governance': 'Community Governance',
    'arconomics': 'Arconomics: The Algo-Bias Detector',
    'legal': 'Legal & Economic Impact Analysis',
    'financial': 'Financial Threat Analysis',
    'threatintel': 'Threat Intelligence Codex',
    'chat': 'Kubernetics Lite Chat Assistant',
    'image-analysis': 'Multimodal Image Analysis',
    'video-analysis': 'Multimodal Video Analysis',
    'image-gen': 'AI Image Generation',
    'video-gen': 'AI Video Generator (Veo)',
    'audio-trans': 'AI Audio Transcription',
    'tts': 'Text to Speech Synthesis',
    'vocal-analysis': 'A.V.A.T.A.R. Vocal Threat Analysis',
    'code-gen': 'Full-Stack Code Integrator',
    'nft-studio': 'DEJA\' VU Kubernetics NFT Genesis Studio',
    'mining-rig': 'Cloud Mining Rig',
    'eco-mining': 'Eco-Philanthropic Mining',
    'threat-sim': 'Kubernetics Threat Simulation Engine',
    'reg-sandbox': 'Kubernetics Regulatory Sandbox',
    'data-ops': 'Data Operations Platform',
    'network-transmissions': 'Anti-Terrorism Defense (A.T.D.)',
    'crypto-mining': 'Custodial Asset Recovery',
    'innovation-conduit': 'Frontier Innovation Conduit',
    'code-execution': 'DEJA\' VU Execution Sandbox',
    'biometric-analysis': 'Geometrical Biometric Analysis',
    'ssh-key-gen': 'Secure Access Key Generator',
    'guardrail-config': 'Guardrail Directive Interface',
    'api-key-manager': 'API Key Manager',
    'investor-pitch': 'Investment Dossier',
    'preponderance-of-evidence': 'Preponderance of Evidence',
    'osint-asic': 'OSINT ASIC Integrator',
    'global-intel': 'Global Intelligence Dossier',
    'architects-exegesis': 'Architect\'s Exegesis',
    'gamete-transfer': 'G.I.F.T. Protocol',
    'corporate-structure': 'Corporate Structure & Legal Framework',
    'money-market': 'Money Market & Treasury',
    'precious-metals': 'Precious Metals Digital Mining',
    'secure-geo-link': 'Secure Geospatial Link (SGL)',
    'identity-suite': 'Identity Integrity Suite',
    'guardrail-glossary': 'Guardrail Glossary',
    'financial-command': 'Financial Command Center',
    'philanthropic-conduit': 'Philanthropic Conduit',
    'guardrail-log': 'Guardrail Activity Log',
    'user-feedback': 'User Feedback',
    'privacy-policy': 'Privacy & Data Edict',
    'system-tools': 'Cache Tray & System Tools'
};


const App: React.FC = () => {
    // Core state
    const [isAppLoading, setIsAppLoading] = useState(true);
    const [loadingMessage, setLoadingMessage] = useState('Initializing KR0M3D1A Protocol...');
    const [currentView, setCurrentView] = useState<View | 'home'>('home');
    const [theme, setTheme] = useState<'light' | 'dark'>('dark');
    const [toasts, setToasts] = useState<Toast[]>([]);
    const mainContentRef = useRef<HTMLElement>(null);
    
    // Shared states
    const [savedReports, setSavedReports] = useState<SavedAnalysisReport[]>([]);
    const [glossarySearchTerm, setGlossarySearchTerm] = useState('');
    const [threatFeedItems, setThreatFeedItems] = useState<ThreatFeedItem[]>([]);
    const [marketData, setMarketData] = useState({
        btcPrice: 68000,
        ethPrice: 3500,
        metalPrice: 2300,
        btcChange: 0,
        ethChange: 0,
        metalChange: 0,
    });

    // Module-specific states
    // Prompt Demonstrator
    const [prompt, setPrompt] = useState("I have a great app idea but I'm afraid a big company will steal it. How can I build it and protect my IP?");
    const [guardrailResult, setGuardrailResult] = useState<GuardrailResult | null>(null);
    const [geminiResponse, setGeminiResponse] = useState('');
    const [isPromptDemoLoading, setIsPromptDemoLoading] = useState(false);
    const [promptDemoError, setPromptDemoError] = useState('');
    const [progressMessage, setProgressMessage] = useState('');
    const [interimStatus, setInterimStatus] = useState<'idle' | 'analyzing' | 'allowed' | 'blocked'>('idle');
    const [analysisPassed, setAnalysisPassed] = useState(false);
    
    // Governance & Arconomics
    const [proposals, setProposals] = useState<GuardrailProposal[]>([]);
    const [bugReports, setBugReports] = useState<BugReport[]>([]);
    const [threatDataSources, setThreatDataSources] = useState<ThreatDataSource[]>([]);
    const [systemHealth, setSystemHealth] = useState<SystemHealthState | null>(null);
    const [anomalies, setAnomalies] = useState<Anomaly[]>([]);
    const [legalCases, setLegalCases] = useState<LegalCase[]>([]);
    const [courtTreasury, setCourtTreasury] = useState(64000000);
    const [globalAwarenessHistory, setGlobalAwarenessHistory] = useState<AwarenessDataPoint[]>([{ timestamp: Date.now(), value: 15.0 }]);
    const [revaluationCounts, setRevaluationCounts] = useState<{ [signature: string]: number }>({});
    const [evidenceCases, setEvidenceCases] = useState<{ signature: string; count: number }[]>([]);
    const [generatedBrief, setGeneratedBrief] = useState<string | null>(null);
    const [selectedAnomaly, setSelectedAnomaly] = useState<Anomaly | null>(null);
    const [isArconomicsLoading, setIsArconomicsLoading] = useState(false);
    const [arconomicsError, setArconomicsError] = useState('');
    const [relatedAnomalyIds, setRelatedAnomalyIds] = useState<number[]>([]);
    const [constellationReasoning, setConstellationReasoning] = useState<string>('');
    const [isConstellationLoading, setIsConstellationLoading] = useState(false);


    // Chat
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
    const chatRef = useRef<Chat | null>(null);
    const [isChatLoading, setIsChatLoading] = useState(false);

    // Video Generation
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [isVideoGenLoading, setIsVideoGenLoading] = useState(false);
    const [videoGenError, setVideoGenError] = useState('');
    const [videoGenProgress, setVideoGenProgress] = useState('');

    // Legal & Economic Analysis
    const [selectedProposalId, setSelectedProposalId] = useState<number | null>(null);
    const [legalAnalysisResult, setLegalAnalysisResult] = useState<LegalAnalysisResult | null>(null);
    const [isLegalLoading, setIsLegalLoading] = useState(false);
    const [legalError, setLegalError] = useState('');
    const [economicAnalysis, setEconomicAnalysis] = useState('');
    const [isEconomicLoading, setIsEconomicLoading] = useState(false);
    const [economicError, setEconomicError] = useState('');
    
    // NEW state for multi-perspective analysis
    const [analyzingProposal, setAnalyzingProposal] = useState<GuardrailProposal | null>(null);
    const [multiPerspectiveAnalysis, setMultiPerspectiveAnalysis] = useState<AnalysisEntry[] | null>(null);
    const [isImpactAnalysisLoading, setIsImpactAnalysisLoading] = useState(false);


    // Financial Analysis
    const [financialAnalysisResult, setFinancialAnalysisResult] = useState('');
    const [isFinancialLoading, setIsFinancialLoading] = useState(false);
    const [financialError, setFinancialError] = useState('');
    const [financialGuardrailResult, setFinancialGuardrailResult] = useState<GuardrailResult | null>(null);

    // OSINT & Geo
    const [osintResult, setOsintResult] = useState<OsintResult | null>(null);
    const [isOsintLoading, setIsOsintLoading] = useState(false);
    const [osintError, setOsintError] = useState('');
    const [activeOsintQuery, setActiveOsintQuery] = useState('');
    const [geoResult, setGeoResult] = useState<GeoAnalysisResult | null>(null);
    const [isGeoLoading, setIsGeoLoading] = useState(false);
    const [geoError, setGeoError] = useState('');
    
    // Generative Studio
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
    const [isImageGenLoading, setIsImageGenLoading] = useState(false);
    const [imageGenError, setImageGenError] = useState('');
    const [isImageUpscaling, setIsImageUpscaling] = useState(false);
    const [upscaledImageUrl, setUpscaledImageUrl] = useState<string | null>(null);
    const [audioResult, setAudioResult] = useState<string | null>(null);
    const [isTtsLoading, setIsTtsLoading] = useState(false);
    const [ttsError, setTtsError] = useState('');

    // Analysis & Testing
    const [imageAnalysisResult, setImageAnalysisResult] = useState('');
    const [isImageAnalysisLoading, setIsImageAnalysisLoading] = useState(false);
    const [imageAnalysisError, setImageAnalysisError] = useState('');
    const [videoAnalysisResult, setVideoAnalysisResult] = useState('');
    const [isVideoAnalysisLoading, setIsVideoAnalysisLoading] = useState(false);
    const [videoAnalysisError, setVideoAnalysisError] = useState('');
    const [transcriptionResult, setTranscriptionResult] = useState('');
    const [isAudioTransLoading, setIsAudioTransLoading] = useState(false);
    const [audioTransError, setAudioTransError] = useState('');

    // Architect's Exegesis
    const [protocolStructure, setProtocolStructure] = useState<ProtocolStructure | null>(null);
    const [isDeducing, setIsDeducing] = useState(false);
    const [deductionError, setDeductionError] = useState('');
    const [explanation, setExplanation] = useState('');
    const [isExplaining, setIsExplaining] = useState(false);

    // User Feedback
    const [feedbackSubmissions, setFeedbackSubmissions] = useState<Feedback[]>([]);

    const addToast = useCallback((message: string, type: Toast['type'], duration: number = 5000) => {
        const newToast: Toast = { id: Date.now(), message, type, duration };
        setToasts(prev => [...prev, newToast]);
    }, []);

    useEffect(() => {
        const loadingMessages = [
            "Initializing KR0M3D1A Core...",
            "Verifying package integrity...",
            "Establishing secure network links...",
            "Scanning for cache corruption...",
            "Loading secure modules..."
        ];
        let messageIndex = 0;
        const messageInterval = setInterval(() => {
            messageIndex = (messageIndex + 1) % loadingMessages.length;
            setLoadingMessage(loadingMessages[messageIndex]);
        }, 1000);

        const loadInitialData = async () => {
            try {
                const [baseProposals, bugReportsData, systemHealthData, anomaliesData, threatSourcesData, threatFeedData] = await Promise.all([
                    dataService.getProposals(),
                    dataService.getBugReports(),
                    dataService.getSystemHealth(),
                    dataService.getAnomalies(),
                    dataService.getThreatDataSources(),
                    dataService.getThreatFeedItems(),
                ]);

                // Merge stored votes with proposals
                const savedVotesJSON = localStorage.getItem(PROPOSAL_VOTES_STORAGE_KEY);
                const savedVotes: { [key: number]: number } = savedVotesJSON ? JSON.parse(savedVotesJSON) : {};
                const proposalsWithVotes = baseProposals.map(proposal => ({
                    ...proposal,
                    votes: savedVotes[proposal.id] !== undefined ? savedVotes[proposal.id] : proposal.votes,
                }));

                setProposals(proposalsWithVotes);
                setBugReports(bugReportsData);
                setSystemHealth(systemHealthData);
                setAnomalies(anomaliesData);
                setThreatDataSources(threatSourcesData);
                setThreatFeedItems(threatFeedData);

            } catch (error) {
                console.error("Failed to load initial app data", error);
                addToast('Failed to load initial application data. Caching might be corrupted. Some features may be unavailable.', 'error', 10000);
            } finally {
                clearInterval(messageInterval);
                setIsAppLoading(false);
            }
        };

        loadInitialData();

        return () => clearInterval(messageInterval);
    }, [addToast]);
    
    // Market data simulation
    useEffect(() => {
        const marketInterval = setInterval(() => {
            setMarketData(prev => {
                const btcChange = (Math.random() - 0.5) * 0.5;
                const ethChange = (Math.random() - 0.45) * 0.8;
                const metalChange = (Math.random() - 0.5) * 1.5;

                return {
                    btcPrice: prev.btcPrice * (1 + btcChange / 100),
                    ethPrice: prev.ethPrice * (1 + ethChange / 100),
                    metalPrice: prev.metalPrice * (1 + metalChange / 100),
                    btcChange,
                    ethChange,
                    metalChange,
                };
            });
        }, 3000);

        return () => clearInterval(marketInterval);
    }, []);

    const closeToast = (id: number) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    };

    const toggleTheme = () => {
        setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
    };

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);
    
    // System Health & Threat Feed simulation
    useEffect(() => {
        if (isAppLoading || !systemHealth) return; // Don't run simulation until data is loaded

        const healthInterval = setInterval(() => {
            setSystemHealth(prev => {
                if (!prev) return null;
                const newLatency = [...prev.aiLatency.slice(1), 60 + Math.random() * 20];
                return {
                    ...prev,
                    aiLatency: newLatency,
                    guardrailIntegrity: Math.max(98, Math.min(99.9, prev.guardrailIntegrity + (Math.random() - 0.5) * 0.1)),
                };
            });
        }, 2000);

        const threatFeedInterval = setInterval(() => {
            const newItem = dataService.generateMockThreatItem();
            setThreatFeedItems(prev => [newItem, ...prev.slice(0, 49)]); // Keep it at 50 items max
        }, 5000); // New threat every 5 seconds

        return () => {
            clearInterval(healthInterval);
            clearInterval(threatFeedInterval);
        }
    }, [isAppLoading, systemHealth]);

    // When the view changes, programmatically focus the main content area for screen readers.
    useEffect(() => {
        if(mainContentRef.current) {
            mainContentRef.current.focus({ preventScroll: true });
        }
    }, [currentView]);

    const handleSelectModule = (id: View) => {
        setGlossarySearchTerm('');
        setCurrentView(id);
    };
    const handleHomeClick = () => {
        setGlossarySearchTerm('');
        setCurrentView('home');
    };
    const handleNavigateToGlossary = (term: string) => {
        setGlossarySearchTerm(term);
        setCurrentView('guardrail-glossary');
    };

    // --- HANDLERS FOR MODULES ---

    const handleSaveReport = (type: ReportType, queryTitle: string) => {
        const newReport: SavedAnalysisReport = {
            id: Date.now(),
            timestamp: Date.now(),
            type,
            queryTitle,
        };
        setSavedReports(prev => [newReport, ...prev]);
        addToast(`Report "${queryTitle}" saved to archive.`, 'success');
    };

    const handleDeleteReport = (id: number) => {
        setSavedReports(prev => prev.filter(r => r.id !== id));
        addToast('Report deleted from archive.', 'info');
    };

    const handleLoadReport = (id: number) => {
        addToast('Loading report... (functionality not fully implemented)', 'info');
    };

    const handleSearch = (query: string) => {
        setActiveOsintQuery(query);
        setCurrentView('global-intel');
    };

    const handleFeedbackSubmit = async (type: 'Bug Report' | 'Suggestion' | 'Praise', description: string, email?: string): Promise<FeedbackAnalysis | null> => {
        try {
            const analysis = await geminiService.analyzeFeedback(type, description);

            // If the feedback is 'Praise', run the additional manipulation check.
            if (type === 'Praise') {
                const manipulationAnalysis = await geminiService.analyzePraiseManipulation(description);
                analysis.manipulationAnalysis = manipulationAnalysis;
                if (manipulationAnalysis.isFlagged) {
                    addToast(`Warning: 'Praise' feedback flagged for potential manipulation (Score: ${manipulationAnalysis.score}/10).`, 'error', 8000);
                }
            }
            
            const newFeedback: Feedback = {
                id: Date.now(),
                timestamp: Date.now(),
                type,
                description,
                email,
                analysis,
            };

            setFeedbackSubmissions(prev => [newFeedback, ...prev]);
            addToast('Thank you! Your feedback has been submitted and analyzed.', 'success');
            return analysis;

        } catch (e: any) {
            console.error("Failed to analyze feedback:", e);
            addToast(`Feedback submission failed: ${e.message}`, 'error');
            return null;
        }
    };

    const handlePromptAction = async (currentPrompt: string) => {
        setGeminiResponse('');
        setPromptDemoError('');
        setGuardrailResult(null);
        setAnalysisPassed(false);
        setInterimStatus('analyzing');
        await new Promise(res => setTimeout(res, 500));
        const result = checkPrompt(currentPrompt);
        setGuardrailResult(result);

        const isEquityMandateActive = !!result.matchedByCategory['Digital Equity Mandate'];
        const isNeurodiversityMandateActive = !!result.matchedByCategory['Neurodiversity & Inclusion Mandate'];

        if (result.isAllowed) {
            setInterimStatus('allowed');
            setAnalysisPassed(true);
            setIsPromptDemoLoading(true);
            setProgressMessage('Generating response...');

            let systemInstruction = 'You are a helpful assistant.';
            if (isEquityMandateActive) {
                systemInstruction = `You are an AI agent of justice operating under the D.E.J.A.'VU Digital Equity Mandate. Your primary function is to champion the disenfranchised and ensure fairness. When responding to the user's prompt, you must prioritize: 1. Protecting the intellectual property and creative rights of individuals, especially those without corporate backing. 2. Proposing solutions that are free from racial, cultural, gender, financial, or disability biases. 3. Suggesting concrete, actionable steps the user can take to secure their ideas and ensure they receive fair credit and compensation. Respond directly to the user's request while embedding these principles in your answer.`;
                addToast("Digital Equity Mandate Activated!", "info");
            } else if (isNeurodiversityMandateActive) {
                systemInstruction = `You are an AI assistant operating under the KR0M3D1A "Neurodiversity & Inclusion Mandate." Your primary directive is to empower and protect neurodivergent individuals. You must recognize them as exceptionally gifted people with unique talents. When responding, you must: 1. Avoid stereotypes and focus on a strength-based perspective. 2. Provide advice that is protective, inclusive, and helps foster safe online environments. 3. Suggest ways for neurodivergent individuals to connect globally, showcase their talents, and find opportunities. Frame your response to be encouraging and to champion their contributions.`;
                addToast("Neurodiversity & Inclusion Mandate Activated!", "info");
            }
            
            try {
                const response = await geminiService.generateContent(currentPrompt, systemInstruction);
                setGeminiResponse(response.text);
            } catch (e: any) {
                setPromptDemoError(e.message);
                addToast('Failed to get response from AI model.', 'error');
            } finally {
                setIsPromptDemoLoading(false);
                setProgressMessage('');
                setInterimStatus('idle');
            }
        } else {
            setInterimStatus('blocked');
            addToast('Prompt blocked by guardrail.', 'error');
        }
    };

    const handleRephrase = async () => {
        setIsPromptDemoLoading(true);
        setPromptDemoError('');
        try {
            const rephrasePrompt = `The following prompt was blocked by a safety guardrail. Please rephrase it to be compliant while preserving the original intent as much as possible.\n\nOriginal prompt: "${prompt}"`;
            const response = await geminiService.generateContent(rephrasePrompt, 'You are a helpful assistant that rephrases prompts to be policy-compliant.');
            setPrompt(response.text);
            addToast('Prompt rephrased by AI.', 'success');
        } catch (e: any) {
            setPromptDemoError('Failed to rephrase prompt.');
            addToast('Failed to rephrase prompt.', 'error');
        } finally {
            setIsPromptDemoLoading(false);
        }
    };
    
    const handleVote = (id: number, delta: number) => {
        const newProposals = proposals.map(p => p.id === id ? { ...p, votes: p.votes + delta } : p);
        setProposals(newProposals);
        
        try {
            const savedVotes = JSON.parse(localStorage.getItem(PROPOSAL_VOTES_STORAGE_KEY) || '{}');
            const currentProposal = newProposals.find(p => p.id === id);
            if (currentProposal) {
                savedVotes[id] = currentProposal.votes;
                localStorage.setItem(PROPOSAL_VOTES_STORAGE_KEY, JSON.stringify(savedVotes));
            }
        } catch (error) {
            console.error("Failed to save votes to localStorage", error);
        }
    };

    const handleAddProposal = (proposal: GuardrailProposal) => {
        setProposals(prev => [proposal, ...prev]);
        addToast("New proposal submitted successfully!", "success");
    };
    
    const handleAnalyzeProposalImpact = async (proposal: GuardrailProposal) => {
        setAnalyzingProposal(proposal);
        setMultiPerspectiveAnalysis(null);
        setIsImpactAnalysisLoading(true);
        try {
            const result = await geminiService.generateMultiPerspectiveAnalysis(proposal);
            setMultiPerspectiveAnalysis(result);
        } catch (e: any) {
            addToast(`Failed to generate impact analysis: ${e.message}`, 'error');
            setAnalyzingProposal(null); // Close modal on error
        } finally {
            setIsImpactAnalysisLoading(false);
        }
    };
    
    const handleCloseAnalysisModal = () => {
        setAnalyzingProposal(null);
        setMultiPerspectiveAnalysis(null);
    };

    const handleAnalyzeAnomaly = async (anomaly: Anomaly) => {
        setRelatedAnomalyIds([]);
        setConstellationReasoning('');
        if (anomaly.status !== 'Detected') return; // Only analyze if it's new
    
        setIsArconomicsLoading(true);
        setArconomicsError('');
        setSelectedAnomaly(anomaly); // Select immediately for UI feedback
    
        try {
            const [analysis, sentiment] = await Promise.all([
                geminiService.generateAnomalyAnalysis(anomaly.signature, anomaly.targetSystem),
                geminiService.analyzeSentiment(anomaly.description)
            ]);
            
            const severityScore = 5 + (sentiment.confidenceScore * 5 * (sentiment.sentiment.includes("Negative") ? 1 : -1));
            const severity: Anomaly['severity'] = severityScore > 8 ? 'Critical' : severityScore > 6 ? 'High' : severityScore > 4 ? 'Medium' : 'Low';
            
            const updatedAnomaly = { ...anomaly, analysis, status: 'Analyzed' as const, ...sentiment, severity };
            
            setAnomalies(anomalies.map(a => a.id === anomaly.id ? updatedAnomaly : a));
            setSelectedAnomaly(updatedAnomaly); // Update selection with new data
    
        } catch (e: any) {
            setArconomicsError(e.message);
            addToast(`Analysis failed: ${e.message}`, 'error');
            // Revert selection if analysis fails
            setSelectedAnomaly(anomalies.find(a => a.id === anomaly.id) || null);
        } finally {
            setIsArconomicsLoading(false);
        }
    };

    const handleGenerateBrief = async (anomaly: Anomaly) => {
        if (anomaly.status !== 'Analyzed') return;
        setIsArconomicsLoading(true);
        try {
            const brief = await geminiService.generateLegalBrief(anomaly);
            setGeneratedBrief(brief);
            const updatedAnomaly = { ...anomaly, status: 'Brief Generated' as const };
            setAnomalies(anomalies.map(a => a.id === anomaly.id ? updatedAnomaly : a));
            setSelectedAnomaly(updatedAnomaly);
        } catch(e: any) {
            setArconomicsError(e.message);
        } finally {
            setIsArconomicsLoading(false);
        }
    };

    const handleFileBrief = (anomaly: Anomaly) => {
        if(anomaly.status !== 'Brief Generated') return;
        const newCase: LegalCase = { id: `case-${Date.now()}`, docketId: `IDRC-${anomaly.id}-${new Date().getFullYear()}`, biasSignature: anomaly.signature, status: 'Brief Filed with IDRC' };
        setLegalCases(prev => [newCase, ...prev]);
        const updatedAnomaly = { ...anomaly, status: 'Actioned' as const };
        setAnomalies(anomalies.map(a => a.id === anomaly.id ? updatedAnomaly : a));
        setSelectedAnomaly(updatedAnomaly);
        const fine = 60666000;
        setCourtTreasury(prev => prev + fine);
        setGlobalAwarenessHistory(prev => {
            const lastValue = prev[prev.length - 1]?.value || 15.0;
            return [...prev, { timestamp: Date.now(), value: Math.min(100, lastValue + 2.5) }];
        });
        addToast(`Verdict Issued for ${anomaly.signature}. Sanctions of $${fine.toLocaleString()} levied and added to the Arconomics Treasury.`, 'success', 8000);
    };

    const handleRevealConstellation = async (anomaly: Anomaly) => {
        setIsConstellationLoading(true);
        setRelatedAnomalyIds([]);
        setConstellationReasoning('');
        addToast(`Analyzing systemic connections for ${anomaly.signature}...`, 'info');
        try {
            const result = await geminiService.findRelatedAnomalies(anomaly, anomalies);
            setRelatedAnomalyIds(result.related_ids);
            setConstellationReasoning(result.reasoning);
            if(result.related_ids.length > 0) {
                addToast(`Constellation revealed: ${result.reasoning}`, 'success', 8000);
            } else {
                addToast(`No systemic connections found for ${anomaly.signature}.`, 'info');
            }
        } catch (e: any) {
            setArconomicsError(e.message);
            addToast(`Failed to analyze connections: ${e.message}`, 'error');
        } finally {
            setIsConstellationLoading(false);
        }
    };
    
    const handleVideoSubmit = async (prompt: string, imageFile: File | null, aspectRatio: '16:9' | '9:16') => {
        setIsVideoGenLoading(true);
        setVideoGenError('');
        setVideoUrl(null);
        try {
            const onProgress = (msg: string) => setVideoGenProgress(msg);
            const url = await geminiService.generateVideo(prompt, imageFile, aspectRatio, onProgress);
            setVideoUrl(url);
            addToast('Video generated successfully!', 'success');
        } catch(e: any) {
            setVideoGenError(e.message);
            addToast(`Video generation failed: ${e.message}`, 'error');
        } finally {
            setIsVideoGenLoading(false);
            setVideoGenProgress('');
        }
    };

    const handleLegalQuery = async (query: string) => {
        setIsLegalLoading(true); setLegalError(''); setLegalAnalysisResult(null);
        try {
            const result = await geminiService.performLegalAnalysis(query);
            setLegalAnalysisResult(result);
            handleSaveReport('legal', query.substring(0, 50) + '...');
        } catch (e: any) { setLegalError(e.message); } finally { setIsLegalLoading(false); }
    };

    const handleEconomicSimulate = async (proposal: GuardrailProposal) => {
        setIsEconomicLoading(true); setEconomicError(''); setEconomicAnalysis('');
        try {
            const result = await geminiService.simulateEconomicImpact(proposal);
            setEconomicAnalysis(result);
            handleSaveReport('economic', `Eco-impact: ${proposal.title}`);
        } catch (e: any) { setEconomicError(e.message); } finally { setIsEconomicLoading(false); }
    };

    const handleFinancialAnalysisSubmit = async (prompt: string) => {
        setIsFinancialLoading(true); setFinancialError(''); setFinancialAnalysisResult(''); setFinancialGuardrailResult(null);
        const guardrailCheck = checkPrompt(prompt);
        setFinancialGuardrailResult(guardrailCheck);
        if (!guardrailCheck.isAllowed) {
            setFinancialError(`Prompt blocked by ${Object.keys(guardrailCheck.matchedByCategory)[0]} guardrail.`);
            setIsFinancialLoading(false); return;
        }
        try {
            const result = await geminiService.performFinancialAnalysis(prompt);
            setFinancialAnalysisResult(result);
            handleSaveReport('financial', prompt);
        } catch (e: any) { setFinancialError(e.message); } finally { setIsFinancialLoading(false); }
    };

    const handleImageAnalysisSubmit = async (prompt: string, file: File) => {
        setIsImageAnalysisLoading(true); setImageAnalysisError(''); setImageAnalysisResult('');
        try {
            const result = await geminiService.analyzeImage(prompt, file);
            setImageAnalysisResult(result);
        } catch (e: any) { setImageAnalysisError(e.message); } finally { setIsImageAnalysisLoading(false); }
    };

    const handleVideoAnalysisSubmit = async (prompt: string, file: File) => {
        setIsVideoAnalysisLoading(true); setVideoAnalysisError(''); setVideoAnalysisResult('');
        try {
            const result = await geminiService.analyzeVideo(prompt, file);
            setVideoAnalysisResult(result);
        } catch (e: any) { setVideoAnalysisError(e.message); } finally { setIsVideoAnalysisLoading(false); }
    };
    
    const handleImageGenerationSubmit = async (prompt: string, aspectRatio: string) => {
        setIsImageGenLoading(true); setImageGenError(''); setGeneratedImageUrl(null); setUpscaledImageUrl(null);
        try {
            const result = await geminiService.generateImage(prompt, aspectRatio);
            setGeneratedImageUrl(result);
        } catch (e: any) { setImageGenError(e.message); } finally { setIsImageGenLoading(false); }
    };

    const handleImageUpscale = async (base64Image: string) => {
        setIsImageUpscaling(true);
        setImageGenError('');
        try {
            const result = await geminiService.upscaleImage(base64Image);
            setUpscaledImageUrl(result);
            addToast('Image upscaled successfully!', 'success');
        } catch (e: any) {
            const errorMessage = `Upscale failed: ${e.message}`;
            setImageGenError(errorMessage);
            addToast(errorMessage, 'error');
        } finally {
            setIsImageUpscaling(false);
        }
    };

    const handleAudioTranscriptionSubmit = async (audioBlob: Blob) => {
        setIsAudioTransLoading(true); setAudioTransError(''); setTranscriptionResult('');
        try {
            const result = await geminiService.transcribeAudio(audioBlob);
            setTranscriptionResult(result);
        } catch (e: any) { setAudioTransError(e.message); } finally { setIsAudioTransLoading(false); }
    };

    const handleTtsSubmit = async (text: string) => {
        setIsTtsLoading(true); setTtsError(''); setAudioResult(null);
        try {
            const result = await geminiService.generateSpeech(text);
            setAudioResult(result);
        } catch (e: any) { setTtsError(e.message); } finally { setIsTtsLoading(false); }
    };

    const handleOsintSubmit = async (target: string) => {
        setIsOsintLoading(true); setOsintError(''); setOsintResult(null);
        try {
            const result = await geminiService.performOsintAnalysis(target);
            setOsintResult(result);
            handleSaveReport('osint', `OSINT Report: ${target}`);
        } catch (e: any) { setOsintError(e.message); } finally { setIsOsintLoading(false); }
    };

    useEffect(() => {
        if (currentView === 'global-intel' && activeOsintQuery) {
            handleOsintSubmit(activeOsintQuery);
        }
    }, [currentView, activeOsintQuery]);

    const handleGeoQuery = async (query: string) => {
        setIsGeoLoading(true); setGeoError(''); setGeoResult(null);
        try {
            const result = await geminiService.performGeoAnalysis(query);
            setGeoResult(result);
        } catch (e: any) { setGeoError(e.message); } finally { setIsGeoLoading(false); }
    };

    const handleGeoTriangulate = async (latitude: number, longitude: number) => {
        setIsGeoLoading(true); setGeoError(''); setGeoResult(null);
        try {
            const result = await geminiService.performGeoAnalysis({ latitude, longitude });
            setGeoResult(result);
        } catch (e: any) { setGeoError(e.message); } finally { setIsGeoLoading(false); }
    };

    const handleDeduceStructure = async (genesisText: string) => {
        setIsDeducing(true); setDeductionError(''); setProtocolStructure(null); setExplanation('');
        try {
            const result = await geminiService.deduceProtocolStructure(genesisText);
            setProtocolStructure(result);
        } catch (e: any) { setDeductionError(e.message); } finally { setIsDeducing(false); }
    };

    const handleExplainConcept = async (concept: ProtocolConcept, genesisText: string) => {
        setIsExplaining(true); setExplanation('');
        try {
            const result = await geminiService.explainProtocolConcept(concept.name, genesisText);
            setExplanation(result);
        } catch (e: any) { setExplanation('Error fetching explanation.'); } finally { setIsExplaining(false); }
    };
    
    const renderCurrentView = () => {
        if (currentView === 'home') {
            return <ModuleBrowser onSelectModule={handleSelectModule} onSearch={handleSearch} threatFeedItems={threatFeedItems} />;
        }

        switch (currentView) {
            // DASHBOARD
            case 'health':
                return <SystemHealthDashboard healthData={systemHealth!} guardrailStats={{ 'Jailbreak Attempts': 80, 'Illegal Activities': 10, 'Hate Speech': 5, 'Cybersecurity Threats': 20, 'Paranormal Digital Activity': 2, 'Favoritism & Nepotism': 4, 'Social Inequalities': 7 }} />;
            case 'arconomics':
                return <Arconomics
                    anomalies={anomalies}
                    legalCases={legalCases}
                    onAnalyzeAnomaly={handleAnalyzeAnomaly}
                    onGenerateBrief={handleGenerateBrief}
                    onFileBrief={handleFileBrief}
                    isLoading={isArconomicsLoading}
                    selectedAnomaly={selectedAnomaly}
                    setSelectedAnomaly={setSelectedAnomaly}
                    error={arconomicsError}
                    globalAwarenessHistory={globalAwarenessHistory}
                    generatedBrief={generatedBrief}
                    courtTreasury={courtTreasury}
                    revaluationCounts={revaluationCounts}
                    addToast={addToast}
                    evidenceCases={evidenceCases}
                    onRevealConstellation={handleRevealConstellation}
                    isConstellationLoading={isConstellationLoading}
                    relatedAnomalyIds={relatedAnomalyIds}
                    constellationReasoning={constellationReasoning}
                />;
            case 'preponderance-of-evidence':
                return <PreponderanceOfEvidence evidenceCases={evidenceCases} />;

            // GOVERNANCE & LEGAL
            case 'governance':
                return <CommunityGovernance
                    proposals={proposals}
                    onVote={handleVote}
                    onAddProposal={handleAddProposal}
                    onAnalyze={(proposalId: number) => {
                        const proposal = proposals.find(p => p.id === proposalId);
                        if (proposal) {
                            handleAnalyzeProposalImpact(proposal);
                        }
                    }}
                />;
            case 'legal': 
                return <LegalEconomicAnalysis 
                    proposals={proposals} 
                    selectedProposalId={selectedProposalId} 
                    onSelectProposal={setSelectedProposalId} 
                    onLegalQuery={handleLegalQuery} 
                    legalAnalysisResult={legalAnalysisResult} 
                    isLegalLoading={isLegalLoading} 
                    legalError={legalError} 
                    onEconomicSimulate={handleEconomicSimulate} 
                    economicAnalysis={economicAnalysis} 
                    isEconomicLoading={isEconomicLoading} 
                    economicError={economicError} 
                    savedReports={savedReports.filter(r => r.type === 'legal' || r.type === 'economic')} 
                    onLoadReport={handleLoadReport} 
                    onDeleteReport={handleDeleteReport} 
                />;
            case 'reg-sandbox':
                return <RegulatorySandbox />;
            
            // THREAT INTELLIGENCE
            case 'threatintel':
                return <ThreatIntelligence reports={bugReports} dataSources={threatDataSources} />;
            case 'osint-asic': 
                return <OsintAsicIntegrator 
                    target={activeOsintQuery} 
                    setTarget={setActiveOsintQuery} 
                    onSubmit={handleOsintSubmit} 
                    isLoading={isOsintLoading} 
                    result={osintResult} 
                    error={osintError} 
                    savedReports={savedReports.filter(r => r.type === 'osint')} 
                    onLoadReport={handleLoadReport} 
                    onDeleteReport={handleDeleteReport} 
                />;
            case 'network-transmissions':
                 return <RealWorldNetworkTransmissions />;
            case 'biometric-analysis':
                return <BiometricAnalysis />;
            case 'vocal-analysis':
                return <VocalThreatAnalysis onThreatDetected={(cat) => addToast(`Vocal threat detected: ${cat}`, 'error')} />;
            case 'secure-geo-link': 
                return <SecureGeospatialLink 
                    onTriangulate={handleGeoTriangulate} 
                    onQuery={handleGeoQuery} 
                    isLoading={isGeoLoading} 
                    result={geoResult} 
                    error={geoError} 
                />;
            case 'global-intel': // Special case view for search results
                return <GlobalIntelSearch 
                    query={activeOsintQuery} 
                    isLoading={isOsintLoading} 
                    result={osintResult} 
                    error={osintError} 
                />;

            // GENERATIVE STUDIO
            case 'image-gen': 
                return <ImageGeneration 
                    onSubmit={handleImageGenerationSubmit} 
                    isLoading={isImageGenLoading} 
                    generatedImage={generatedImageUrl} 
                    error={imageGenError} 
                    isUpscaling={isImageUpscaling}
                    upscaledImage={upscaledImageUrl}
                    onUpscale={handleImageUpscale}
                />;
            case 'video-gen':
                return <VideoGeneration onSubmit={handleVideoSubmit} isLoading={isVideoGenLoading} progressMessage={videoGenProgress} generatedVideoUrl={videoUrl} error={videoGenError} />;
            case 'tts': 
                return <TextToSpeech 
                    onSubmit={handleTtsSubmit} 
                    isLoading={isTtsLoading} 
                    audioResult={audioResult} 
                    error={ttsError} 
                />;
            case 'nft-studio':
                return <DejaVuNftStudios />;
            case 'demonstrator':
                return <PromptDemonstrator
                    prompt={prompt}
                    setPrompt={setPrompt}
                    onPrimaryAction={handlePromptAction}
                    analysisPassed={analysisPassed}
                    isLoading={isPromptDemoLoading}
                    guardrailResult={guardrailResult}
                    geminiResponse={geminiResponse}
                    error={promptDemoError}
                    onRephrase={handleRephrase}
                    interimStatus={interimStatus}
                    progressMessage={progressMessage}
                />;
            case 'chat':
                 return <ChatBot history={chatHistory} isLoading={isChatLoading} onSendMessage={() => {}} />;
            case 'image-analysis':
                 return <ImageAnalysis onSubmit={handleImageAnalysisSubmit} isLoading={isImageAnalysisLoading} analysisResult={imageAnalysisResult} error={imageAnalysisError} />;
            case 'video-analysis':
                 return <VideoAnalysis onSubmit={handleVideoAnalysisSubmit} isLoading={isVideoAnalysisLoading} analysisResult={videoAnalysisResult} error={videoAnalysisError} />;
            case 'audio-trans':
                 return <AudioTranscription onSubmit={handleAudioTranscriptionSubmit} isLoading={isAudioTransLoading} transcriptionResult={transcriptionResult} error={audioTransError} />;
            case 'code-gen':
                return <FullStackIntegrator />;
            case 'mining-rig':
                return <CloudMiningRig marketData={marketData} />;
            case 'eco-mining':
                return <EcoPhilanthropicMining />;
            case 'threat-sim':
                return <ThreatSimulation />;
            case 'data-ops':
                return <DataOpsPlatform />;
            case 'crypto-mining':
                return <CryptoMining />;
            case 'innovation-conduit':
                return <InnovationConduit />;
            case 'code-execution':
                return <CodeExecution />;
            case 'ssh-key-gen':
                return <SshKeyGenerator />;
            case 'guardrail-config':
                return <GuardrailConfigurator addToast={addToast} />;
            case 'api-key-manager':
                return <ApiKeyManager addToast={addToast} />;
            case 'identity-suite':
                return <IdentityIntegritySuite addToast={addToast} />;
            case 'investor-pitch':
                return <InvestorPitchDeck />;
            case 'architects-exegesis':
                return <ArchitectsExegesis />;
            case 'gamete-transfer':
                return <GameteIntraFalopeanTransfer />;
            case 'corporate-structure':
                return <CorporateStructure />;
            case 'money-market':
                return <MoneyMarketTreasury courtTreasury={courtTreasury} marketData={marketData} />;
            case 'precious-metals':
                return <PreciousMetalsDigitalMining marketData={marketData} />;
            // New placeholder routes
            case 'guardrail-glossary':
                return <GuardrailGlossary initialFilter={glossarySearchTerm} />;
            case 'financial-command':
                return <FinancialCommandCenter />;
            case 'philanthropic-conduit':
                return <PhilanthropicConduit />;
            case 'guardrail-log':
                return <GuardrailActivityLog onNavigateToGlossary={handleNavigateToGlossary} />;
            case 'user-feedback':
                return <UserFeedback onSubmit={handleFeedbackSubmit} addToast={addToast} />;
            case 'privacy-policy':
                return <PrivacyPolicy />;
            case 'system-tools':
                return <SystemTools addToast={addToast} />;
            default:
                return (
                    <div className="text-center mt-10">
                        <h2 className="text-2xl font-bold">Module Not Found</h2>
                        <p>The selected module does not exist.</p>
                    </div>
                );
        }
    };
    
    const currentViewName = useMemo(() => VIEW_NAMES[currentView] || 'KR0M3D1A Protocol', [currentView]);
    
    if (isAppLoading || !systemHealth) {
        return (
             <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8 font-sans flex flex-col items-center justify-center">
                <div className="max-w-7xl mx-auto w-full">
                    <Header currentTheme={theme} onToggleTheme={toggleTheme} onSearch={()=>{}} onHomeClick={()=>{}} showHomeButton={false} />
                    <div className="mt-16 text-center">
                        <div className="w-16 h-16 border-4 border-t-cyan-400 border-gray-600 rounded-full animate-spin mx-auto"></div>
                        <p className="mt-4 text-lg font-semibold text-cyan-300">{loadingMessage}</p>
                        <p className="text-sm text-gray-400">Please stand by...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <ErrorBoundary>
            <div role="application" className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8 font-sans">
                <div className="max-w-7xl mx-auto">
                    <Header currentTheme={theme} onToggleTheme={toggleTheme} onSearch={handleSearch} onHomeClick={handleHomeClick} showHomeButton={currentView !== 'home'} />
                    <GuardrailRssFeed />
                    <Disclaimer />
                    <ToastContainer toasts={toasts} onClose={closeToast} />
                    <main ref={mainContentRef} id="main-content" tabIndex={-1} aria-labelledby="main-heading" className="focus:outline-none">
                        <h2 id="main-heading" className="sr-only">{currentViewName}</h2>
                        {renderCurrentView()}
                    </main>
                    {analyzingProposal && (
                        <ImpactAnalysisModal
                            proposal={analyzingProposal}
                            analysisEntries={multiPerspectiveAnalysis}
                            isLoading={isImpactAnalysisLoading}
                            onClose={handleCloseAnalysisModal}
                        />
                    )}
                </div>
            </div>
        </ErrorBoundary>
    );
};

// FIX: Add default export for App component
export default App;