"use client";
import { PaintBrushIcon, GlobeAltIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";

const services = [
	{
		title: "Graphic Design",
		description: "Eye-catching visuals for print and digital media.",
		icon: PaintBrushIcon,
	},
	{
		title: "Web Design",
		description: "Modern, responsive websites that engage and convert.",
		icon: GlobeAltIcon,
	},
	{
		title: "Branding",
		description: "Distinctive brand identities that stand out.",
		icon: SparklesIcon,
	},
];

export default function ServicesSection() {
	return (
		<section className="w-full py-20 px-4 bg-white">
			<div className="max-w-5xl mx-auto">
				<motion.h2
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.7 }}
					transition={{ duration: 0.7, ease: "easeOut" }}
					className="text-3xl sm:text-4xl font-extrabold text-header text-center mb-12"
				>
					What We Do Best
				</motion.h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
					{services.map(({ title, description, icon: Icon }, idx) => (
						<motion.div
							key={title}
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.5 }}
							transition={{
								duration: 0.6,
								delay: idx * 0.15,
								ease: "easeOut",
							}}
							className="flex flex-col items-center text-center p-8 rounded-xl border border-gray-100 bg-gray-50 transition-all hover:shadow-lg hover:bg-primary/5 focus-within:shadow-lg focus-within:bg-primary/10 cursor-pointer group"
						>
							<span className="mb-5 bg-primary/10 rounded-full p-4 flex items-center justify-center">
								<Icon className="w-10 h-10 text-primary group-hover:scale-110 transition-transform" />
							</span>
							<h3 className="text-xl font-bold text-header mb-2">
								{title}
							</h3>
							<p className="text-gray-600 text-base">{description}</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
