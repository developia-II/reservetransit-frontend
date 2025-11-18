"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShipmentTable } from "@/components/shipment-table";
import { CreateShipmentModal } from "@/components/create-shipment-modal";
import { Plus } from "lucide-react";

export default function DashboardPage() {
	const [shipments, setShipments] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [showCreateModal, setShowCreateModal] = useState(false);

	useEffect(() => {
		fetchShipments();
	}, []);

	const fetchShipments = async () => {
		try {
			const token = localStorage.getItem("auth_token");
			const response = await fetch("/api/admin/shipments", {
				headers: { Authorization: `Bearer ${token}` },
			});
			if (response.ok) {
				const data = await response.json();
				setShipments(data.data || []);
			}
		} catch (err) {
			console.error("Failed to fetch shipments:", err);
		} finally {
			setIsLoading(false);
		}
	};

	const handleShipmentCreated = () => {
		setShowCreateModal(false);
		fetchShipments();
	};

	return (
		<div className="space-y-6">
			<div className="flex justify-between items-center">
				<div>
					<h1 className="text-3xl font-bold">Shipments</h1>
					<p className="text-muted-foreground mt-1">
						Manage and track your shipments
					</p>
				</div>
				<Button
					onClick={() => setShowCreateModal(true)}
					className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
				>
					<Plus className="w-4 h-4" />
					New Shipment
				</Button>
			</div>

			{showCreateModal && (
				<CreateShipmentModal
					onClose={() => setShowCreateModal(false)}
					onSuccess={handleShipmentCreated}
				/>
			)}

			<ShipmentTable
				shipments={shipments}
				isLoading={isLoading}
				onRefresh={fetchShipments}
			/>
		</div>
	);
}
