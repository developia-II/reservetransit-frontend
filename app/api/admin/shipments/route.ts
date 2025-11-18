import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:8080/api";

function getAuthHeader(request: NextRequest): Record<string, string> {
	const token = request.headers.get("authorization")?.replace("Bearer ", "");
	return token
		? { Authorization: `Bearer ${token}` }
		: ({} as Record<string, string>);
}

export async function GET(request: NextRequest) {
	try {
		const { searchParams } = new URL(request.url);
		const limit = searchParams.get("limit") || "50";
		const offset = searchParams.get("offset") || "0";

		const response = await fetch(
			`${API_BASE_URL}/admin/shipments?limit=${limit}&offset=${offset}`,
			{
				headers: getAuthHeader(request),
			}
		);

		if (!response.ok) {
			return NextResponse.json(
				{ error: "Unauthorized" },
				{ status: response.status }
			);
		}

		const data = await response.json();
		return NextResponse.json(data);
	} catch (error) {
		console.error("Shipments list error:", error);
		return NextResponse.json(
			{ error: "Internal server error" },
			{ status: 500 }
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();

		// Coerce types to match Go backend expectations
		const payload = {
			...body,
			expected_delivery_date: body?.expected_delivery_date
				? new Date(body.expected_delivery_date).toISOString()
				: null,
			weight_kg:
				body?.weight_kg === undefined ||
				body?.weight_kg === null ||
				body?.weight_kg === ""
					? null
					: Number(body.weight_kg),
			contents: body?.contents ?? null,
		};

		const response = await fetch(`${API_BASE_URL}/admin/shipments`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				...getAuthHeader(request),
			},
			body: JSON.stringify(payload),
		});

		if (!response.ok) {
			const error = await response.json();
			return NextResponse.json(error, { status: response.status });
		}

		const data = await response.json();
		return NextResponse.json(data, { status: 201 });
	} catch (error) {
		console.error("Create shipment error:", error);
		return NextResponse.json(
			{ error: "Internal server error" },
			{ status: 500 }
		);
	}
}
