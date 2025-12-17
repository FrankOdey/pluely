import { useState, useEffect } from "react";
import { Button, Label } from "@/components";
import { X, Settings as SettingsIcon, CheckCircle2 } from "lucide-react";
import { getAiConfig, saveAiConfig } from "@/services/ai";
import { AiConfig } from "@/services/ai/types";

interface SettingsDialogProps {
    isOpen: boolean;
    onClose: () => void;
}

export const SettingsDialog = ({ isOpen, onClose }: SettingsDialogProps) => {
    const [config, setConfig] = useState<AiConfig>({
        provider: "gemini",
        geminiKey: "",
        openaiKey: "",
    });
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setConfig(getAiConfig());
            setSaved(false);
        }
    }, [isOpen]);

    const handleSave = () => {
        // Save to legacy config (for Mock Interview)
        saveAiConfig(config);

        // Sync to Global App Context Storage (for Copilot)
        // This key matches STORAGE_KEYS.SELECTED_AI_PROVIDER from src/config/constants.ts
        const GLOBAL_KEY = "curl_selected_ai_provider";

        let globalConfig = {
            provider: config.provider as string,
            variables: {} as Record<string, string>
        };

        if (config.provider === "gemini") {
            globalConfig.variables = { API_KEY: config.geminiKey };
        } else if (config.provider === "openai") {
            globalConfig.variables = { API_KEY: config.openaiKey };
        }

        // Use safe local storage pattern if available, or direct localStorage
        try {
            localStorage.setItem(GLOBAL_KEY, JSON.stringify(globalConfig));
            // Dispatch storage event to notify other contexts/windows
            window.dispatchEvent(new Event("storage"));
        } catch (e) {
            console.error("Failed to sync to global context", e);
        }

        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-background w-full max-w-md rounded-xl shadow-2xl border border-border p-6 animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                        <SettingsIcon className="h-5 w-5 text-primary" />
                        <h2 className="text-xl font-bold">Settings</h2>
                    </div>
                    <Button variant="ghost" size="icon" onClick={onClose}>
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                <div className="space-y-6">
                    <div className="space-y-2">
                        <Label>AI Provider</Label>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                className={`p-3 rounded-lg border-2 transition-all ${config.provider === "gemini"
                                    ? "border-primary bg-primary/5"
                                    : "border-border hover:border-primary/50"
                                    }`}
                                onClick={() => setConfig({ ...config, provider: "gemini" })}
                            >
                                <div className="font-semibold">Google Gemini</div>
                                <div className="text-xs text-muted-foreground">Fast & Free Tier</div>
                            </button>
                            <button
                                className={`p-3 rounded-lg border-2 transition-all ${config.provider === "openai"
                                    ? "border-primary bg-primary/5"
                                    : "border-border hover:border-primary/50"
                                    }`}
                                onClick={() => setConfig({ ...config, provider: "openai" })}
                            >
                                <div className="font-semibold">OpenAI GPT</div>
                                <div className="text-xs text-muted-foreground">Standard Choice</div>
                            </button>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label>API Key</Label>
                            {config.provider === "gemini" ? (
                                <div className="space-y-2">
                                    <input
                                        type="password"
                                        className="w-full p-2 rounded-md border border-border bg-background"
                                        placeholder="Enter Gemini API Key"
                                        value={config.geminiKey}
                                        onChange={(e) => setConfig({ ...config, geminiKey: e.target.value })}
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Get your free key at <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-primary hover:underline">Google AI Studio</a>
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <input
                                        type="password"
                                        className="w-full p-2 rounded-md border border-border bg-background"
                                        placeholder="Enter OpenAI API Key"
                                        value={config.openaiKey}
                                        onChange={(e) => setConfig({ ...config, openaiKey: e.target.value })}
                                    />
                                    <p className="text-xs text-muted-foreground">
                                        Get your key at <a href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer" className="text-primary hover:underline">OpenAI Platform</a>
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="p-3 bg-muted/50 rounded-lg border border-border/50 text-xs text-muted-foreground">
                            <p className="font-medium mb-1">Note on Security:</p>
                            <p>
                                Keys entered here are stored locally in your browser.
                                For maximum security in Desktop mode, you can also set keys in <code>src-tauri/.env</code>.
                            </p>
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end gap-2">
                        <Button variant="outline" onClick={onClose}>Cancel</Button>
                        <Button onClick={handleSave} className="gap-2">
                            {saved ? <CheckCircle2 className="h-4 w-4" /> : null}
                            {saved ? "Saved" : "Save Changes"}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
