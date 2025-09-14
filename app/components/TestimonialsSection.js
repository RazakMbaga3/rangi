import { motion } from "framer-motion";
import { ChatBubbleLeftEllipsisIcon } from "@heroicons/react/24/solid";

const testimonials = [
	{
		text: "Rangi helped us reimagine our brand. The team was creative, responsive, and truly cared about our success.",
		name: "Amina K. Mwinyi",
		company: "Zuri Cafe, Tanzania",
	},
	{
		text: "Working with Rangi was easy and inspiring. They understood our goals and delivered designs that wowed our users.",
		name: "John M. Kimaro",
		company: "TanzFintech Solutions",
	},
];

export default function TestimonialsSection() {
	return (
		<section className="w-full py-16 px-4 bg-gray-100">
			<div className="max-w-4xl mx-auto">
				<h2 className="text-2xl sm:text-3xl font-extrabold text-header text-center mb-10">
					What Our Clients Say
				</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{testimonials.map((t, idx) => (
						<motion.blockquote
							key={idx}
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.5 }}
							transition={{
								duration: 0.7,
								delay: idx * 0.2,
								ease: "easeOut",
							}}
							className="relative bg-white rounded-xl shadow p-8 flex flex-col h-full"
						>
							<ChatBubbleLeftEllipsisIcon className="w-8 h-8 text-primary mb-4" />
							<p className="italic text-lg text-gray-700 mb-6">
								“{t.text}”
							</p>
							<footer className="mt-auto">
								<span className="block font-semibold text-header">
									{t.name}
								</span>
								<span className="block text-gray-500 text-sm">
									{t.company}
								</span>
							</footer>
						</motion.blockquote>
					))}
				</div>
			</div>
		</section>
	);
}
