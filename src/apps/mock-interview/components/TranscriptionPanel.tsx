import { useRef, useEffect } from "react";
import { User, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

interface TranscriptionMessage {
    role: 'user' | 'ai';
    text: string;
    timestamp: string;
}

interface TranscriptionPanelProps {
    history: TranscriptionMessage[];
    isListening: boolean;
    currentTranscript: string;
}

export const TranscriptionPanel = ({ history, isListening, currentTranscript }: TranscriptionPanelProps) => {
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: "smooth" });
        }
    }, [history, currentTranscript]);

    return (
        <div className="flex flex-col h-full bg-slate-950/50 backdrop-blur-sm border-r border-border/50">
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
                <h2 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    Transcription
                </h2>
                <div className="flex gap-2">
                    <span className="px-2 py-1 rounded text-xs bg-muted text-muted-foreground">Interviewer</span>
                    <span className="px-2 py-1 rounded text-xs bg-muted text-muted-foreground">Candidate</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6 custom-scrollbar">
                {history.map((msg, idx) => (
                    <div key={idx} className={cn(
                        "flex gap-4",
                        msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                    )}>
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                            msg.role === 'user' ? "bg-primary/20 border-primary/30" : "bg-muted border-border"
                        )}>
                            {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                        </div>
                        <div className={cn(
                            "flex flex-col max-w-[80%] gap-1",
                            msg.role === 'user' ? "items-end" : "items-start"
                        )}>
                            <div className={cn(
                                "p-3 rounded-2xl text-sm leading-relaxed shadow-sm",
                                msg.role === 'user'
                                    ? "bg-primary/10 text-primary-foreground rounded-tr-none border border-primary/20"
                                    : "bg-muted/50 text-foreground rounded-tl-none border border-border/50"
                            )}>
                                {msg.text}
                            </div>
                            <span className="text-[10px] text-muted-foreground/50">{msg.timestamp}</span>
                        </div>
                    </div>
                ))}

                {/* Live Transcript */}
                {(isListening || currentTranscript) && (
                    <div className="flex gap-4 flex-row-reverse animate-in fade-in duration-300">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
                            <User className="w-4 h-4" />
                        </div>
                        <div className="flex flex-col max-w-[80%] gap-1 items-end">
                            <div className="p-3 rounded-2xl rounded-tr-none text-sm leading-relaxed bg-primary/5 border border-primary/10 text-muted-foreground italic">
                                {currentTranscript || "Listening..."}
                                <span className="inline-block w-1 h-3 ml-1 bg-primary/50 animate-pulse align-middle" />
                            </div>
                        </div>
                    </div>
                )}
                <div ref={bottomRef} />
            </div>
        </div>
    );
};
