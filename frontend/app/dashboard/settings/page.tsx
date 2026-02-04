import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Settings, User, Bell, Shield, Wallet } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
    return (
        <div className="max-w-4xl">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white">Settings</h2>
                <p className="text-neutral-500 text-sm">Manage your account and platform preferences.</p>
            </div>

            <div className="space-y-6">
                <Card className="bg-neutral-900/50 border-white/5 overflow-hidden">
                    <CardHeader className="border-b border-white/5 bg-white/5">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <User className="w-5 h-5 text-indigo-400" /> Personal Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-neutral-400">Full Name</Label>
                                <Input placeholder="John Doe" className="bg-black/50 border-white/10" />
                            </div>
                            <div className="space-y-2">
                                <Label className="text-neutral-400">Email Address</Label>
                                <Input placeholder="john@example.com" className="bg-black/50 border-white/10" disabled />
                            </div>
                        </div>
                        <Button className="bg-indigo-600 hover:bg-indigo-700">Save Changes</Button>
                    </CardContent>
                </Card>

                <Card className="bg-neutral-900/50 border-white/5 overflow-hidden">
                    <CardHeader className="border-b border-white/5 bg-white/5">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Shield className="w-5 h-5 text-indigo-400" /> API Access
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4 text-sm text-neutral-400">
                        <p>Your API keys are used to authenticate requests to the backend.</p>
                        <div className="p-3 rounded bg-black/50 border border-white/10 font-mono text-xs text-indigo-400">
                            hk_live_************************
                        </div>
                        <Button variant="outline" className="border-white/10 hover:bg-white/5 text-white">Regenerate Key</Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
