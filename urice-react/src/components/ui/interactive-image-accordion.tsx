import { useState } from 'react';

interface AccordionProps {
	items: { id: number; title: string; imageUrl: string }[];
}

const fileNames = [
	'proyecto-1-urice-web.png',
	'proyecto-2-dashboard.png',
	'proyecto-3-app-mobile.png',
	'proyecto-4-ecommerce.png',
	'proyecto-5-saas-platform.png',
	'proyecto-6-crm-system.png',
	'proyecto-7-portfolio-creative.png',
];

export function LandingAccordionItem({ items }: AccordionProps) {
	const [activeIndex, setActiveIndex] = useState(items.length - 1);
	const basePath = process.env.NODE_ENV === 'production' ? '/URICE' : '';

	return (
		<div className="flex flex-row items-center justify-center gap-2 overflow-x-auto py-8 h-[500px]">
			{items.map((item, index) => {
				const isActive = index === activeIndex;
				const width = isActive ? 380 : 55;
				
				return (
					<div
						key={item.id}
						onMouseEnter={() => setActiveIndex(index)}
						style={{ 
							width: `${width}px`, 
						}}
						className="flex flex-col h-full items-stretch relative overflow-hidden rounded-xl cursor-pointer transition-all duration-500 ease-out flex-shrink-0"
					>
						<img
							src={`${basePath}/proyectos/${fileNames[index]}`}
							alt={item.title}
							className="flex-1 w-full object-cover"
						/>
						<div className="absolute inset-0 bg-black/40"></div>
						<span
							className={`
								absolute text-white text-lg font-semibold whitespace-nowrap
								transition-all duration-300 ease-in-out
								${
									isActive
										? 'bottom-6 left-1/2 -translate-x-1/2 rotate-0'
										: 'w-auto text-left bottom-24 left-1/2 -translate-x-1/2 rotate-90'
								}
							`}
						>
							{item.title}
						</span>
					</div>
				);
			})}
		</div>
	);
}