const API_BASE_URL =
	process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

export class APIError extends Error {
	constructor(public status: number, message: string) {
		super(message);
	}
}

import type { Shipment, ShipmentStatus } from "@/types/shipment";

export type AdminUser = {
	id: string;
	email: string;
	full_name: string;
	role: "admin" | "super_admin";
};

// Feedback types used by admin feedback endpoints
export type Feedback = {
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

type CreateShipmentInput = {
	tracking_number?: string;
	sender_name: string;
	recipient_name: string;
	expected_delivery_date?: string; // ISO string
	sender_address: string;
	recipient_address: string;
	status?: ShipmentStatus;
	recipient_email?: string;
	notify_on_status_change?: boolean;
};

type UpdateShipmentInput = Partial<CreateShipmentInput>;

type AddEventInput = {
	status: ShipmentStatus;
	location?: string;
	description?: string;
};

async function request<T>(
	endpoint: string,
	options: RequestInit = {}
): Promise<T> {
	const url = `${API_BASE_URL}${endpoint}`;

	// Start with any incoming headers and normalize using the Headers API
	const headers = new Headers(options.headers);
	if (!headers.has("Content-Type"))
		headers.set("Content-Type", "application/json");

	// Add auth token if available (for admin routes)
	if (typeof window !== "undefined") {
		const token = localStorage.getItem("auth_token");
		if (token) {
			headers.set("Authorization", `Bearer ${token}`);
		}
	}

	const response = await fetch(url, {
		...options,
		headers,
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({}));
		throw new APIError(
			response.status,
			error.error || `Request failed with status ${response.status}`
		);
	}

	return response.json();
}

export const api = {
	// Public tracking endpoints
	track: {
		get: (trackingNumber: string) =>
			request<Shipment>(`/public/track/${trackingNumber}`),
	},

	// Public feedback endpoint
	public: {
		feedback: {
			submit: (data: {
				name: string;
				email: string;
				phone?: string;
				rating: number;
				type: "review" | "complaint";
				message: string;
				shipment_number?: string;
				website?: string; // honeypot
			}) =>
				request(`/public/feedback`, {
					method: "POST",
					body: JSON.stringify(data),
				}),
		},
	},

	// Authentication endpoints
	auth: {
		login: (email: string, password: string) =>
			request("/auth/login", {
				method: "POST",
				body: JSON.stringify({ email, password }),
			}),
		register: (email: string, password: string, fullName: string) =>
			request("/auth/register", {
				method: "POST",
				body: JSON.stringify({ email, password, full_name: fullName }),
			}),
		refresh: (refreshToken: string) =>
			request("/auth/refresh", {
				method: "POST",
				body: JSON.stringify({ refresh_token: refreshToken }),
			}),
		changeMyPassword: (oldPassword: string, newPassword: string) =>
			request("/auth/me/password", {
				method: "PUT",
				body: JSON.stringify({
					old_password: oldPassword,
					new_password: newPassword,
				}),
			}),
	},

	// Admin shipment endpoints
	admin: {
		users: {
			list: (limit = 50, offset = 0) =>
				request<AdminUser[]>(`/admin/users?limit=${limit}&offset=${offset}`),
			create: (data: {
				email: string;
				full_name: string;
				role: "admin" | "super_admin";
				password: string;
			}) =>
				request<AdminUser>("/admin/users", {
					method: "POST",
					body: JSON.stringify(data),
				}),
			updateRole: (userId: string, role: "admin" | "super_admin") =>
				request(`/admin/users/${userId}/role`, {
					method: "PUT",
					body: JSON.stringify({ role }),
				}),
			setPassword: (userId: string, password: string) =>
				request(`/admin/users/${userId}/password`, {
					method: "PUT",
					body: JSON.stringify({ password }),
				}),
		},
		feedback: {
			list: (
				params: {
					status?: "new" | "in_review" | "resolved";
					type?: "review" | "complaint";
					min_rating?: number;
					search?: string;
					limit?: number;
					offset?: number;
				} = {}
			) => {
				const qs = new URLSearchParams();
				if (params.status) qs.set("status", params.status);
				if (params.type) qs.set("type", params.type);
				if (params.min_rating != null)
					qs.set("min_rating", String(params.min_rating));
				if (params.search) qs.set("search", params.search);
				qs.set("limit", String(params.limit ?? 50));
				qs.set("offset", String(params.offset ?? 0));
				return request<Feedback[]>(`/admin/feedback/?${qs.toString()}`);
			},
			get: (id: string) => request<Feedback>(`/admin/feedback/${id}`),
			updateStatus: (
				id: string,
				data: { status: "new" | "in_review" | "resolved"; notes?: string }
			) =>
				request(`/admin/feedback/${id}/status`, {
					method: "PUT",
					body: JSON.stringify(data),
				}),
		},
		shipments: {
			list: (limit = 50, offset = 0) =>
				request<Shipment[]>(`/admin/shipments?limit=${limit}&offset=${offset}`),
			get: (shipmentId: string) =>
				request<Shipment>(`/admin/shipments/${shipmentId}`),
			create: (data: CreateShipmentInput) =>
				request<Shipment>("/admin/shipments", {
					method: "POST",
					body: JSON.stringify(data),
				}),
			update: (shipmentId: string, data: UpdateShipmentInput) =>
				request<Shipment>(`/admin/shipments/${shipmentId}`, {
					method: "PUT",
					body: JSON.stringify(data),
				}),
			delete: (shipmentId: string) =>
				request(`/admin/shipments/${shipmentId}`, {
					method: "DELETE",
				}),
			addEvent: (shipmentId: string, data: AddEventInput) =>
				request(`/admin/shipments/${shipmentId}/events`, {
					method: "POST",
					body: JSON.stringify(data),
				}),
		},
	},
};
