"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Rocket, Loader2, Github, Mail, AlertCircle, CheckCircle2 } from "lucide-react";

export default function AuthPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fullName, setFullName] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        } else {
            router.push('/dashboard');
            router.refresh();
        }
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                },
            },
        });

        if (error) {
            setError(error.message);
        } else {
            setSuccess("Check your email for the confirmation link!");
        }
        setLoading(false);
    };

    return (
        <div className="dark min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-4 selection:bg-indigo-500/30">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-[500px] bg-indigo-600/10 blur-[120px] -z-10 rounded-full opacity-30" />

            <Link href="/" className="flex items-center gap-2 mb-8 group">
                <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Rocket className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-2xl tracking-tight text-white">HackathonKit<span className="text-indigo-500">AI</span></span>
            </Link>

            <Card className="w-full max-w-md bg-neutral-900/50 border-white/5 backdrop-blur-xl shadow-2xl overflow-hidden">
                <Tabs defaultValue="login" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 h-14 bg-black/40 rounded-none border-b border-white/5">
                        <TabsTrigger value="login" className="data-[state=active]:bg-indigo-600/10 data-[state=active]:text-indigo-400 rounded-none transition-all">Login</TabsTrigger>
                        <TabsTrigger value="signup" className="data-[state=active]:bg-indigo-600/10 data-[state=active]:text-indigo-400 rounded-none transition-all">Signup</TabsTrigger>
                    </TabsList>

                    <div className="p-6">
                        <TabsContent value="login">
                            <form onSubmit={handleLogin} className="space-y-4">
                                <div className="space-y-2 text-center mb-6">
                                    <h1 className="text-2xl font-bold text-white">Welcome back</h1>
                                    <p className="text-neutral-400 text-sm">Enter your credentials to access your projects</p>
                                </div>

                                {error && (
                                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-2 text-red-500 text-sm animate-in fade-in slide-in-from-top-1">
                                        <AlertCircle className="w-4 h-4" />
                                        {error}
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email_login" className="text-neutral-300">Email Address</Label>
                                        <div className="relative group">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 group-focus-within:text-indigo-400 transition-colors" />
                                            <Input
                                                id="email_login"
                                                type="email"
                                                placeholder="name@example.com"
                                                className="bg-black/50 border-white/10 pl-10 focus:border-indigo-500/50 placeholder:text-neutral-500"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password_login" className="text-neutral-300">Password</Label>
                                            <a href="#" className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">Forgot password?</a>
                                        </div>
                                        <Input
                                            id="password_login"
                                            type="password"
                                            className="bg-black/50 border-white/10 focus:border-indigo-500/50 placeholder:text-neutral-500"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>

                                <Button disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 h-11 text-white mt-4">
                                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign In"}
                                </Button>

                                <div className="relative my-6">
                                    <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t border-white/5"></span>
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-neutral-900 px-2 text-neutral-500">Or continue with</span>
                                    </div>
                                </div>

                                <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-white gap-2 h-11">
                                    <Github className="w-4 h-4" /> Github
                                </Button>
                            </form>
                        </TabsContent>

                        <TabsContent value="signup">
                            <form onSubmit={handleSignup} className="space-y-4">
                                <div className="space-y-2 text-center mb-6">
                                    <h1 className="text-2xl font-bold text-white">Create an account</h1>
                                    <p className="text-neutral-400 text-sm">Start building your next masterpiece today</p>
                                </div>

                                {error && (
                                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-2 text-red-500 text-sm">
                                        <AlertCircle className="w-4 h-4" />
                                        {error}
                                    </div>
                                )}

                                {success && (
                                    <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center gap-2 text-green-500 text-sm animate-in fade-in slide-in-from-top-1">
                                        <CheckCircle2 className="w-4 h-4" />
                                        {success}
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name" className="text-neutral-300">Full Name</Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            placeholder="John Doe"
                                            className="bg-black/50 border-white/10 focus:border-indigo-500/50 placeholder:text-neutral-500"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="email_signup" className="text-neutral-300">Email Address</Label>
                                        <Input
                                            id="email_signup"
                                            type="email"
                                            placeholder="name@example.com"
                                            className="bg-black/50 border-white/10 focus:border-indigo-500/50 placeholder:text-neutral-500"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="password_signup" className="text-neutral-300">Password</Label>
                                        <Input
                                            id="password_signup"
                                            type="password"
                                            placeholder="••••••••"
                                            className="bg-black/50 border-white/10 focus:border-indigo-500/50 placeholder:text-neutral-500"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                        <p className="text-[10px] text-neutral-500 italic">Minimum 8 characters</p>
                                    </div>
                                </div>

                                <Button disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 h-11 text-white mt-4">
                                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Account"}
                                </Button>
                            </form>
                        </TabsContent>
                    </div>
                </Tabs>

                <CardFooter className="flex flex-col gap-4 border-t border-white/5 bg-black/20 p-6">
                    <p className="text-[10px] text-center text-neutral-500 leading-relaxed uppercase tracking-widest">
                        By continuing, you agree to our <span className="text-neutral-400 hover:text-white cursor-pointer underline underline-offset-2">Terms of Service</span> and <span className="text-neutral-400 hover:text-white cursor-pointer underline underline-offset-2">Privacy Policy</span>.
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
