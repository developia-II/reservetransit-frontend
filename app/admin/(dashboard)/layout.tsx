"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AdminSidebar } from "@/components/admin-sidebar";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

export default function AdminLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const router = useRouter();

	useEffect(() => {
		if (typeof window !== "undefined") {
			const token = window.localStorage.getItem("auth_token");
			if (!token) {
				router.replace("/admin/login");
			}
		}
	}, [router]);

	const handleLogout = () => {
		localStorage.removeItem("auth_token");
		localStorage.removeItem("admin_user");
		router.push("/admin/login");
	};

	return (
		<div className="flex min-h-screen bg-background">
			<AdminSidebar />

			<div className="flex-1 flex flex-col">
				{/* Top bar */}
				<div className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
					<h1 className="text-2xl font-bold text-foreground">
						Admin Dashboard
					</h1>
					<Button
						variant="outline"
						size="sm"
						onClick={handleLogout}
						className="gap-2"
					>
						<LogOut className="w-4 h-4" />
						Logout
					</Button>
				</div>

				{/* Main content */}
				<main className="flex-1 overflow-auto p-6">{children}</main>
			</div>
		</div>
	);
}
