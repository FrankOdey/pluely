import { PageLayout } from "@/layouts";
import { Button, Card, Input, Label } from "@/components";
import { Save, Download, FileText, Plus } from "lucide-react";
import { exportToPdf } from "./utils/export";

const ResumeEditor = () => {
    return (
        <PageLayout
            isMainTitle={false}
            title="Edit Resume"
            description="Tailor your resume for specific roles"
            allowBackButton
            rightSlot={
                <div className="flex gap-2 p-1 bg-muted/50 backdrop-blur-md rounded-lg border border-border/50">
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-background/80" onClick={() => exportToPdf("resume-preview", "resume")}>
                        <Download className="h-4 w-4" />
                        Export PDF
                    </Button>
                    <div className="w-px bg-border/50 my-1" />
                    <Button size="sm" className="gap-2 shadow-lg hover:shadow-xl transition-all">
                        <Save className="h-4 w-4" />
                        Save Changes
                    </Button>
                </div>
            }
        >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full pb-8">
                {/* Editor Column */}
                <div className="space-y-6 overflow-auto pr-2 custom-scrollbar">
                    <Card className="p-6 space-y-6 border-border/50 shadow-sm hover:shadow-md transition-all">
                        <div className="flex items-center gap-2 pb-2 border-b">
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <FileText className="h-5 w-5 text-primary" />
                            </div>
                            <h3 className="font-semibold text-lg">Personal Info</h3>
                        </div>
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="fullName">Full Name</Label>
                                <Input id="fullName" placeholder="John Doe" className="bg-muted/30" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" placeholder="john@example.com" className="bg-muted/30" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input id="phone" placeholder="+1 234 567 890" className="bg-muted/30" />
                                </div>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6 space-y-6 border-border/50 shadow-sm hover:shadow-md transition-all">
                        <div className="flex items-center justify-between pb-2 border-b">
                            <h3 className="font-semibold text-lg">Experience</h3>
                            <Button variant="outline" size="sm" className="gap-2">
                                <Plus className="h-3 w-3" /> Add
                            </Button>
                        </div>
                        <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed rounded-xl bg-muted/10 hover:bg-muted/20 transition-colors">
                            <p className="text-sm text-muted-foreground">No experience added yet</p>
                            <Button variant="link" size="sm">Add your first role</Button>
                        </div>
                    </Card>

                    <Card className="p-6 space-y-6 border-border/50 shadow-sm hover:shadow-md transition-all">
                        <div className="flex items-center justify-between pb-2 border-b">
                            <h3 className="font-semibold text-lg">Education</h3>
                            <Button variant="outline" size="sm" className="gap-2">
                                <Plus className="h-3 w-3" /> Add
                            </Button>
                        </div>
                        <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed rounded-xl bg-muted/10 hover:bg-muted/20 transition-colors">
                            <p className="text-sm text-muted-foreground">No education added yet</p>
                            <Button variant="link" size="sm">Add your education</Button>
                        </div>
                    </Card>
                </div>

                {/* Preview Column */}
                <div className="hidden lg:flex justify-center bg-muted/30 rounded-xl p-8 overflow-auto border border-border/50">
                    <div
                        id="resume-preview"
                        className="w-full max-w-[210mm] bg-white text-black p-[20mm] shadow-2xl min-h-[297mm] transition-transform hover:scale-[1.01] duration-500 origin-top"
                        style={{ fontFamily: 'Times New Roman, serif' }}
                    >
                        <div className="text-center border-b-2 border-black pb-6 mb-8">
                            <h1 className="text-4xl font-bold uppercase tracking-wider mb-3">John Doe</h1>
                            <div className="flex justify-center gap-4 text-sm text-gray-600 font-sans">
                                <span>john@example.com</span>
                                <span>•</span>
                                <span>+1 234 567 890</span>
                                <span>•</span>
                                <span>New York, NY</span>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <section>
                                <h2 className="text-lg font-bold uppercase border-b border-black mb-4 tracking-wide">Professional Experience</h2>
                                <p className="text-gray-400 italic text-center py-4">Add experience to see it here...</p>
                            </section>

                            <section>
                                <h2 className="text-lg font-bold uppercase border-b border-black mb-4 tracking-wide">Education</h2>
                                <p className="text-gray-400 italic text-center py-4">Add education to see it here...</p>
                            </section>

                            <section>
                                <h2 className="text-lg font-bold uppercase border-b border-black mb-4 tracking-wide">Skills</h2>
                                <p className="text-gray-400 italic text-center py-4">Add skills to see it here...</p>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
};

export default ResumeEditor;
