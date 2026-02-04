"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    MoreVertical,
    ExternalLink,
    Github,
    Clock,
    Code,
    Plus,
    Loader2
} from "lucide-react";
import { NewProjectDialog } from "@/components/dashboard/new-project-dialog";
import Link from 'next/link';

export default function DashboardPage() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000';
            const response = await fetch(`${backendUrl}/api/projects/`);

            const data = await response.json();
            setProjects(data);
        } catch (error) {
            console.error("Error fetching projects:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
            </div>
        );
    }
    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-white">Your Projects</h2>
                    <p className="text-neutral-500 text-sm">Manage and deploy your generated MVPs.</p>
                </div>
                <div className="flex gap-2">
                    <Badge variant="outline" className="border-indigo-500/30 text-indigo-400">
                        1/10 Projects Used
                    </Badge>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <Card key={project.id} className="bg-neutral-900/50 border-white/5 hover:border-white/10 transition-all overflow-hidden group">
                        <CardHeader className="pb-3">
                            <div className="flex items-center justify-between mb-2">
                                <Badge
                                    variant="outline"
                                    className={project.status === 'Ready' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20 animate-pulse'}
                                >
                                    {project.status}
                                </Badge>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-neutral-500 hover:text-white">
                                    <MoreVertical className="w-4 h-4" />
                                </Button>
                            </div>
                            <CardTitle className="text-xl group-hover:text-indigo-400 transition-colors">{project.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="pb-6">
                            <p className="text-neutral-400 text-sm line-clamp-2 mb-4">
                                {project.description}
                            </p>
                            <div className="flex items-center gap-4 text-xs text-neutral-500">
                                <div className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> {new Date(project.created_at).toLocaleDateString()}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Code className="w-3 h-3" /> {project.template}
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="bg-white/5 p-4 flex gap-2">
                            <Button size="sm" variant="ghost" asChild className="flex-1 gap-2 hover:bg-white/10 text-white">
                                <a href={project.repository_url || '#'} target="_blank" rel="noopener noreferrer">
                                    <Github className="w-4 h-4" /> Repo
                                </a>
                            </Button>
                            <Button size="sm" asChild className="flex-1 bg-indigo-600 hover:bg-indigo-700 gap-2">
                                <Link href={project.deployment_url || '#'}>
                                    <ExternalLink className="w-4 h-4" /> Open
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}

                {/* Placeholder for empty state / new project */}
                <NewProjectDialog>
                    <button className="h-full border-2 border-dashed border-white/5 rounded-xl flex flex-col items-center justify-center p-8 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all group w-full">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors">
                            <Plus className="w-6 h-6 text-neutral-500 group-hover:text-indigo-400" />
                        </div>
                        <span className="font-medium text-neutral-500 group-hover:text-indigo-400 text-white">Create New Project</span>
                    </button>
                </NewProjectDialog>
            </div>
        </div>
    );
}
