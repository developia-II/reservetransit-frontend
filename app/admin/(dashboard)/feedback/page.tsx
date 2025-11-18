"use client";
import React, { useEffect, useMemo, useState, ChangeEvent } from "react";
import { api, APIError } from "@/lib/api-client";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

type StatusFilter = "all" | "new" | "in_review" | "resolved";
type TypeFilter = "all" | "review" | "complaint";

type Feedback = {
	id: string;
	name: string;
	email: string;
	phone?: string;
	rating: number;
	type: "review" | "complaint";
	message: string;
	shipment_number?: string;
	status: "new" | "in_review" | "resolved";
	notes?: string;
	created_at: string;
};

export default function AdminFeedbackPage() {
	const [items, setItems] = useState<Feedback[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const [filters, setFilters] = useState<{
		status: StatusFilter;
		type: TypeFilter;
		min_rating: string;
		search: string;
	}>({
		status: "all",
		type: "all",
		min_rating: "",
		search: "",
	});
	const [pager, setPager] = useState({ limit: 50, offset: 0 });

	const [detail, setDetail] = useState<Feedback | null>(null);
	const [saving, setSaving] = useState(false);
	const [saveMsg, setSaveMsg] = useState<string | null>(null);

	async function load() {
		setLoading(true);
		setError(null);
		try {
			const data = await api.admin.feedback.list({
				status: filters.status !== "all" ? filters.status : undefined,
				type: filters.type !== "all" ? filters.type : undefined,
				min_rating: filters.min_rating ? Number(filters.min_rating) : undefined,
				search: filters.search || undefined,
				limit: pager.limit,
				offset: pager.offset,
			});
			setItems(data);
		} catch (e) {
			if (e instanceof APIError) setError(e.message);
			else setError("Failed to load feedback");
		} finally {
			setLoading(false);
		}
	}

	useEffect(() => {
		load();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [filters, pager.offset, pager.limit]);

	async function openDetail(id: string) {
		try {
			const fb = await api.admin.feedback.get(id);
			setDetail(fb);
			setSaveMsg(null);
		} catch (e) {
			// noop
		}
	}

	async function updateStatus() {
		if (!detail) return;
		setSaving(true);
		setSaveMsg(null);
		try {
			await api.admin.feedback.updateStatus(detail.id, {
				status: detail.status,
				notes: detail.notes || "",
			});
			setSaveMsg("Updated");
			// reflect in list
			setItems((prev) =>
				prev.map((it) =>
					it.id === detail.id ? { ...it, status: detail.status } : it
				)
			);
		} catch (e) {
			if (e instanceof APIError) setSaveMsg(e.message);
			else setSaveMsg("Failed to update");
		} finally {
			setSaving(false);
		}
	}

	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold">Feedback</h1>
				<p className="text-muted-foreground mt-1">
					Customer reviews & complaints
				</p>
			</div>

			<Card className="p-4">
				<div className="grid md:grid-cols-5 gap-3">
					<div className="space-y-2">
						<Label>Status</Label>
						<Select
							value={filters.status}
							onValueChange={(v: "all" | "new" | "in_review" | "resolved") =>
								setFilters({ ...filters, status: v })
							}
						>
							<SelectTrigger>
								<SelectValue placeholder="All" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">All</SelectItem>
								<SelectItem value="new">new</SelectItem>
								<SelectItem value="in_review">in_review</SelectItem>
								<SelectItem value="resolved">resolved</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div className="space-y-2">
						<Label>Type</Label>
						<Select
							value={filters.type}
							onValueChange={(v: "all" | "review" | "complaint") =>
								setFilters({ ...filters, type: v })
							}
						>
							<SelectTrigger>
								<SelectValue placeholder="All" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="all">All</SelectItem>
								<SelectItem value="review">review</SelectItem>
								<SelectItem value="complaint">complaint</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div className="space-y-2">
						<Label>Min rating</Label>
						<Input
							value={filters.min_rating}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setFilters({ ...filters, min_rating: e.target.value })
							}
							placeholder="1-5"
						/>
					</div>
					<div className="space-y-2 md:col-span-2">
						<Label>Search</Label>
						<Input
							value={filters.search}
							onChange={(e: ChangeEvent<HTMLInputElement>) =>
								setFilters({ ...filters, search: e.target.value })
							}
							placeholder="Name, email or message..."
						/>
					</div>
				</div>
			</Card>

			<Card className="p-0 overflow-x-auto">
				<table className="w-full text-sm">
					<thead>
						<tr className="text-left text-muted-foreground border-b">
							<th className="py-2 px-4">Date</th>
							<th className="py-2 px-4">Name / Email</th>
							<th className="py-2 px-4">Type</th>
							<th className="py-2 px-4">Rating</th>
							<th className="py-2 px-4">Status</th>
							<th className="py-2 px-4">Shipment</th>
							<th className="py-2 px-4">Message</th>
							<th className="py-2 px-4"></th>
						</tr>
					</thead>
					<tbody>
						{items.map((it) => (
							<tr key={it.id} className="border-b hover:bg-muted/40">
								<td className="py-2 px-4 whitespace-nowrap">
									{new Date(it.created_at).toLocaleString()}
								</td>
								<td className="py-2 px-4">
									<div className="font-medium">{it.name}</div>
									<div className="text-muted-foreground">
										{it.email}
										{it.phone ? ` · ${it.phone}` : ""}
									</div>
								</td>
								<td className="py-2 px-4">{it.type}</td>
								<td className="py-2 px-4">{it.rating}</td>
								<td className="py-2 px-4">{it.status}</td>
								<td className="py-2 px-4">{it.shipment_number || "-"}</td>
								<td
									className="py-2 px-4 max-w-[360px] truncate"
									title={it.message}
								>
									{it.message}
								</td>
								<td className="py-2 px-4 text-right">
									<Button
										size="sm"
										variant="secondary"
										onClick={() => openDetail(it.id)}
									>
										View
									</Button>
								</td>
							</tr>
						))}
						{!loading && items.length === 0 && (
							<tr>
								<td
									className="py-6 px-4 text-center text-muted-foreground"
									colSpan={8}
								>
									No feedback found
								</td>
							</tr>
						)}
					</tbody>
				</table>
				{loading && (
					<div className="p-4 text-sm text-muted-foreground">Loading…</div>
				)}
				{error && <div className="p-4 text-sm text-destructive">{error}</div>}
			</Card>

			{detail && (
				<Card className="p-6">
					<div className="flex justify-between items-start gap-4">
						<div>
							<h2 className="text-xl font-semibold">
								{detail.type} – {detail.rating}★
							</h2>
							<p className="text-muted-foreground text-sm">
								{detail.name} · {detail.email}
								{detail.phone ? ` · ${detail.phone}` : ""}
							</p>
						</div>
						<Button variant="ghost" onClick={() => setDetail(null)}>
							Close
						</Button>
					</div>
					<div className="mt-4 grid md:grid-cols-3 gap-4">
						<div className="space-y-2">
							<Label>Status</Label>
							<Select
								value={detail.status}
								onValueChange={(v: "new" | "in_review" | "resolved") =>
									setDetail({ ...detail!, status: v })
								}
							>
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="new">new</SelectItem>
									<SelectItem value="in_review">in_review</SelectItem>
									<SelectItem value="resolved">resolved</SelectItem>
								</SelectContent>
							</Select>
						</div>
						<div className="space-y-2 md:col-span-2">
							<Label>Notes</Label>
							<Input
								value={detail.notes || ""}
								onChange={(e: ChangeEvent<HTMLInputElement>) =>
									setDetail({ ...detail!, notes: e.target.value })
								}
								placeholder="Internal notes (optional)"
							/>
						</div>
					</div>
					<div className="mt-4">
						<Label>Message</Label>
						<div className="mt-1 p-3 rounded-md border text-sm whitespace-pre-wrap">
							{detail.message}
						</div>
					</div>
					<div className="mt-4 flex items-center gap-3">
						<Button onClick={updateStatus} disabled={saving}>
							Save
						</Button>
						{saveMsg && (
							<span className="text-sm text-muted-foreground">{saveMsg}</span>
						)}
					</div>
				</Card>
			)}
		</div>
	);
}
