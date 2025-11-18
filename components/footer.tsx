"use client";

import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";

const footerLinks = {
	Product: [
		{ label: "Features", href: "#features" },
		{ label: "Pricing", href: "#" },
		{ label: "Security", href: "#" },
	],
	Company: [
		{ label: "About Us", href: "#" },
		{ label: "Blog", href: "#" },
		{ label: "Careers", href: "#" },
	],
	Resources: [
		{ label: "Documentation", href: "#" },
		{ label: "Support", href: "#" },
		{ label: "Contact", href: "#" },
	],
	Legal: [
		{ label: "Privacy", href: "#" },
		{ label: "Terms", href: "#" },
		{ label: "Cookie Policy", href: "#" },
	],
};

export default function Footer() {
	return (
		<footer className="bg-slate-900 text-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
				{/* Newsletter */}
				<div className="mb-16 pb-16 border-b border-white/10">
					<h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
					<p className="text-white/70 mb-6 max-w-md">
						Get the latest updates on new features and announcements.
					</p>
					<div className="flex gap-2 max-w-md">
						<input
							type="email"
							placeholder="Enter your email"
							className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-500"
						/>
						<button className="bg-cyan-600 text-white px-6 py-2 rounded-lg hover:bg-cyan-700 transition font-medium flex items-center gap-2">
							Subscribe <ArrowRight size={16} />
						</button>
					</div>
				</div>

				{/* Links Grid */}
				<div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
					{Object.entries(footerLinks).map(([category, links]) => (
						<div key={category}>
							<h4 className="font-semibold text-white mb-4">{category}</h4>
							<ul className="space-y-3">
								{links.map((link) => (
									<li key={link.label}>
										<Link
											href={link.href}
											className="text-white/60 hover:text-white transition text-sm"
										>
											{link.label}
										</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				{/* Bottom */}
				<div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
					<div className="flex items-center gap-3">
						<div className="">
							<Link
								href="/admin/login"
								className=" hover:text-foreground  w-8 h-8 bg-cyan-600 rounded-lg flex items-center justify-center text-white font-bold"
							>
								<Package size={20} />
							</Link>
						</div>
						<span className="font-semibold">ReserveTransit</span>
					</div>
					<p className="text-white/60 text-sm">
						© 2025 ReserveTransit. All rights reserved.
					</p>
				</div>
			</div>
		</footer>
	);
}
