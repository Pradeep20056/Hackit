import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Users, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TeamPage() {
    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-white">Your Team</h2>
                    <p className="text-neutral-500 text-sm">Collaborate with your teammates on AI generated projects.</p>
                </div>
                <Button className="bg-indigo-600 hover:bg-indigo-700 gap-2">
                    <UserPlus className="w-4 h-4" /> Invite Member
                </Button>
            </div>

            <Card className="bg-neutral-900/50 border-white/5 border-dashed">
                <CardContent className="py-20 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                        <Users className="w-8 h-8 text-neutral-500" />
                    </div>
                    <h3 className="text-lg font-medium text-white mb-2">Build your team</h3>
                    <p className="text-neutral-500 text-sm max-w-xs">
                        Teams are available on the Hackathon Pass and Pro plans.
                        Invite your friends to build together.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
