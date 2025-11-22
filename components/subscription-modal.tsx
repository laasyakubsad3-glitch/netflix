"use client";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useState } from "react";

export function SubscriptionModal() {
    const [selectedPlan, setSelectedPlan] = useState<"basic" | "standard" | "premium">("premium");

    const plans = {
        basic: { price: "₹199", quality: "Good", resolution: "720p" },
        standard: { price: "₹499", quality: "Better", resolution: "1080p" },
        premium: { price: "₹649", quality: "Best", resolution: "4K+HDR" },
    };

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline" className="hidden">Subscribe</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] bg-zinc-900 text-white border-zinc-800">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">Choose your plan</DialogTitle>
                    <DialogDescription className="text-zinc-400">
                        Downgrade or upgrade at any time.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-3 gap-4 py-4">
                    {(Object.keys(plans) as Array<keyof typeof plans>).map((plan) => (
                        <div
                            key={plan}
                            className={`relative rounded-xl border-2 p-4 cursor-pointer transition-all ${selectedPlan === plan
                                    ? "border-red-600 bg-red-600/10"
                                    : "border-zinc-700 hover:border-zinc-500"
                                }`}
                            onClick={() => setSelectedPlan(plan)}
                        >
                            {selectedPlan === plan && (
                                <div className="absolute -top-3 -right-3 bg-red-600 rounded-full p-1">
                                    <Check className="w-4 h-4 text-white" />
                                </div>
                            )}
                            <h3 className="capitalize font-bold text-lg">{plan}</h3>
                            <p className="text-xl font-bold mt-2">{plans[plan].price}<span className="text-sm font-normal text-zinc-400">/mo</span></p>
                            <div className="mt-4 space-y-2 text-sm text-zinc-300">
                                <p>{plans[plan].quality} video quality</p>
                                <p>{plans[plan].resolution} resolution</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col gap-3 mt-4">
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg font-bold">
                        Pay {plans[selectedPlan].price} with Razorpay
                    </Button>
                    <p className="text-xs text-center text-zinc-500">
                        This is a secure 256-bit SSL encrypted payment.
                    </p>
                </div>
            </DialogContent>
        </Dialog>
    );
}
