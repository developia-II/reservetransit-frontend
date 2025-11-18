"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { X } from "lucide-react";

interface CreateShipmentModalProps {
	onClose: () => void;
	onSuccess: () => void;
}

export function CreateShipmentModal({
	onClose,
	onSuccess,
}: CreateShipmentModalProps) {
	const [formData, setFormData] = useState({
		sender_name: "",
		sender_address: "",
		recipient_name: "",
		recipient_address: "",
		expected_delivery_date: "",
		weight_kg: "",
		contents: "",
		recipient_email: "",
		notify_on_status_change: true,
	});
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
	) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, checked } = e.target;
		setFormData((prev) => ({ ...prev, [name]: checked }));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setIsLoading(true);

		try {
			const token = localStorage.getItem("auth_token");
			const response = await fetch("/api/admin/shipments", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify(formData),
			});

			if (!response.ok) {
				const data = await response.json();
				setError(data.error || "Failed to create shipment");
				return;
			}

			onSuccess();
		} catch (err) {
			console.error(err);
			setError("An error occurred. Please try again.");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
			<Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
				<div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-card">
					<h2 className="text-2xl font-bold">Create New Shipment</h2>
					<Button variant="ghost" size="sm" onClick={onClose}>
						<X className="w-4 h-4" />
					</Button>
				</div>

				<form onSubmit={handleSubmit} className="p-6 space-y-4">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium mb-2">
								Sender Name
							</label>
							<Input
								name="sender_name"
								value={formData.sender_name}
								onChange={handleChange}
							/>
						</div>
						<div>
							<label className="block text-sm font-medium mb-2">
								Sender Address
							</label>
							<Input
								name="sender_address"
								value={formData.sender_address}
								onChange={handleChange}
							/>
						</div>
						<div>
							<label className="block text-sm font-medium mb-2">
								Recipient Name
							</label>
							<Input
								name="recipient_name"
								value={formData.recipient_name}
								onChange={handleChange}
							/>
						</div>
						<div>
							<label className="block text-sm font-medium mb-2">
								Recipient Address
							</label>
							<Input
								name="recipient_address"
								value={formData.recipient_address}
								onChange={handleChange}
							/>
						</div>
						<div>
							<label className="block text-sm font-medium mb-2">
								Recipient Email
							</label>
							<Input
								type="email"
								name="recipient_email"
								placeholder="customer@example.com"
								value={formData.recipient_email}
								onChange={handleChange}
							/>
						</div>
						<div className="flex items-center gap-2 pt-6">
							<input
								id="notify_on_status_change"
								type="checkbox"
								name="notify_on_status_change"
								checked={formData.notify_on_status_change}
								onChange={handleCheckbox}
								className="h-4 w-4"
							/>
							<label
								htmlFor="notify_on_status_change"
								className="text-sm font-medium"
							>
								Notify on status changes
							</label>
						</div>
						<div>
							<label className="block text-sm font-medium mb-2">
								Expected Delivery Date
							</label>
							<Input
								type="date"
								name="expected_delivery_date"
								value={formData.expected_delivery_date}
								onChange={handleChange}
							/>
						</div>
						<div>
							<label className="block text-sm font-medium mb-2">
								Weight (kg)
							</label>
							<Input
								name="weight_kg"
								type="number"
								step="0.01"
								value={formData.weight_kg}
								onChange={handleChange}
							/>
						</div>
						<div className="md:col-span-2">
							<label className="block text-sm font-medium mb-2">Contents</label>
							<textarea
								name="contents"
								value={formData.contents}
								onChange={handleChange}
								className="w-full px-3 py-2 border border-input rounded-md bg-background"
								rows={3}
							/>
						</div>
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
							{isLoading ? "Creating..." : "Create Shipment"}
						</Button>
					</div>
				</form>
			</Card>
		</div>
	);
}
