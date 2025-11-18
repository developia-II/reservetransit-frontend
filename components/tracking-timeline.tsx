import { Check, Clock, Package, Truck, Home } from "lucide-react";

interface TrackingEvent {
	id: string;
	status: string;
	location?: string;
	description?: string;
	created_at: string;
}

interface TrackingTimelineProps {
	events: TrackingEvent[];
}

export function TrackingTimeline({ events }: TrackingTimelineProps) {
	const formatDate = (dateString: string) => {
		const date = new Date(dateString);
		return date.toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		});
	};

	const getStatusIcon = (status: string) => {
		const iconClass = "w-5 h-5";
		switch (status.toLowerCase()) {
			case "delivered":
				return <Home className={`${iconClass} text-accent`} />;
			case "in_transit":
				return <Truck className={`${iconClass} text-accent`} />;
			case "picked_up":
				return <Package className={`${iconClass} text-accent`} />;
			case "pending":
				return <Clock className={`${iconClass} text-muted-foreground`} />;
			default:
				return <Check className={`${iconClass} text-accent`} />;
		}
	};

	if (!events || events.length === 0) {
		return (
			<div className="text-center py-8 text-muted-foreground">
				No tracking events yet
			</div>
		);
	}

	const sortedEvents = [...events].sort(
		(a, b) =>
			new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
	);

	return (
		<div className="space-y-4">
			{sortedEvents.map((event, index) => (
				<div key={event.id} className="flex gap-4">
					<div className="flex flex-col items-center">
						<div className="w-10 h-10 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center">
							{getStatusIcon(event.status)}
						</div>
						{index < sortedEvents.length - 1 && (
							<div className="w-0.5 h-12 bg-gradient-to-b from-accent/50 to-accent/10 mt-2" />
						)}
					</div>

					<div className="pb-4 flex-1">
						<div className="bg-card rounded-lg border border-border/50 p-4 backdrop-blur-sm">
							<div className="flex items-start justify-between mb-2">
								<h4 className="font-semibold capitalize text-foreground">
									{event.status.replace(/_/g, " ")}
								</h4>
								<span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
									{formatDate(event.created_at)}
								</span>
							</div>

							{event.location && (
								<p className="text-sm text-muted-foreground mb-1 flex items-center gap-1">
									📍 {event.location}
								</p>
							)}

							{event.description && (
								<p className="text-sm text-foreground/70">
									{event.description}
								</p>
							)}
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
