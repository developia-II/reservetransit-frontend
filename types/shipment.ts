export type ShipmentStatus =
	| "pending"
	| "picked_up"
	| "in_transit"
	| "out_for_delivery"
	| "delivered";

export interface Shipment {
	id: string;
	tracking_number: string;
	sender_name: string;
	recipient_name: string;
	status: ShipmentStatus;
	expected_delivery_date: string; // ISO date string
	sender_address: string;
	recipient_address: string;
	recipient_email?: string;
	notify_on_status_change?: boolean;
	last_email_sent_at?: string | null;
	last_email_status?: string | null;
}
