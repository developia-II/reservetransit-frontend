import { Card } from "@/components/ui/card";
import { MapPin, Calendar, User, Package } from "lucide-react";
import { Shipment } from "@/types/shipment";

interface ShipmentDetailsProps {
	shipment: Shipment;
}

export function ShipmentDetails({ shipment }: ShipmentDetailsProps) {
	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString("en-US", {
			year: "numeric",
			month: "short",
			day: "numeric",
		});
	};

	return (
		<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
			{/* Shipment Status Card */}
			<Card className="p-6 bg-card border-border/50 backdrop-blur-sm">
				<div className="flex items-start justify-between mb-6">
					<div>
						<p className="text-sm font-medium text-muted-foreground mb-2">
							Tracking Number
						</p>
						<p className="text-2xl font-bold font-mono text-accent">
							{shipment.tracking_number}
						</p>
					</div>
					<div className="px-3 py-1 bg-accent/10 rounded-full">
						<span className="text-xs font-semibold text-accent capitalize">
							{shipment.status || "pending"}
						</span>
					</div>
				</div>

				<div className="space-y-4">
					<div className="flex items-center gap-3 pt-4 border-t border-border/50">
						<User className="w-4 h-4 text-muted-foreground" />
						<div>
							<p className="text-xs text-muted-foreground">From</p>
							<p className="font-medium">{shipment.sender_name}</p>
						</div>
					</div>

					<div className="flex items-center gap-3">
						<MapPin className="w-4 h-4 text-muted-foreground" />
						<div>
							<p className="text-xs text-muted-foreground">Destination</p>
							<p className="font-medium">{shipment.recipient_name}</p>
						</div>
					</div>

					<div className="flex items-center gap-3">
						<Calendar className="w-4 h-4 text-muted-foreground" />
						<div>
							<p className="text-xs text-muted-foreground">Expected Delivery</p>
							<p className="font-medium">
								{formatDate(shipment.expected_delivery_date)}
							</p>
						</div>
					</div>
				</div>
			</Card>

			{/* Address Card */}
			<Card className="p-6 bg-card border-border/50 backdrop-blur-sm">
				<div className="space-y-6">
					<div>
						<p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
							From Address
						</p>
						<p className="text-sm leading-relaxed text-foreground">
							{shipment.sender_address}
						</p>
					</div>

					<div className="pt-6 border-t border-border/50">
						<p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
							To Address
						</p>
						<p className="text-sm leading-relaxed text-foreground">
							{shipment.recipient_address}
						</p>
					</div>
				</div>
			</Card>
		</div>
	);
}
