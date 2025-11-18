"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Lock, Mail, ArrowRight } from "lucide-react";

export default function LoginPage() {
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setIsLoading(true);

		try {
			const response = await fetch("/api/auth/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, password }),
			});

			if (!response.ok) {
				const data = await response.json();
				setError(data.error || "Login failed");
				return;
			}

			const data = await response.json();
			localStorage.setItem("auth_token", data.access_token);
			localStorage.setItem("admin_user", JSON.stringify(data.user));
			router.push("/admin/dashboard");
		} catch (err) {
			setError("An error occurred. Please try again.");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Card className="w-full max-w-xl bg-card border-border/50 backdrop-blur-sm">
			<div className="p-8">
				<div className="text-center mb-8">
					<h1 className="text-2xl font-bold text-foreground mb-2">Admin</h1>
				</div>

				<form onSubmit={handleLogin} className="space-y-4">
					<div>
						<label htmlFor="email" className="block text-sm font-medium mb-2">
							Email Address
						</label>
						<div className="relative">
							<Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
							<Input
								id="email"
								type="email"
								placeholder="admin@reservetransit.com"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								className="pl-10 h-11 bg-muted/50 border-border/50"
								disabled={isLoading}
								required
							/>
						</div>
					</div>

					<div>
						<label
							htmlFor="password"
							className="block text-sm font-medium mb-2"
						>
							Password
						</label>
						<div className="relative">
							<Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
							<Input
								id="password"
								type="password"
								placeholder="••••••••"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className="pl-10 h-11 bg-muted/50 border-border/50"
								disabled={isLoading}
								required
							/>
						</div>
					</div>

					{error && (
						<div className="text-destructive text-sm bg-destructive/10 p-3 rounded-lg border border-destructive/20">
							{error}
						</div>
					)}

					<Button
						type="submit"
						disabled={isLoading}
						className="w-full h-11 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
					>
						{isLoading ? (
							"Signing in..."
						) : (
							<>
								Sign In
								<ArrowRight className="w-4 h-4" />
							</>
						)}
					</Button>
				</form>

				<p className="text-center text-xs text-muted-foreground mt-6">
					Admin access only. Unauthorized access is prohibited.
				</p>
			</div>
		</Card>
	);
}
