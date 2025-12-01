"use client";

import { motion } from "framer-motion";
import { TiltCard } from "@/components/ui/TiltCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { User, Bell, Lock, Globe } from "lucide-react";
import { ImageMaskedText } from "@/components/ui/image-masked-text";

import { toast } from "sonner";

export default function SettingsPage() {
    const handleSaveProfile = () => {
        toast.success("Profile updated successfully", {
            description: "Your changes have been saved to your profile.",
        });
    };

    const handleUpdatePassword = () => {
        toast.success("Password updated", {
            description: "Your password has been changed securely.",
        });
    };

    return (
        <div className="space-y-8 max-w-4xl">
            <div>
                <ImageMaskedText
                    text="Settings"
                    imageSrc="/hero-bg.png"
                    className="text-3xl font-bold mb-2 tracking-tighter"
                />
                <p className="text-metallic-200/60">Manage your account and preferences.</p>
            </div>

            {/* Profile Settings */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <TiltCard className="p-6 glass-card">
                    <div className="flex items-center gap-3 mb-6">
                        <User className="w-5 h-5 text-metallic-400" />
                        <h2 className="text-xl font-semibold text-white">Profile</h2>
                    </div>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="firstName" className="text-metallic-200">First Name</Label>
                                <Input id="firstName" placeholder="John" className="bg-white/5 border-white/10 text-white" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lastName" className="text-metallic-200">Last Name</Label>
                                <Input id="lastName" placeholder="Doe" className="bg-white/5 border-white/10 text-white" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-metallic-200">Email</Label>
                            <Input id="email" type="email" placeholder="john@example.com" className="bg-white/5 border-white/10 text-white" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="company" className="text-metallic-200">Company</Label>
                            <Input id="company" placeholder="Acme Inc." className="bg-white/5 border-white/10 text-white" />
                        </div>
                        <Button onClick={handleSaveProfile} className="bg-metallic-600 hover:bg-metallic-500 text-white">Save Changes</Button>
                    </div>
                </TiltCard>
            </motion.div>

            {/* Notifications */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <TiltCard className="p-6 glass-card">
                    <div className="flex items-center gap-3 mb-6">
                        <Bell className="w-5 h-5 text-metallic-400" />
                        <h2 className="text-xl font-semibold text-white">Notifications</h2>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-white">Email Notifications</p>
                                <p className="text-sm text-metallic-200/60">Receive updates via email</p>
                            </div>
                            <Switch />
                        </div>
                        <Separator className="bg-white/10" />
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-white">Weekly Reports</p>
                                <p className="text-sm text-metallic-200/60">Get weekly sustainability summaries</p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                        <Separator className="bg-white/10" />
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-white">Goal Reminders</p>
                                <p className="text-sm text-metallic-200/60">Reminders when approaching goals</p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                    </div>
                </TiltCard>
            </motion.div>

            {/* Security */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <TiltCard className="p-6 glass-card">
                    <div className="flex items-center gap-3 mb-6">
                        <Lock className="w-5 h-5 text-metallic-400" />
                        <h2 className="text-xl font-semibold text-white">Security</h2>
                    </div>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="currentPassword" className="text-metallic-200">Current Password</Label>
                            <Input id="currentPassword" type="password" className="bg-white/5 border-white/10 text-white" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="newPassword" className="text-metallic-200">New Password</Label>
                            <Input id="newPassword" type="password" className="bg-white/5 border-white/10 text-white" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword" className="text-metallic-200">Confirm Password</Label>
                            <Input id="confirmPassword" type="password" className="bg-white/5 border-white/10 text-white" />
                        </div>
                        <Button onClick={handleUpdatePassword} className="bg-metallic-600 hover:bg-metallic-500 text-white">Update Password</Button>
                    </div>
                </TiltCard>
            </motion.div>
        </div>
    );
}
