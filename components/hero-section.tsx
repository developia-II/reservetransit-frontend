"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Package, Zap } from "lucide-react";

export default function HeroSection() {
	const [trackingNumber, setTrackingNumber] = useState("");

	const handleTrack = () => {
		const value = trackingNumber.trim();
		if (value) {
			const q = encodeURIComponent(value);
			window.location.href = `/tracking?tracking=${q}`;
		}
	};

	return (
		<section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
			<div className="max-w-6xl mx-auto">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					{/* Left Content */}
					<div className="space-y-8">
						<div className="inline-block bg-cyan-100 border border-cyan-300 px-4 py-2 rounded-full">
							<span className="text-cyan-700 text-sm font-medium">
								Fast. Reliable. Modern.
							</span>
						</div>

						<h1 className="text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
							Ship Smarter,
							<span className="text-cyan-600"> Track Instantly</span>
						</h1>

						<p className="text-lg text-slate-600 leading-relaxed max-w-md">
							ReserveTransit brings real-time logistics tracking to your
							fingertips. Manage shipments, update statuses, and keep customers
							informed—all in one powerful platform.
						</p>

						<div className="flex flex-col sm:flex-row gap-4 pt-4">
							<Link
								href="/admin/login"
								className="inline-flex items-center justify-center gap-2 bg-cyan-600 text-white px-8 py-3 rounded-lg hover:bg-cyan-700 transition font-medium"
							>
								Start Shipping <ArrowRight size={18} />
							</Link>
							<Link
								href="#features"
								className="inline-flex items-center justify-center gap-2 border border-slate-300 text-slate-700 px-8 py-3 rounded-lg hover:bg-slate-50 transition font-medium"
							>
								Explore Features
							</Link>
						</div>

						{/* Stats */}
						<div className="grid grid-cols-2 gap-6 pt-8">
							<div>
								<div className="text-3xl font-bold text-slate-900">10K+</div>
								<p className="text-slate-600 text-sm">Shipments Tracked</p>
							</div>
							<div>
								<div className="text-3xl font-bold text-slate-900">99.9%</div>
								<p className="text-slate-600 text-sm">Uptime Guarantee</p>
							</div>
						</div>
					</div>

					{/* Right - Tracking Card */}
					<div className="lg:pl-8">
						<div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white space-y-8 shadow-xl">
							<div>
								<div className="text-sm font-medium text-white/70 mb-2">
									Track Your Shipment
								</div>
								<h3 className="text-2xl font-bold">Enter Tracking Number</h3>
							</div>

							<div className="space-y-3">
								<input
									type="text"
									placeholder="e.g., RT20251113000001ABC"
									value={trackingNumber}
									onChange={(e) => setTrackingNumber(e.target.value)}
									onKeyPress={(e) => e.key === "Enter" && handleTrack()}
									className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur-sm"
								/>
								<button
									onClick={handleTrack}
									className="w-full bg-white text-slate-900 px-6 py-3 rounded-lg font-medium hover:bg-white/90 transition flex items-center justify-center gap-2"
								>
									Track Now <Zap size={18} />
								</button>
							</div>

							<div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
								<div className="flex items-center gap-3">
									<Package size={24} className="text-cyan-400" />
									<div className="text-sm">Real-time Tracking</div>
								</div>
								<div className="flex items-center gap-3">
									<Zap size={24} className="text-cyan-400" />
									<div className="text-sm">Instant Updates</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
