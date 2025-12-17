import { Markdown } from "@/components";
import { Sparkles, Copy, ThumbsUp, ThumbsDown, Loader2 } from "lucide-react";
import { Button } from "@/components";

interface CopilotPanelProps {
    response: string;
    isThinking: boolean;
}

export const CopilotPanel = ({ response, isThinking }: CopilotPanelProps) => {
    return (
        <div className="flex flex-col h-full bg-slate-950 border-l border-border/50">
            <div className="p-4 border-b border-border/50 flex items-center justify-between">
                <h2 className="font-semibold text-sm text-primary flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Interview Copilot
                </h2>
                <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Copy className="w-3 h-3" />
                    </Button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                {isThinking ? (
                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-4 animate-pulse">
                        <div className="p-4 rounded-full bg-primary/10">
                            <Loader2 className="w-8 h-8 animate-spin text-primary" />
                        </div>
                        <p className="text-sm font-medium">Analyzing conversation...</p>
                        <p className="text-xs max-w-[200px] text-center opacity-70">
                            Generating structured feedback and key talking points.
                        </p>
                    </div>
                ) : response ? (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {/* We use the custom Markdown component here which supports the structured rendering */}
                        <Markdown
                            className="text-sm leading-relaxed prose prose-invert prose-p:my-2 prose-headings:text-primary prose-headings:font-bold prose-headings:text-sm prose-headings:uppercase prose-headings:tracking-wider prose-li:my-0.5"
                        >
                            {response}
                        </Markdown>

                        <div className="pt-8 flex justify-end gap-2">
                            <Button variant="outline" size="sm" className="gap-2 h-8 text-xs">
                                <ThumbsUp className="w-3 h-3" /> Helpful
                            </Button>
                            <Button variant="ghost" size="sm" className="gap-2 h-8 text-xs">
                                <ThumbsDown className="w-3 h-3" />
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground opacity-50">
                        <Sparkles className="w-12 h-12 mb-4 stroke-1" />
                        <p>Copilot is ready</p>
                        <p className="text-xs">Waiting for the next question...</p>
                    </div>
                )}
            </div>
        </div>
    );
};
