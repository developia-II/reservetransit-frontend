"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Package } from "lucide-react";

export default function Navigation() {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<nav className="fixed top-0 w-full bg-white border-b border-slate-200 z-50 shadow-sm">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					{/* Logo */}
					<Link href="/" className="flex items-center gap-3">
						<div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white font-bold">
							<Package size={20} />
						</div>
						<span className="font-bold text-lg text-foreground hidden sm:inline">
							ReserveTransit
						</span>
					</Link>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center gap-8">
						<Link
							href="#features"
							className="text-slate-600 hover:text-foreground transition"
						>
							Features
						</Link>
						<Link
							href="#testimonials"
							className="text-slate-600 hover:text-foreground transition"
						>
							Testimonials
						</Link>
						<Link
							href="#feedback"
							className="text-slate-600 hover:text-foreground transition"
						>
							Customer Service
						</Link>
					</div>

					{/* Auth Buttons */}
					<div className="hidden md:flex items-center gap-4">
						<Link
							href="/tracking"
							className="bg-accent text-white px-6 py-2 rounded-lg hover:bg-accent/90 transition font-medium"
						>
							Track Now
						</Link>
					</div>

					{/* Mobile Menu Button */}
					<button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
						{isOpen ? <X size={24} /> : <Menu size={24} />}
					</button>
				</div>

				{/* Mobile Navigation */}
				{isOpen && (
					<div className="md:hidden border-t border-slate-200 py-4 space-y-4">
						<Link
							href="#features"
							className="block text-slate-600 hover:text-foreground transition py-2"
						>
							Features
						</Link>
						<Link
							href="#testimonials"
							className="block text-slate-600 hover:text-foreground transition py-2"
						>
							Testimonials
						</Link>
						<Link
							href="#news"
							className="block text-slate-600 hover:text-foreground transition py-2"
						>
							News
						</Link>
						<div className="flex gap-4 pt-4">
							<Link
								href="/tracking"
								className="flex-1 text-center bg-accent text-white px-4 py-2 rounded-lg transition font-medium"
							>
								Track Your Product
							</Link>
						</div>
					</div>
				)}
			</div>
		</nav>
	);
}
