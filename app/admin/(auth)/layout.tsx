export default function AuthLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div
			className="min-h-screen flex items-center justify-center px-4"
			style={{
				backgroundImage: "url('/images/reserve-tracking.jpg')",
				backgroundSize: "cover",
				backgroundPosition: "center",
				backgroundAttachment: "fixed",
			}}
		>
			{/* Overlay for better text contrast */}
			<div className="absolute inset-0 bg-black/40" />

			{/* Content */}
			<div className="relative z-10">{children}</div>
		</div>
	);
}
