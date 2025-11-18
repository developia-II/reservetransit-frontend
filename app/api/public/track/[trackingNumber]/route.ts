import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:8080/api";

function isPromise<T>(val: unknown): val is Promise<T> {
	if (!val) return false;
	const then = (val as { then?: unknown }).then;
	return typeof then === "function";
}

export async function GET(
	request: NextRequest,
	context:
		| { params: { trackingNumber: string } }
		| { params: Promise<{ trackingNumber: string }> }
) {
	try {
		const p = (
			context as
				| { params: { trackingNumber: string } }
				| { params: Promise<{ trackingNumber: string }> }
		).params;
		const params = isPromise<{ trackingNumber: string }>(p) ? await p : p;
		const { trackingNumber } = params || {};
		const raw = trackingNumber ?? "";
		const normalized = encodeURIComponent(raw.trim().toUpperCase());

		const response = await fetch(`${API_BASE_URL}/public/track/${normalized}`, {
			method: "GET",
		});

		if (!response.ok) {
			return NextResponse.json(
				{ error: "Tracking number not found" },
				{ status: response.status }
			);
		}
		const data = await response.json();
		return NextResponse.json(data);
	} catch (error) {
		console.error("Tracking error:", error);
		return NextResponse.json(
			{ error: "Internal server error" },
			{ status: 500 }
		);
	}
}
