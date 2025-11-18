"use client";

import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero-section";
import FeaturesSection from "@/components/features-section";
import TestimonialsSection from "@/components/testimonials-section";
import NewsSection from "@/components/news-section";
import CTASection from "@/components/cta-section";
import FeedbackForm from "@/components/feedback-form";

export default function Home() {
	return (
		<main className="w-full overflow-x-hidden">
			<Navigation />
			<HeroSection />
			<FeaturesSection />
			<TestimonialsSection />
			<NewsSection />
			<CTASection />
			<div className="max-w-5xl mx-auto px-4 py-12">
				<FeedbackForm />
			</div>
			<Footer />
		</main>
	);
}
