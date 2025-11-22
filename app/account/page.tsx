"use client";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";

export default function AccountPage() {
    return (
        <div className="min-h-screen bg-black text-white">
            <Navbar />
            <div className="pt-32 px-4 md:px-12 max-w-4xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold mb-8">Account</h1>

                <div className="space-y-6">
                    <div className="border-t border-zinc-800 py-6 flex flex-col md:flex-row gap-4">
                        <div className="w-full md:w-1/3">
                            <h2 className="text-zinc-400 text-lg uppercase">Membership & Billing</h2>
                            <Button variant="link" className="text-blue-500 p-0 h-auto mt-2">Cancel Membership</Button>
                        </div>
                        <div className="w-full md:w-2/3 space-y-2">
                            <div className="flex justify-between items-center">
                                <span className="font-bold">user@example.com</span>
                                <Button variant="link" className="text-blue-500">Change email</Button>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-zinc-400">Password: ********</span>
                                <Button variant="link" className="text-blue-500">Change password</Button>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-zinc-400">Phone: 012 345 6789</span>
                                <Button variant="link" className="text-blue-500">Change phone number</Button>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-zinc-800 py-6 flex flex-col md:flex-row gap-4">
                        <div className="w-full md:w-1/3">
                            <h2 className="text-zinc-400 text-lg uppercase">Plan Details</h2>
                        </div>
                        <div className="w-full md:w-2/3 flex justify-between items-center">
                            <span className="font-bold flex items-center gap-2">
                                Premium <span className="bg-zinc-800 text-xs px-1 rounded border border-zinc-600">ULTRA HD</span>
                            </span>
                            <Button variant="link" className="text-blue-500">Change plan</Button>
                        </div>
                    </div>

                    <div className="border-t border-zinc-800 py-6 flex flex-col md:flex-row gap-4">
                        <div className="w-full md:w-1/3">
                            <h2 className="text-zinc-400 text-lg uppercase">Settings</h2>
                        </div>
                        <div className="w-full md:w-2/3 space-y-2">
                            <p className="text-blue-500 cursor-pointer hover:underline">Parental controls</p>
                            <p className="text-blue-500 cursor-pointer hover:underline">Test participation</p>
                            <p className="text-blue-500 cursor-pointer hover:underline">Manage download devices</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
