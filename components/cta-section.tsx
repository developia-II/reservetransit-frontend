"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
	return (
		<section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
			<div className="max-w-4xl mx-auto">
				<div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-12 lg:p-16 text-white text-center space-y-8">
					<h2 className="text-4xl lg:text-5xl font-bold">
						Ready to Transform Your Logistics?
					</h2>
					<p className="text-lg text-white/80 max-w-2xl mx-auto">
						Join thousands of shipping companies using ReserveTransit to
						streamline operations and delight customers.
					</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
						<Link
							href="/admin/login"
							className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 px-8 py-3 rounded-lg hover:bg-white/90 transition font-medium"
						>
							Get Started Free <ArrowRight size={18} />
						</Link>
						<button className="inline-flex items-center justify-center gap-2 border border-white text-white px-8 py-3 rounded-lg hover:bg-white/10 transition font-medium">
							Schedule a Demo
						</button>
					</div>
					<p className="text-sm text-white/60 pt-4">
						No credit card required. Start tracking in minutes.
					</p>
				</div>
			</div>
		</section>
	);
}
