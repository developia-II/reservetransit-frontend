"use client";

import { Package, Zap, Shield, TrendingUp, Clock, Users } from "lucide-react";

const features = [
	{
		icon: Package,
		title: "Real-Time Tracking",
		description:
			"Monitor your shipments every step of the way with live updates and precise location data.",
	},
	{
		icon: Zap,
		title: "Lightning Fast",
		description:
			"Get instant notifications and updates. Never miss a delivery milestone or status change.",
	},
	{
		icon: Shield,
		title: "Secure & Reliable",
		description:
			"Enterprise-grade security with 99.9% uptime guarantee. Your data is always protected.",
	},
	{
		icon: Clock,
		title: "Time-Saving",
		description:
			"Automate tracking status updates and reduce manual work with intelligent workflows.",
	},
	{
		icon: Users,
		title: "Customer Updates",
		description:
			"Keep your customers in the loop with beautiful, automated tracking notifications.",
	},
	{
		icon: TrendingUp,
		title: "Analytics & Insights",
		description:
			"Understand your shipping patterns with comprehensive analytics and reporting.",
	},
];

export default function FeaturesSection() {
	return (
		<section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
			<div className="max-w-6xl mx-auto">
				<div className="text-center mb-16">
					<h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
						Everything You Need
					</h2>
					<p className="text-lg text-slate-600 max-w-2xl mx-auto">
						Built for modern logistics operations. Powerful features designed to
						scale with your business.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{features.map((feature, index) => {
						const Icon = feature.icon;
						return (
							<div
								key={index}
								className="bg-white rounded-xl p-8 border border-slate-200 hover:border-cyan-500 hover:shadow-lg transition group"
							>
								<div className="inline-block bg-cyan-100 p-3 rounded-lg mb-4 group-hover:bg-cyan-200 transition">
									<Icon size={24} className="text-cyan-600" />
								</div>
								<h3 className="text-xl font-bold text-slate-900 mb-2">
									{feature.title}
								</h3>
								<p className="text-slate-600 leading-relaxed">
									{feature.description}
								</p>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
