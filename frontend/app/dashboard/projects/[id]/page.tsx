"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    ArrowLeft,
    Rocket,
    Layout,
    Settings,
    Database,
    Users,
    MessageSquare,
    Mail,
    Lock,
    Eye,
    Code,
    Sparkles,
    Loader2,
    Github
} from "lucide-react";
import Link from 'next/link';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ProjectPreviewPage() {
    const { id } = useParams();
    const router = useRouter();
    const [project, setProject] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProject();
    }, [id]);

    const fetchProject = async () => {
        try {
            const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';
            const response = await fetch(`${backendUrl}/api/projects/`);
            const projects = await response.json();
            const found = projects.find((p: any) => p.id === id);
            setProject(found);
        } catch (error) {
            console.error("Error fetching project:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-neutral-950 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            </div>
        );
    }

    if (!project) {
        return (
            <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center text-white">
                <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
                <Link href="/dashboard">
                    <Button variant="outline">Back to Dashboard</Button>
                </Link>
            </div>
        );
    }

    // Determine MVP features based on the description/name
    const isMessenger = project.name?.toLowerCase().includes('messenger') || project.description?.toLowerCase().includes('chat');
    const isPortal = project.name?.toLowerCase().includes('portal') || project.description?.toLowerCase().includes('management');

    return (
        <div className="min-h-screen bg-neutral-950 text-white flex flex-col">
            {/* Top Bar */}
            <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-black/40 backdrop-blur-xl sticky top-0 z-50">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard">
                        <Button variant="ghost" size="icon" className="hover:bg-white/5">
                            <ArrowLeft className="w-5 h-5 text-neutral-400" />
                        </Button>
                    </Link>
                    <div className="flex items-center gap-2">
                        <Rocket className="w-5 h-5 text-indigo-500" />
                        <span className="font-bold">{project.name}</span>
                        <Badge variant="outline" className="text-[10px] bg-indigo-500/10 text-indigo-400 border-indigo-500/20 ml-2">MVP PREVIEW</Badge>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-xs">
                        <Code className="w-3 h-3 mr-2" /> View Code
                    </Button>
                    <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-xs">
                        Publish MVP
                    </Button>
                </div>
            </header>

            <div className="flex-1 flex overflow-hidden">
                {/* MVP Sidebar Navigation Mockup */}
                <aside className="w-20 border-r border-white/5 bg-black/20 flex flex-col items-center py-8 gap-8">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600/20 flex items-center justify-center">
                        <Layout className="w-5 h-5 text-indigo-400" />
                    </div>
                    <Users className="w-5 h-5 text-neutral-500 hover:text-white cursor-pointer transition-colors" />
                    <MessageSquare className="w-5 h-5 text-neutral-500 hover:text-white cursor-pointer transition-colors" />
                    <Database className="w-5 h-5 text-neutral-500 hover:text-white cursor-pointer transition-colors" />
                    <div className="mt-auto">
                        <Settings className="w-5 h-5 text-neutral-500 hover:text-white cursor-pointer transition-colors" />
                    </div>
                </aside>

                {/* Main MVP Interface */}
                <main className="flex-1 overflow-y-auto p-12 bg-[#050505]">
                    <div className="max-w-5xl mx-auto">
                        {/* Header Section */}
                        <div className="flex justify-between items-start mb-12">
                            <div className="space-y-2">
                                <h1 className="text-4xl font-bold tracking-tight">{project.name}</h1>
                                <p className="text-neutral-400 text-lg max-w-2xl">{project.description}</p>
                            </div>
                            <div className="flex gap-4">
                                <Card className="bg-indigo-600/5 border-indigo-500/20 border p-4 text-center min-w-[120px]">
                                    <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">Users</p>
                                    <p className="text-2xl font-bold">1,204</p>
                                </Card>
                                <Card className="bg-white/5 border-white/5 border p-4 text-center min-w-[120px]">
                                    <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest mb-1">Status</p>
                                    <p className="text-2xl font-bold text-green-500 uppercase text-sm">Active</p>
                                </Card>
                            </div>
                        </div>

                        {/* Functional Mockup Content */}
                        <Tabs defaultValue="preview" className="space-y-8">
                            <TabsList className="bg-white/5 border border-white/10 p-1">
                                <TabsTrigger value="preview" className="data-[state=active]:bg-indigo-600">Product Preview</TabsTrigger>
                                <TabsTrigger value="auth" className="data-[state=active]:bg-indigo-600">User Auth</TabsTrigger>
                                <TabsTrigger value="database" className="data-[state=active]:bg-indigo-600">Data Schema</TabsTrigger>
                            </TabsList>

                            <TabsContent value="preview" className="space-y-8 mt-0 outline-none">
                                <div className="grid grid-cols-12 gap-8">
                                    {/* Left Column: Core Feature Preview */}
                                    <div className="col-span-8 space-y-8">
                                        <Card className="bg-neutral-900/50 border-white/5 overflow-hidden shadow-2xl">
                                            <div className="p-4 border-b border-white/5 bg-black/40 flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div className="flex gap-1.5">
                                                        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40" />
                                                        <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
                                                        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40" />
                                                    </div>
                                                    <span className="text-xs text-neutral-500 font-mono ml-4">mvp_preview_v1.0</span>
                                                </div>
                                                <Badge className="bg-green-500/20 text-green-500 hover:bg-green-500/20 text-[10px] border-none">LIVE SYNC</Badge>
                                            </div>
                                            <div className="p-0 h-[400px] relative">
                                                {isMessenger ? (
                                                    <div className="flex h-full text-white">
                                                        <div className="w-64 border-r border-white/5 p-4 flex flex-col gap-4 bg-neutral-900/30">
                                                            {[1, 2, 3, 4].map(i => (
                                                                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer">
                                                                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center font-bold text-indigo-400">U{i}</div>
                                                                    <div className="flex-1 min-w-0">
                                                                        <p className="text-sm font-medium truncate">User {i}</p>
                                                                        <p className="text-xs text-neutral-500 truncate">Online</p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                        <div className="flex-1 flex flex-col bg-black/40">
                                                            <div className="p-4 border-b border-white/5 font-medium flex items-center gap-2">
                                                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                                                User 1
                                                            </div>
                                                            <div className="flex-1 p-6 space-y-4">
                                                                <div className="bg-indigo-600 ml-auto p-3 rounded-2xl rounded-tr-none text-sm max-w-[70%]">Testing real-time features!</div>
                                                                <div className="bg-neutral-800 p-3 rounded-2xl rounded-tl-none text-sm max-w-[70%] text-neutral-100">Looks amazing and responsive.</div>
                                                            </div>
                                                            <div className="p-4 flex gap-2 border-t border-white/5 bg-black/20">
                                                                <Input className="flex-1 bg-black/40 border-white/10 rounded-full h-10 px-4" placeholder="Type a message..." />
                                                                <Button size="icon" className="rounded-full bg-indigo-600 h-10 w-10"><Rocket className="w-4 h-4" /></Button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="flex items-center justify-center h-full flex-col p-12 text-center bg-black/40">
                                                        <Sparkles className="w-16 h-16 text-indigo-500 mb-6 animate-pulse" />
                                                        <h3 className="text-xl font-bold mb-2">Generating Live Interface</h3>
                                                        <p className="text-neutral-500 max-w-sm">
                                                            AI is synthesizing the React components for your unique project requirements.
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        </Card>
                                    </div>

                                    {/* Right Column: Details & Actions */}
                                    <div className="col-span-4 space-y-8">
                                        <div className="space-y-4">
                                            <h4 className="text-sm font-bold text-neutral-500 uppercase tracking-widest">Project Info</h4>
                                            <div className="space-y-4">
                                                <div className="flex justify-between items-center py-2 border-b border-white/5">
                                                    <span className="text-sm text-neutral-400">Created</span>
                                                    <span className="text-sm font-medium">{new Date(project.created_at).toLocaleDateString()}</span>
                                                </div>
                                                <div className="flex justify-between items-center py-2 border-b border-white/5">
                                                    <span className="text-sm text-neutral-400">Framework</span>
                                                    <Badge variant="outline" className="text-[10px] border-white/10">Next.js 14</Badge>
                                                </div>
                                                <div className="flex justify-between items-center py-2 border-b border-white/5">
                                                    <span className="text-sm text-neutral-400">Template</span>
                                                    <span className="text-sm font-medium">Standard SaaS</span>
                                                </div>
                                            </div>
                                        </div>

                                        <Card className="bg-indigo-600/10 border-indigo-500/20 p-6 space-y-4">
                                            <h4 className="font-bold text-indigo-400 flex items-center gap-2"><Sparkles className="w-4 h-4" /> AI Summary</h4>
                                            <p className="text-sm text-neutral-300 leading-relaxed italic">
                                                "This project focuses on providing a high-performance {isMessenger ? 'real-time engagement platform' : 'management workflow'} that scales with user growth."
                                            </p>
                                            <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-sm h-11">
                                                Launch Full Code Editor
                                            </Button>
                                        </Card>
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="auth" className="mt-0 outline-none">
                                <div className="grid grid-cols-2 gap-8">
                                    <Card className="bg-neutral-900/50 border-white/5 p-8 flex flex-col items-center justify-center">
                                        <div className="w-full max-w-sm space-y-6">
                                            <div className="text-center space-y-2">
                                                <h3 className="text-2xl font-bold">Sign In to {project.name}</h3>
                                                <p className="text-neutral-500 text-sm">Experience the generated user flow</p>
                                            </div>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <Label>Email</Label>
                                                    <Input className="bg-black/50 border-white/10" placeholder="user@example.com" />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label>Password</Label>
                                                    <Input type="password" className="bg-black/50 border-white/10" placeholder="••••••••" />
                                                </div>
                                                <Button className="w-full bg-indigo-600">Sign In</Button>
                                            </div>
                                            <div className="text-center mt-4">
                                                <span className="text-xs text-neutral-500">Demo Auth provided by Supabase</span>
                                            </div>
                                        </div>
                                    </Card>
                                    <div className="space-y-6">
                                        <h4 className="font-bold text-lg">Auth Configuration</h4>
                                        <div className="grid gap-4">
                                            <Card className="bg-white/5 border-white/5 p-4 flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <Mail className="w-4 h-4 text-neutral-400" />
                                                    <span className="text-sm">Email/Password</span>
                                                </div>
                                                <Badge className="bg-green-500/20 text-green-500 border-none">Enabled</Badge>
                                            </Card>
                                            <Card className="bg-white/5 border-white/5 p-4 flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <Github className="w-4 h-4 text-neutral-400" />
                                                    <span className="text-sm">GitHub OAuth</span>
                                                </div>
                                                <Badge variant="outline" className="border-white/10 text-neutral-500">Setup Required</Badge>
                                            </Card>
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>

                            <TabsContent value="database" className="mt-0 outline-none">
                                <Card className="bg-neutral-900/50 border-white/5 p-0 overflow-hidden">
                                    <div className="bg-black/40 p-4 border-b border-white/5 flex items-center gap-2 font-mono text-xs">
                                        <Database className="w-4 h-4 text-indigo-400" /> schema.sql
                                    </div>
                                    <div className="p-6 font-mono text-sm text-neutral-400 bg-black/20 overflow-x-auto whitespace-pre">
                                        {`-- Generated Database Schema
CREATE TABLE profiles (
  id uuid REFERENCES auth.users NOT NULL PRIMARY KEY,
  updated_at timestamp with time zone,
  username text UNIQUE,
  full_name text,
  avatar_url text,
  website text,
  CONSTRAINT username_length CHECK (char_length(username) >= 3)
);

CREATE TABLE ${isMessenger ? 'messages' : 'items'} (
  id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  created_at timestamp with time zone DEFAULT now(),
  user_id uuid REFERENCES auth.users NOT NULL,
  content text NOT NULL
);`}
                                    </div>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </div>
                </main>
            </div>
        </div>
    );
}
