"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { X } from "lucide-react";
import { Shipment, ShipmentStatus } from "@/types/shipment";

const STATUSES = [
	"pending",
	"picked_up",
	"in_transit",
	"out_for_delivery",
	"delivered",
];

interface UpdateStatusModalProps {
	shipment: Shipment;
	onClose: () => void;
	onSuccess: () => void;
}

export function UpdateStatusModal({
	shipment,
	onClose,
	onSuccess,
}: UpdateStatusModalProps) {
	const [formData, setFormData] = useState<{
		status: ShipmentStatus;
		location: string;
		description: string;
	}>({
		status: shipment.status,
		location: "",
		description: "",
	});
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const handleChange = (
		e: React.ChangeEvent<
			HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
		>
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setIsLoading(true);

		try {
			const token = localStorage.getItem("auth_token");
			const response = await fetch(
				`/api/admin/shipments/${shipment.id}/events`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${token}`,
					},
					body: JSON.stringify(formData),
				}
			);

			if (!response.ok) {
				const data = await response.json();
				setError(data.error || "Failed to update status");
				return;
			}

			onSuccess();
		} catch (err) {
			setError("An error occurred. Please try again.");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
			<Card className="w-full max-w-md">
				<div className="flex items-center justify-between p-6 border-b border-border">
					<h2 className="text-xl font-bold">Update Status</h2>
					<Button variant="ghost" size="sm" onClick={onClose}>
						<X className="w-4 h-4" />
					</Button>
				</div>

				<form onSubmit={handleSubmit} className="p-6 space-y-4">
					<div>
						<p className="text-sm text-muted-foreground mb-2">
							Tracking Number
						</p>
						<p className="font-mono font-semibold">
							{shipment.tracking_number}
						</p>
					</div>

					<div>
						<label className="block text-sm font-medium mb-2">Status</label>
						<select
							name="status"
							value={formData.status}
							onChange={handleChange}
							className="w-full px-3 py-2 border border-input rounded-md bg-background"
						>
							{STATUSES.map((status) => (
								<option key={status} value={status}>
									{status.replace(/_/g, " ").toUpperCase()}
								</option>
							))}
						</select>
					</div>

					<div>
						<label className="block text-sm font-medium mb-2">Location</label>
						<Input
							name="location"
							placeholder="e.g., Distribution Center - PA"
							value={formData.location}
							onChange={handleChange}
						/>
					</div>

					<div>
						<label className="block text-sm font-medium mb-2">
							Description
						</label>
						<textarea
							name="description"
							placeholder="Add any notes about this update..."
							value={formData.description}
							onChange={handleChange}
							className="w-full px-3 py-2 border border-input rounded-md bg-background"
							rows={3}
						/>
					</div>

					{error && (
						<div className="text-destructive text-sm bg-destructive/10 p-3 rounded">
							{error}
						</div>
					)}

					<div className="flex gap-3 pt-4">
						<Button type="button" variant="outline" onClick={onClose}>
							Cancel
						</Button>
						<Button
							type="submit"
							className="bg-primary hover:bg-primary/90 text-primary-foreground flex-1"
							disabled={isLoading}
						>
							{isLoading ? "Updating..." : "Update Status"}
						</Button>
					</div>
				</form>
			</Card>
		</div>
	);
}
