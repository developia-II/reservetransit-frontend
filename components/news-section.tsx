"use client";

import Link from "next/link";
import { ArrowRight, AlertCircle, Zap, TrendingUp } from "lucide-react";

const news = [
	{
		icon: Zap,
		category: "Feature",
		title: "New AI-Powered Route Optimization",
		description:
			"Automatically optimize delivery routes to save time and reduce costs.",
		date: "Nov 13, 2025",
	},
	{
		icon: TrendingUp,
		category: "Update",
		title: "Analytics Dashboard Now Available",
		description:
			"Get insights into your shipping patterns with our new comprehensive analytics.",
		date: "Nov 10, 2025",
	},
	{
		icon: AlertCircle,
		category: "Alert",
		title: "System Maintenance Scheduled",
		description:
			"We will be performing maintenance on Nov 20. Expected downtime: 2 hours.",
		date: "Nov 8, 2025",
	},
];

export default function NewsSection() {
	return (
		<section id="news" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
			<div className="max-w-6xl mx-auto">
				<div className="text-center mb-16">
					<h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
						Latest Updates
					</h2>
					<p className="text-lg text-slate-600 max-w-2xl mx-auto">
						Stay informed about new features, updates, and important
						announcements.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{news.map((item, index) => {
						const Icon = item.icon;
						return (
							<div
								key={index}
								className="bg-slate-50 rounded-xl p-8 border border-slate-200 hover:border-cyan-500 hover:shadow-lg transition group cursor-pointer"
							>
								<div className="inline-block bg-cyan-100 p-3 rounded-lg mb-4 group-hover:bg-cyan-200 transition">
									<Icon size={24} className="text-cyan-600" />
								</div>
								<div className="text-xs font-medium text-cyan-600 mb-2 uppercase tracking-wide">
									{item.category}
								</div>
								<h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-cyan-600 transition">
									{item.title}
								</h3>
								<p className="text-slate-600 text-sm leading-relaxed mb-4">
									{item.description}
								</p>
								<div className="flex items-center justify-between">
									<span className="text-xs text-slate-500">{item.date}</span>
									<ArrowRight
										size={16}
										className="text-cyan-600 opacity-0 group-hover:opacity-100 transition transform group-hover:translate-x-1"
									/>
								</div>
							</div>
						);
					})}
				</div>

				<div className="text-center mt-12">
					<Link
						href="#"
						className="inline-flex items-center gap-2 text-cyan-600 font-medium hover:gap-3 transition"
					>
						View All News <ArrowRight size={18} />
					</Link>
				</div>
			</div>
		</section>
	);
}
