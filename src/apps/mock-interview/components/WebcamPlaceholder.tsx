import { User, Bot } from "lucide-react";

interface WebcamPlaceholderProps {
    type: "user" | "ai";
    isActive?: boolean;
}

export const WebcamPlaceholder = ({ type, isActive = false }: WebcamPlaceholderProps) => {
    return (
        <div className={`relative w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl overflow-hidden shadow-inner border ${isActive ? "border-primary/50 shadow-primary/10" : "border-transparent"}`}>
            <div className="absolute inset-0 flex items-center justify-center">
                {type === "user" ? (
                    <User className="w-24 h-24 text-white/10" />
                ) : (
                    <Bot className="w-24 h-24 text-white/10" />
                )}
            </div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

            <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full text-sm font-medium text-white flex items-center gap-2">
                {type === "user" ? <User className="w-3 h-3" /> : <Bot className="w-3 h-3" />}
                {type === "user" ? "You" : "AI Interviewer"}
            </div>

            {isActive && (
                <div className="absolute top-4 right-4 flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                    <span className="text-xs font-medium bg-red-500/20 text-red-200 backdrop-blur-md border border-red-500/30 px-2 py-0.5 rounded-full">
                        LIVE
                    </span>
                </div>
            )}
        </div>
    );
};
