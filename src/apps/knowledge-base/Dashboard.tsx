import { useState } from "react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    Button
} from "@/components";
import { Upload, Book, FileText, CheckCircle, AlertCircle } from "lucide-react";
import { RagService } from "@/services/rag";
import { open } from "@tauri-apps/plugin-dialog";
import { useApp } from "@/contexts";

export default function KnowledgeBaseDashboard() {
    const { selectedAIProvider } = useApp();
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    const handleUpload = async () => {
        try {
            const selected = await open({
                multiple: false,
                filters: [{
                    name: 'Text Documents',
                    extensions: ['txt', 'md']
                }]
            });

            if (selected && typeof selected === 'string') {
                setLoading(true);
                setStatus(null);

                await RagService.addDocument(selected, selectedAIProvider?.provider || 'gemini');

                setStatus({
                    type: 'success',
                    message: `Successfully indexed: ${selected}`
                });
            }
        } catch (error: any) {
            console.error(error);
            setStatus({
                type: 'error',
                message: `Failed to index document: ${error.message || error}`
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto p-8 max-w-4xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Knowledge Base</h1>
                    <p className="text-muted-foreground mt-2">
                        Add documents to Syntra's brain. Copilot will use them to answer your questions.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button onClick={handleUpload} disabled={loading}>
                        <Upload className="mr-2 h-4 w-4" />
                        {loading ? "Indexing..." : "Add Document"}
                    </Button>
                </div>
            </div>

            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Book className="h-5 w-5" />
                            Indexed Documents
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {status && (
                            <div className={`p-4 mb-4 rounded-lg flex items-center gap-2 ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                                }`}>
                                {status.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                                {status.message}
                            </div>
                        )}

                        <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
                            <FileText className="mx-auto h-12 w-12 opacity-20 mb-4" />
                            <p>Documents you add will appear here (and stored in your local DB).</p>
                            <p className="text-sm mt-2">Supported formats: .txt, .md</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
