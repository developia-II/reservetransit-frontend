"use client";

import { Star } from "lucide-react";

const testimonials = [
	{
		name: "Sarah Chen",
		company: "FastShip Logistics",
		rating: 5,
		text: "ReserveTransit has completely transformed how we manage shipments. Our delivery times are 30% faster now.",
		avatar: "👩‍💼",
	},
	{
		name: "Marcus Johnson",
		company: "Global Courier",
		rating: 5,
		text: "The real-time tracking feature is incredible. Our customers love the instant updates. Highly recommend!",
		avatar: "👨‍💼",
	},
	{
		name: "Elena Rodriguez",
		company: "Express Delivery Co",
		rating: 5,
		text: "Best investment we made this year. The platform is intuitive, reliable, and actually saves us time and money.",
		avatar: "👩‍💼",
	},
	{
		name: "James Wilson",
		company: "Cargo Connect",
		rating: 5,
		text: "The analytics dashboard gives us insights we never had before. Data-driven decisions have never been easier.",
		avatar: "👨‍💼",
	},
];

export default function TestimonialsSection() {
	return (
		<section
			id="testimonials"
			className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50"
		>
			<div className="max-w-6xl mx-auto">
				<div className="text-center mb-16">
					<h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
						Loved by Logistics Pros
					</h2>
					<p className="text-lg text-slate-600 max-w-2xl mx-auto">
						Join thousands of shipping companies that trust ReserveTransit for
						their operations.
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
					{testimonials.map((testimonial, index) => (
						<div
							key={index}
							className="bg-white rounded-xl p-6 border border-slate-200 hover:border-cyan-500 hover:shadow-lg transition"
						>
							<div className="flex gap-1 mb-3">
								{[...Array(testimonial.rating)].map((_, i) => (
									<Star
										key={i}
										size={16}
										className="fill-cyan-500 text-cyan-500"
									/>
								))}
							</div>
							<p className="text-slate-600 text-sm leading-relaxed mb-4">
								&ldquo;{testimonial.text}&rdquo;
							</p>
							<div className="border-t border-slate-200 pt-4">
								<div className="flex items-center gap-3">
									<div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center text-xl">
										{testimonial.avatar}
									</div>
									<div>
										<div className="font-medium text-slate-900 text-sm">
											{testimonial.name}
										</div>
										<div className="text-slate-500 text-xs">
											{testimonial.company}
										</div>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
