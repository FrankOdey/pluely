import { useState, useEffect } from "react";
import { PageLayout } from "@/layouts";
import { Button } from "@/components";
import { WebcamPlaceholder } from "./components/WebcamPlaceholder";
import { TranscriptionPanel } from "./components/TranscriptionPanel";
import { CopilotPanel } from "./components/CopilotPanel";
import { Mic, MicOff, Video, VideoOff, PhoneOff, RadioReceiver, Zap, ZapOff } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useSpeechRecognition } from "./hooks/useSpeechRecognition";
import { useSpeechSynthesis } from "./hooks/useSpeechSynthesis";
import { fetchAIResponse } from "@/lib/functions"; // Unified AI Service
import { useApp } from "@/contexts/app.context"; // Global Context
import { Message } from "@/types";
import { useSystemAudio } from "@/hooks/useSystemAudio";

interface TranscriptionMessage {
    role: 'user' | 'ai';
    text: string;
    timestamp: string;
}

const MockInterviewSession = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const topic = location.state?.topic || "Behavioral Interview"; // Fallback

    const { selectedAIProvider, allAiProviders } = useApp(); // Get Global Provider Config

    const [isMicOn, setIsMicOn] = useState(false);
    const [isVideoOn, setIsVideoOn] = useState(true);
    const [isAiThinking, setIsAiThinking] = useState(false);
    const [isLiveMode, setIsLiveMode] = useState(false);

    // Full Conversation History for Transcription Panel
    const [history, setHistory] = useState<TranscriptionMessage[]>([]);

    // Latest Structured Response for Copilot Panel
    const [copilotResponse, setCopilotResponse] = useState<string>("");

    const {
        isListening,
        transcript,
        startListening,
        stopListening,
        resetTranscript
    } = useSpeechRecognition();

    const {
        speak,
        cancel: cancelSpeech
    } = useSpeechSynthesis();

    // System Audio Hook for Live Mode
    const {
        startCapture: startSystemCapture,
        stopCapture: stopSystemCapture,
        lastTranscription: sysTranscription,
        lastAIResponse: sysAIResponse,
        capturing: isCapturingSystem
    } = useSystemAudio();

    const getCurrentTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Toggle Mic (Candidate)
    const toggleMic = () => {
        if (isMicOn) {
            stopListening();
            setIsMicOn(false);
        } else {
            startListening();
            setIsMicOn(true);
        }
    };

    // Toggle Live Mode (Interviewer / System Audio)
    const toggleLiveMode = async () => {
        if (isLiveMode) {
            await stopSystemCapture();
            setIsLiveMode(false);
        } else {
            await startSystemCapture();
            setIsLiveMode(true);
        }
    };

    const handleEndCall = () => {
        stopListening();
        stopSystemCapture();
        cancelSpeech();
        navigate("/mock-interview");
    };

    // --- Live Mode Integration Effects ---

    // 1. Sync System Audio Transcript (Interviewer) to History
    useEffect(() => {
        if (isLiveMode && sysTranscription) {
            // Check if this transcription is already the last one to avoid duplicates
            // (Simple check, can be improved with IDs)
            const lastMsg = history[history.length - 1];
            if (lastMsg?.text !== sysTranscription) {
                const newMsg: TranscriptionMessage = {
                    role: 'ai', // 'ai' represents 'Interviewer' in the UI
                    text: sysTranscription,
                    timestamp: getCurrentTime()
                };
                setHistory(prev => [...prev, newMsg]);
            }
        }
    }, [sysTranscription, isLiveMode]);

    // 2. Sync System Audio Copilot Response to Panel
    useEffect(() => {
        if (isLiveMode && sysAIResponse) {
            setCopilotResponse(sysAIResponse);
            // We don't speak here because the user is listening to the actual interviewer
        }
    }, [sysAIResponse, isLiveMode]);


    // Function to process the user's answer (Mic Input)
    const processUserAnswer = async (userText: string) => {
        if (!userText.trim()) return;

        const newMsg: TranscriptionMessage = {
            role: 'user',
            text: userText,
            timestamp: getCurrentTime()
        };

        setHistory(prev => [...prev, newMsg]);
        resetTranscript();
        setIsAiThinking(true);

        try {
            // Context from history for the AI Service
            const previousMessages: Message[] = history.map(h => ({
                role: h.role === 'user' ? 'user' : 'assistant',
                content: h.text
            }));

            const systemPrompt = `
                You are an expert technical interviewer conducting a ${topic} interview.
                The candidate just answered.
                Generate a structured response in Markdown.
                Section 1: "## Feedback": Brief feedback on the answer.
                Section 2: "## Follow-up": The next question to ask.
                Section 3: "## Key Concepts": 2-3 keywords or concepts relevant to this topic.
                
                Keep it professional and concise.
            `;

            // Find the provider config object
            const providerConfig = allAiProviders.find(p => p.id === selectedAIProvider.provider);

            if (!providerConfig) {
                const errorMsg = "AI Provider not configured. Please check Settings.";
                setCopilotResponse(`## Error\n${errorMsg}`);
                setIsAiThinking(false);
                return;
            }

            let fullResponse = "";
            setCopilotResponse(""); // Clear previous response

            // Stream the response using the unified service
            for await (const chunk of fetchAIResponse({
                provider: providerConfig,
                selectedProvider: selectedAIProvider,
                systemPrompt: systemPrompt,
                history: previousMessages,
                userMessage: userText,
                imagesBase64: []
            })) {
                fullResponse += chunk;
                setCopilotResponse(fullResponse); // Update UI in real-time
            }

            const aiMsg: TranscriptionMessage = {
                role: 'ai',
                text: fullResponse,
                timestamp: getCurrentTime()
            };

            // In Live Mode, we don't necessarily add the AI's *analysis* of the user to the transcript history as "AI speech"
            // because the "AI" role is reserved for the "Interviewer" (System Audio).
            // However, for feedback purposes, maybe we do? 
            // Let's NOT add it to history in Live Mode to avoid confusion between "Real Interviewer" and "Copilot Feedback".
            // Copilot feedback stays in the right panel.

            if (!isLiveMode) {
                setHistory(prev => [...prev, aiMsg]);

                // TTS only in Mock Mode
                const followUpMatch = fullResponse.match(/## Follow-up\s+([\s\S]*?)(?=##|$)/i);
                const textToSpeak = followUpMatch ? followUpMatch[1].trim() : "Thank you. Let's continue.";
                speak(textToSpeak);
            }

        } catch (error) {
            console.error("AI Error:", error);
            setCopilotResponse(`## Error\nFailed to get AI response: ${error}`);
        } finally {
            setIsAiThinking(false);
        }
    };

    // Initial greeting (Mock Mode Only)
    useEffect(() => {
        if (!isLiveMode) {
            const startInterview = async () => {
                const initialGreeting = "Hello! I'm your AI interviewer. I'm ready when you are.";
                const msg: TranscriptionMessage = { role: 'ai', text: initialGreeting, timestamp: getCurrentTime() };
                setHistory([msg]);
                setCopilotResponse(`## Introduction\n${initialGreeting}\n\n## Instructions\nClick the microphone to start answering.`);
                setTimeout(() => speak(initialGreeting), 1000);
            };
            startInterview();
        }
        return () => cancelSpeech();
    }, []);

    return (
        <PageLayout isMainTitle={false} title="Mock Interview" description={topic} allowBackButton>
            <div className="flex h-full gap-4 overflow-hidden relative">
                {/* Live Mode Indicator */}
                {isLiveMode && (
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-1 rounded-full text-xs font-bold animate-pulse flex items-center gap-2">
                        <RadioReceiver className="w-3 h-3" /> LIVE INTERVIEW MODE
                    </div>
                )}

                {/* Left Panel: Transcription (60%) */}
                <div className="flex-1 min-w-0 rounded-xl overflow-hidden shadow-2xl transition-all duration-300">
                    <TranscriptionPanel
                        history={history}
                        isListening={isListening}
                        currentTranscript={transcript}
                    />

                    {/* Floating Controls for User Input */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 p-2 bg-slate-900/90 backdrop-blur-md rounded-full border border-white/10 shadow-2xl z-20">
                        <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20">
                            <WebcamPlaceholder type="user" isActive={isVideoOn} />
                        </div>

                        <Button
                            variant={isMicOn ? "default" : "secondary"}
                            size="icon"
                            className={`rounded-full h-12 w-12 ${isMicOn ? "animate-pulse ring-2 ring-primary/50" : ""}`}
                            onClick={toggleMic}
                        >
                            {isMicOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                        </Button>

                        {/* Manual Send Trigger */}
                        {transcript && !isMicOn && (
                            <Button size="sm" onClick={() => processUserAnswer(transcript)} className="rounded-full px-4 animate-in fade-in slide-in-from-left-2 transition-all">
                                Send Answer
                            </Button>
                        )}

                        <div className="w-px h-8 bg-white/10 mx-2" />

                        {/* Live Mode Toggle - Desktop Only */}
                        {typeof window !== 'undefined' && ('__TAURI__' in window || '__TAURI_INTERNALS__' in window) && (
                            <Button
                                variant={isLiveMode ? "destructive" : "outline"}
                                size="icon"
                                className={`rounded-full h-10 w-10 transition-all ${isLiveMode ? "bg-red-500 hover:bg-red-600 text-white border-none" : "hover:bg-primary/20 text-muted-foreground hover:text-primary border-white/10"}`}
                                onClick={toggleLiveMode}
                                title={isLiveMode ? "Stop Live Mode" : "Enable Live Mode (System Audio)"}
                            >
                                {isLiveMode ? <Zap className="h-4 w-4 fill-current" /> : <ZapOff className="h-4 w-4" />}
                            </Button>
                        )}

                        {typeof window !== 'undefined' && ('__TAURI__' in window || '__TAURI_INTERNALS__' in window) && (
                            <div className="w-px h-8 bg-white/10 mx-2" />
                        )}

                        <Button
                            variant={isVideoOn ? "ghost" : "destructive"}
                            size="icon"
                            className="rounded-full h-10 w-10 text-muted-foreground hover:text-white"
                            onClick={() => setIsVideoOn(!isVideoOn)}
                        >
                            {isVideoOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
                        </Button>
                        <Button
                            variant="destructive"
                            size="icon"
                            className="rounded-full h-10 w-10"
                            onClick={handleEndCall}
                        >
                            <PhoneOff className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                {/* Right Panel: Copilot (40%) */}
                <div className="w-[400px] shrink-0 rounded-xl overflow-hidden shadow-2xl hidden md:flex flex-col z-10">
                    <CopilotPanel response={copilotResponse} isThinking={isAiThinking || (isLiveMode && isCapturingSystem && !sysAIResponse)} />
                </div>
            </div>
        </PageLayout>
    );
};

export default MockInterviewSession;
