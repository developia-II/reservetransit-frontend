import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:8080/api";

function getAuthHeader(request: NextRequest): Record<string, string> {
	const token = request.headers.get("authorization")?.replace("Bearer ", "");
	return token
		? { Authorization: `Bearer ${token}` }
		: ({} as Record<string, string>);
}

function isPromise<T>(val: unknown): val is Promise<T> {
	if (val == null) return false;
	const maybe = val as { then?: unknown };
	return typeof maybe.then === "function";
}

export async function GET(
	request: NextRequest,
	context: { params: { id: string } } | { params: Promise<{ id: string }> }
) {
	try {
		const p = (
			context as
				| { params: { id: string } }
				| { params: Promise<{ id: string }> }
		).params;
		const params = isPromise<{ id: string }>(p) ? await p : p;
		const id = (params?.id || "").trim();

		const response = await fetch(`${API_BASE_URL}/admin/shipments/${id}`, {
			headers: getAuthHeader(request),
		});

		if (!response.ok) {
			return NextResponse.json(
				{ error: "Not found" },
				{ status: response.status }
			);
		}

		const data = await response.json();
		return NextResponse.json(data);
	} catch (error) {
		console.error("Get shipment error:", error);
		return NextResponse.json(
			{ error: "Internal server error" },
			{ status: 500 }
		);
	}
}

export async function PUT(
	request: NextRequest,
	context: { params: { id: string } } | { params: Promise<{ id: string }> }
) {
	try {
		const p = (
			context as
				| { params: { id: string } }
				| { params: Promise<{ id: string }> }
		).params;
		const params = isPromise<{ id: string }>(p) ? await p : p;
		const id = (params?.id || "").trim();

		const body = await request.json();

		const response = await fetch(`${API_BASE_URL}/admin/shipments/${id}`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json",
				...getAuthHeader(request),
			},
			body: JSON.stringify(body),
		});

		if (!response.ok) {
			const error = await response.json();
			return NextResponse.json(error, { status: response.status });
		}

		const data = await response.json();
		return NextResponse.json(data);
	} catch (error) {
		console.error("Update shipment error:", error);
		return NextResponse.json(
			{ error: "Internal server error" },
			{ status: 500 }
		);
	}
}

export async function DELETE(
	request: NextRequest,
	context: { params: { id: string } } | { params: Promise<{ id: string }> }
) {
	try {
		const p = (
			context as
				| { params: { id: string } }
				| { params: Promise<{ id: string }> }
		).params;
		const params = isPromise<{ id: string }>(p) ? await p : p;
		const id = (params?.id || "").trim();

		const response = await fetch(`${API_BASE_URL}/admin/shipments/${id}`, {
			method: "DELETE",
			headers: getAuthHeader(request),
		});

		if (!response.ok) {
			return NextResponse.json(
				{ error: "Failed to delete" },
				{ status: response.status }
			);
		}

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("Delete shipment error:", error);
		return NextResponse.json(
			{ error: "Internal server error" },
			{ status: 500 }
		);
	}
}
