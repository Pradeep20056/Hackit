import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Library, Layout, Shield, Database, Users } from "lucide-react";

export default function TemplatesPage() {
    const TEMPLATES = [
        {
            name: "SaaS Starter",
            description: "Next.js 14, Tailwind, Supabase Auth & DB, Stripe logic.",
            icon: Rocket,
            category: "Fullstack"
        },
        {
            name: "AI Chatbot",
            description: "FastAPI, LangChain, Vercel AI SDK, Streaming response.",
            icon: Shield,
            category: "AI"
        },
        {
            name: "Collaborative Board",
            description: "Real-time cursors, presence, and shared state using WebSockets.",
            icon: Users,
            category: "Real-time"
        }
    ];

    return (
        <div className="max-w-6xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">Project Templates</h2>
                <p className="text-neutral-500 text-sm">Choose a base for your MVP or let AI pick the best one.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {TEMPLATES.map((tpl, i) => (
                    <Card key={i} className="bg-neutral-900/50 border-white/5 hover:border-indigo-500/20 transition-all group cursor-pointer">
                        <CardHeader>
                            <div className="flex items-center justify-between mb-2">
                                <Badge variant="outline" className="text-[10px] text-indigo-400 border-indigo-500/20">
                                    {tpl.category}
                                </Badge>
                            </div>
                            <CardTitle className="text-xl group-hover:text-indigo-400 transition-colors">{tpl.name}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-neutral-400 text-sm leading-relaxed">
                                {tpl.description}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

const Rocket = (props: any) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.71-2.13.09-2.91a2.18 2.18 0 0 0-3.09-.09Z" />
        <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-3 5-3" />
        <path d="M12 15v5s3.03-.55 5-2c2.2-1.62 3-5 3-5" />
        <line x1="10" y1="5" x2="11" y2="6" />
        <line x1="18" y1="13" x2="19" y2="14" />
    </svg>
)
