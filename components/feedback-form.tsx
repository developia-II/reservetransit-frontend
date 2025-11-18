"use client";
import React, { useState, ChangeEvent } from "react";
import { api, APIError } from "@/lib/api-client";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

export default function FeedbackForm() {
	const [form, setForm] = useState({
		name: "",
		email: "",
		phone: "",
		rating: 5 as 1 | 2 | 3 | 4 | 5,
		type: "review" as "review" | "complaint",
		message: "",
		shipment_number: "",
		website: "", // honeypot
	});
	const [busy, setBusy] = useState(false);
	const [msg, setMsg] = useState<string | undefined>();

	async function submit() {
		setMsg(undefined);
		if (!form.name || !form.email || !form.message) {
			setMsg("Please fill the required fields");
			return;
		}
		setBusy(true);
		try {
			await api.public.feedback.submit(form);
			setMsg("Thanks! Your feedback was received.");
			setForm({
				name: "",
				email: "",
				phone: "",
				rating: 5,
				type: "review",
				message: "",
				shipment_number: "",
				website: "",
			});
		} catch (e) {
			if (e instanceof APIError) setMsg(e.message);
			else setMsg("Failed to submit feedback");
		} finally {
			setBusy(false);
		}
	}

	return (
		<Card className="p-6" id="feedback">
			<h2 className="text-2xl font-semibold mb-4">Share your feedback</h2>
			<div className="grid md:grid-cols-2 gap-4">
				<div className="space-y-2">
					<Label>Name</Label>
					<Input
						value={form.name}
						onChange={(e: ChangeEvent<HTMLInputElement>) =>
							setForm({ ...form, name: e.target.value })
						}
					/>
				</div>
				<div className="space-y-2">
					<Label>Email</Label>
					<Input
						type="email"
						value={form.email}
						onChange={(e: ChangeEvent<HTMLInputElement>) =>
							setForm({ ...form, email: e.target.value })
						}
					/>
				</div>
				<div className="space-y-2">
					<Label>Phone (optional)</Label>
					<Input
						value={form.phone}
						onChange={(e: ChangeEvent<HTMLInputElement>) =>
							setForm({ ...form, phone: e.target.value })
						}
					/>
				</div>
				<div className="space-y-2">
					<Label>Rating</Label>
					<Select
						value={String(form.rating)}
						onValueChange={(v: string) =>
							setForm({ ...form, rating: Number(v) as 1 | 2 | 3 | 4 | 5 })
						}
					>
						<SelectTrigger>
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="1">1</SelectItem>
							<SelectItem value="2">2</SelectItem>
							<SelectItem value="3">3</SelectItem>
							<SelectItem value="4">4</SelectItem>
							<SelectItem value="5">5</SelectItem>
						</SelectContent>
					</Select>
				</div>
				<div className="space-y-2">
					<Label>Type</Label>
					<Select
						value={form.type}
						onValueChange={(v: "review" | "complaint") =>
							setForm({ ...form, type: v })
						}
					>
						<SelectTrigger>
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="review">Review</SelectItem>
							<SelectItem value="complaint">Complaint</SelectItem>
						</SelectContent>
					</Select>
				</div>
				<div className="space-y-2">
					<Label>Shipment number (optional)</Label>
					<Input
						value={form.shipment_number}
						onChange={(e: ChangeEvent<HTMLInputElement>) =>
							setForm({ ...form, shipment_number: e.target.value })
						}
					/>
				</div>
				<input
					type="text"
					name="website"
					autoComplete="off"
					className="hidden"
					value={form.website}
					onChange={(e: ChangeEvent<HTMLInputElement>) =>
						setForm({ ...form, website: e.target.value })
					}
				/>
				<div className="space-y-2 md:col-span-2">
					<Label>Message</Label>
					<textarea
						rows={5}
						className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
						value={form.message}
						onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
							setForm({ ...form, message: e.target.value })
						}
					/>
				</div>
			</div>
			<div className="mt-4 flex items-center gap-3">
				<Button onClick={submit} disabled={busy}>
					Submit
				</Button>
				{msg && <span className="text-sm text-muted-foreground">{msg}</span>}
			</div>
		</Card>
	);
}
