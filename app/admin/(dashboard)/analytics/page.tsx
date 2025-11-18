import { Card } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";

export default function AnalyticsPage() {
	return (
		<div className="space-y-6">
			<div>
				<h1 className="text-3xl font-bold">Analytics</h1>
				<p className="text-muted-foreground mt-1">
					Coming soon - Track shipment metrics and performance
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
				<Card className="p-6">
					<p className="text-muted-foreground text-sm mb-2">Total Shipments</p>
					<p className="text-3xl font-bold">0</p>
				</Card>
				<Card className="p-6">
					<p className="text-muted-foreground text-sm mb-2">In Transit</p>
					<p className="text-3xl font-bold">0</p>
				</Card>
				<Card className="p-6">
					<p className="text-muted-foreground text-sm mb-2">Delivered</p>
					<p className="text-3xl font-bold">0</p>
				</Card>
				<Card className="p-6">
					<p className="text-muted-foreground text-sm mb-2">Pending</p>
					<p className="text-3xl font-bold">0</p>
				</Card>
			</div>

			<Card className="p-8 text-center text-muted-foreground">
				<BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
				<p>Analytics dashboard coming soon</p>
			</Card>
		</div>
	);
}
