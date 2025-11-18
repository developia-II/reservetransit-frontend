"use client";
import { Package, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AdminSidebar() {
	const pathname = usePathname();
	const navClass = (href: string) => {
		const active = pathname === href || pathname.startsWith(href);
		const base = "flex items-center gap-3 px-4 py-2 rounded-lg";
		return active
			? `${base} bg-primary text-primary-foreground font-medium`
			: `${base} text-foreground hover:bg-muted`;
	};
	return (
		<aside className="w-64 bg-card border-r border-border">
			<div className="p-6">
				<div className="flex items-center gap-2 mb-8">
					<div className="bg-primary text-primary-foreground p-2 rounded">
						<Package className="w-5 h-5" />
					</div>
					<h1 className="font-bold text-lg">ReserveTransit</h1>
				</div>

				<nav className="space-y-2">
					<Link
						href="/admin/dashboard"
						className={navClass("/admin/dashboard")}
					>
						<Package className="w-4 h-4" />
						Shipments
					</Link>

					<Link href="/admin/feedback" className={navClass("/admin/feedback")}>
						<Settings className="w-4 h-4" />
						Feedbacks
					</Link>
					<Link href="/admin/settings" className={navClass("/admin/settings")}>
						<Settings className="w-4 h-4" />
						Settings
					</Link>
				</nav>
			</div>
		</aside>
	);
}
