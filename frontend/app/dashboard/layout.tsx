"use client";

import React from 'react';
import {
    LayoutDashboard,
    Library,
    Users,
    Settings,
    LogOut,
    Rocket,
    Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";

import { NewProjectDialog } from "@/components/dashboard/new-project-dialog";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-neutral-950 text-white overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 bg-black/50 backdrop-blur-xl flex flex-col">
                <div className="p-6 border-b border-white/5 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                        <Rocket className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-lg tracking-tight">HackathonKit<span className="text-indigo-500">AI</span></span>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {[
                        { name: 'Projects', icon: LayoutDashboard, href: '/dashboard' },
                        { name: 'Templates', icon: Library, href: '/dashboard/templates' },
                        { name: 'Team', icon: Users, href: '/dashboard/team' },
                        { name: 'Settings', icon: Settings, href: '/dashboard/settings' },
                    ].map((item) => {
                        const pathname = usePathname();
                        const isActive = pathname === item.href;
                        return (
                            <Link href={item.href} key={item.name}>
                                <Button
                                    variant="ghost"
                                    className={`w-full justify-start gap-3 hover:bg-white/5 ${isActive ? 'bg-white/5 text-white' : 'text-neutral-500'}`}
                                >
                                    <item.icon className="w-5 h-5" />
                                    {item.name}
                                </Button>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <Button variant="ghost" className="w-full justify-start gap-3 text-neutral-500 hover:text-red-400 hover:bg-red-400/10 transition-colors">
                        <LogOut className="w-5 h-5" />
                        Logout
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Top Header */}
                <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-black/20">
                    <h1 className="font-semibold text-lg">Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <NewProjectDialog>
                            <Button className="bg-indigo-600 hover:bg-indigo-700 gap-2">
                                <Plus className="w-4 h-4" /> New Project
                            </Button>
                        </NewProjectDialog>
                        <div className="w-8 h-8 rounded-full bg-neutral-800 border border-white/10" />
                    </div>
                </header>

                {/* Scrollable Area */}
                <div className="flex-1 overflow-y-auto p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
