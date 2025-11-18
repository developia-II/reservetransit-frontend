import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UpdateStatusModal } from "@/components/update-status-modal";
import { useState } from "react";
import { Edit } from "lucide-react";
import { Shipment } from "@/types/shipment";

interface ShipmentTableProps {
	shipments: Shipment[];
	isLoading: boolean;
	onRefresh: () => void;
}

export function ShipmentTable({
	shipments,
	isLoading,
	onRefresh,
}: ShipmentTableProps) {
	const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(
		null
	);
	const [showUpdateModal, setShowUpdateModal] = useState(false);

	if (isLoading) {
		return (
			<Card className="p-8 text-center text-muted-foreground">
				Loading shipments...
			</Card>
		);
	}

	if (shipments.length === 0) {
		return (
			<Card className="p-8 text-center text-muted-foreground">
				No shipments yet. Create one to get started.
			</Card>
		);
	}

	const handleUpdateStatus = (shipment: Shipment) => {
		setSelectedShipment(shipment);
		setShowUpdateModal(true);
	};

	const handleStatusUpdated = () => {
		setShowUpdateModal(false);
		setSelectedShipment(null);
		onRefresh();
	};

	return (
		<>
			<div className="overflow-x-auto">
				<table className="w-full">
					<thead>
						<tr className="border-b border-border">
							<th className="px-6 py-3 text-left text-sm font-semibold">
								Tracking #
							</th>
							<th className="px-6 py-3 text-left text-sm font-semibold">
								Sender
							</th>
							<th className="px-6 py-3 text-left text-sm font-semibold">
								Recipient
							</th>
							<th className="px-6 py-3 text-left text-sm font-semibold">
								Status
							</th>
							<th className="px-6 py-3 text-left text-sm font-semibold">
								Expected Delivery
							</th>
							<th className="px-6 py-3 text-left text-sm font-semibold">
								Actions
							</th>
						</tr>
					</thead>
					<tbody>
						{shipments.map((shipment) => (
							<tr
								key={shipment.id}
								className="border-b border-border hover:bg-muted/50"
							>
								<td className="px-6 py-4 font-mono text-sm">
									{shipment.tracking_number}
								</td>
								<td className="px-6 py-4 text-sm">{shipment.sender_name}</td>
								<td className="px-6 py-4 text-sm">{shipment.recipient_name}</td>
								<td className="px-6 py-4 text-sm">
									<span className="inline-block px-3 py-1 rounded bg-primary/10 text-primary text-xs font-medium">
										{shipment.status.replace(/_/g, " ").toUpperCase()}
									</span>
								</td>
								<td className="px-6 py-4 text-sm">
									{shipment.expected_delivery_date
										? new Date(
												shipment.expected_delivery_date
										  ).toLocaleDateString()
										: "-"}
								</td>
								<td className="px-6 py-4">
									<Button
										variant="outline"
										size="sm"
										onClick={() => handleUpdateStatus(shipment)}
										className="gap-2"
									>
										<Edit className="w-4 h-4" />
										Update
									</Button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{showUpdateModal && selectedShipment && (
				<UpdateStatusModal
					shipment={selectedShipment}
					onClose={() => setShowUpdateModal(false)}
					onSuccess={handleStatusUpdated}
				/>
			)}
		</>
	);
}
