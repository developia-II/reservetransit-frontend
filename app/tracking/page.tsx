"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { TrackingTimeline } from "@/components/tracking-timeline";
import { ShipmentDetails } from "@/components/shipment-details";
import { Package, ArrowRight, MapPin, Zap } from "lucide-react";
import { Shipment } from "@/types/shipment";
import { useSearchParams } from "next/navigation";

type TrackingEvent = {
	id: string;
	status: string;
	location?: string;
	description?: string;
	created_at: string;
};

type ShipmentWithEvents = Shipment & { events?: TrackingEvent[] };

export default function TrackingPage() {
	const [trackingNumber, setTrackingNumber] = useState("");
	const [isSearching, setIsSearching] = useState(false);
	const [shipmentData, setShipmentData] = useState<ShipmentWithEvents | null>(
		null
	);
	const [error, setError] = useState("");
	const searchParams = useSearchParams();
	const [autoSearched, setAutoSearched] = useState(false);

	const performTrack = async (value: string) => {
		const tn = value.trim();
		if (!tn) return;

		setIsSearching(true);
		setError("");
		setShipmentData(null);

		try {
			const response = await fetch(
				`/api/public/track/${encodeURIComponent(tn)}`
			);
			if (!response.ok) {
				setError("Tracking number not found. Please check and try again.");
			} else {
				const data = await response.json();
				setShipmentData(data);
			}
		} catch {
			setError("Failed to fetch tracking information. Please try again.");
		} finally {
			setIsSearching(false);
		}
	};

	const handleTrack = async (e: React.FormEvent) => {
		e.preventDefault();
		await performTrack(trackingNumber);
	};

	useEffect(() => {
		const q = searchParams.get("tracking");
		if (q && !autoSearched) {
			setTrackingNumber(q);
			setAutoSearched(true);
			void performTrack(q);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [searchParams]);

	return (
		<main className="min-h-screen bg-background">
			<div className="bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground py-16 px-4 sm:px-6">
				<div className="max-w-6xl mx-auto">
					<div className="flex items-center gap-3 mb-8">
						<div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center">
							<Package className="w-6 h-6 text-accent-foreground" />
						</div>
						<div>
							<h1 className="text-4xl font-bold">ReserveTransit</h1>
							<p className="text-primary-foreground/80 text-sm">
								Real-time package tracking
							</p>
						</div>
					</div>
					<p className="text-lg text-primary-foreground/90 max-w-2xl leading-relaxed">
						Track your shipments with precision. Real-time updates, transparent
						status, and reliable delivery estimates.
					</p>
				</div>
			</div>

			<div className="bg-muted/40 py-16 px-4 sm:px-6 backdrop-blur-sm">
				<div className="max-w-2xl mx-auto">
					<form onSubmit={handleTrack} className="flex flex-col gap-6">
						<div>
							<label
								htmlFor="tracking"
								className="block text-sm font-semibold mb-3 text-foreground"
							>
								Enter Tracking Number
							</label>
							<div className="flex gap-3">
								<Input
									id="tracking"
									placeholder="FX20251113000001ABC"
									value={trackingNumber}
									onChange={(e) => setTrackingNumber(e.target.value)}
									className="flex-1 h-12 bg-card border-border/50 focus:border-accent text-base"
									disabled={isSearching}
								/>
								<Button
									type="submit"
									size="lg"
									disabled={isSearching}
									className="h-12 px-8 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-lg transition-all duration-200 flex items-center gap-2"
								>
									{isSearching ? (
										<>
											<Zap className="w-4 h-4 animate-spin" />
											Searching
										</>
									) : (
										<>
											Track
											<ArrowRight className="w-4 h-4" />
										</>
									)}
								</Button>
							</div>
						</div>
						{error && (
							<div className="text-destructive text-sm bg-destructive/10 p-4 rounded-lg border border-destructive/20">
								{error}
							</div>
						)}
					</form>
				</div>
			</div>

			{shipmentData && (
				<div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
					<ShipmentDetails shipment={shipmentData} />
					<div className="mt-12">
						<h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
							<MapPin className="w-6 h-6 text-accent" />
							Tracking History
						</h2>
						<TrackingTimeline events={shipmentData.events || []} />
					</div>
				</div>
			)}

			{!shipmentData && !isSearching && (
				<div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
					<Card className="p-12 text-center bg-muted/20 border-border/50 backdrop-blur-sm">
						<div className="flex justify-center mb-6">
							<div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center">
								<Package className="w-8 h-8 text-accent" />
							</div>
						</div>
						<p className="text-muted-foreground text-lg">
							Enter a tracking number above to view shipment details
						</p>
					</Card>
				</div>
			)}
		</main>
	);
}
