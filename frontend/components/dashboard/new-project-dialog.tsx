"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Rocket,
    Sparkles,
    Loader2,
    CheckCircle2,
    Bot
} from "lucide-react";

// NOTE: I'll use the actual shadcn components if they were installed correctly.
// Since I ran 'npx shadcn-ui@latest add dialog', they should be in @/components/ui/dialog

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export function NewProjectDialog({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(false);
    const [prompt, setPrompt] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [step, setStep] = useState(1);

    const handleGenerate = async () => {
        if (!prompt) return;

        setIsGenerating(true);
        setStep(1);

        try {
            // Step 1: UI Simulation delay
            await new Promise(resolve => setTimeout(resolve, 1500));
            setStep(2);

            // Step 2: Real API Call
            const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';
            const response = await fetch(`${backendUrl}/api/projects/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ prompt }),
            });

            if (!response.ok) throw new Error('Failed to generate project');

            const data = await response.json();

            setStep(3);
            await new Promise(resolve => setTimeout(resolve, 1500));

            setIsGenerating(false);
            setOpen(false);
            setStep(1);
            setPrompt("");

            // Refresh the dashboard to show the new project
            window.location.reload();

        } catch (error) {
            console.error("Generation error:", error);
            setIsGenerating(false);
            alert("Error generating project. Please try again.");
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px] bg-neutral-900 border-white/10 text-white">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-2xl font-bold">
                        <Sparkles className="w-6 h-6 text-indigo-500" />
                        Generate Your MVP
                    </DialogTitle>
                    <DialogDescription className="text-neutral-400">
                        Describe your project idea in plain English. We'll handle the rest.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid gap-6 py-4">
                    {!isGenerating ? (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="prompt" className="text-neutral-300">Project Idea</Label>
                                <Textarea
                                    id="prompt"
                                    placeholder="e.g., I want a real-time collaborative code editor like Replit..."
                                    className="bg-black/50 border-white/10 h-32 focus:border-indigo-500/50 placeholder:text-neutral-500 text-white"
                                    value={prompt}
                                    onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPrompt(e.target.value)}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 rounded-lg border border-white/5 bg-white/5 cursor-pointer hover:border-indigo-500/30 transition-colors group">
                                    <p className="text-xs font-bold text-indigo-500 mb-1">PROMPT TIP</p>
                                    <p className="text-xs text-neutral-400">Be specific about features like "auth", "real-time", or "admin dashboard".</p>
                                </div>
                                <div className="p-3 rounded-lg border border-white/5 bg-white/5 cursor-pointer hover:border-indigo-500/30 transition-colors group">
                                    <p className="text-xs font-bold text-indigo-500 mb-1">TEMPLATES</p>
                                    <p className="text-xs text-neutral-400">AI will auto-select the best base template for your idea.</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="py-12 flex flex-col items-center justify-center space-y-6">
                            <div className="relative">
                                <div className="w-16 h-16 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin" />
                                <Bot className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-indigo-500" />
                            </div>
                            <div className="space-y-3 text-center w-full">
                                {[
                                    { id: 1, text: "Understanding project intent..." },
                                    { id: 2, text: "Selecting base template (Chat App)..." },
                                    { id: 3, text: "Synthesizing code components..." }
                                ].map((s) => (
                                    <div key={s.id} className={`flex items-center justify-center gap-2 transition-opacity duration-300 ${step >= s.id ? 'opacity-100' : 'opacity-20'}`}>
                                        {step > s.id ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <div className="w-4 h-4" />}
                                        <span className="text-sm font-medium">{s.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {!isGenerating && (
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setOpen(false)} className="text-neutral-500">Cancel</Button>
                        <Button
                            onClick={handleGenerate}
                            disabled={!prompt}
                            className="bg-indigo-600 hover:bg-indigo-700 gap-2 px-8"
                        >
                            <Rocket className="w-4 h-4" /> Start Generation
                        </Button>
                    </DialogFooter>
                )}
            </DialogContent>
        </Dialog>
    );
}
