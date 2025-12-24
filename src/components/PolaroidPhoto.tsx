import { motion } from "framer-motion";
import { PolaroidPhoto as PolaroidPhotoType } from "../types";

interface PolaroidPhotoProps {
	photo: PolaroidPhotoType;
	onDragEnd: (id: string, x: number, y: number) => void;
}

const PolaroidPhoto: React.FC<PolaroidPhotoProps> = ({ photo, onDragEnd }) => {
	const developingVariants = {
		initial: {
			filter: "blur(12px) brightness(1.8) grayscale(0.8) sepia(0.3)",
			scale: 0.8,
		},
		developed: {
			filter: "blur(0px) brightness(1) grayscale(0) sepia(0)",
			scale: 1,
			transition: {
				duration: 4,
				ease: "easeInOut",
			},
		},
	};

	const popVariants = {
		initial: {
			y: window.innerHeight - 200, // Start from bottom (camera position)
			x: 150, // Camera position
			scale: 0.8,
			opacity: 0,
			rotate: 0,
		},
		animate: {
			y: photo.y,
			x: photo.x,
			scale: 1,
			opacity: 1,
			rotate: photo.rotation,
			transition: {
				type: "spring",
				stiffness: 200,
				damping: 20,
				mass: 1,
			},
		},
	};

	return (
		<motion.div
			drag
			dragMomentum={false}
			onDragEnd={(_, info) => {
				const newX = photo.x + info.offset.x;
				const newY = photo.y + info.offset.y;
				onDragEnd(photo.id, newX, newY);
			}}
			variants={popVariants}
			initial="initial"
			animate="animate"
			className="absolute cursor-grab active:cursor-grabbing"
			style={{ zIndex: 100 + photo.timestamp }}
		>
			<div className="bg-white p-3 pb-12 shadow-2xl rounded-sm w-64 select-none border-4 border-green-700">
				{/* White Polaroid Border */}
				<div className="relative bg-white overflow-hidden rounded-sm">
					{/* Photo Area */}
					<motion.div
						variants={photo.isDeveloping ? developingVariants : undefined}
						initial={photo.isDeveloping ? "initial" : false}
						animate={photo.isDeveloping ? "developed" : undefined}
						className="relative"
					>
						<img
							src={photo.imageData}
							alt="Captured moment"
							className="w-full h-48 object-cover block"
						/>

						{/* Developing Overlay */}
						{photo.isDeveloping && (
							<motion.div
								initial={{ opacity: 1 }}
								animate={{ opacity: 0 }}
								transition={{ duration: 4, delay: 3.5 }}
								className="absolute inset-0 flex items-center justify-center bg-green-900/40 backdrop-blur-sm"
							>
								<motion.span
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={{ duration: 0.5 }}
									className="text-yellow-300 font-christmas text-sm tracking-widest uppercase font-bold"
								>
									Developing...
								</motion.span>
							</motion.div>
						)}
					</motion.div>

					{/* Caption */}
					<div className="px-2 py-3 text-center bg-gradient-to-r from-red-50 to-green-50">
						<p className="text-red-900 font-christmas text-lg font-bold">
							{photo.caption}
						</p>
						<p className="text-green-800 text-xs mt-1 font-mono">
							{new Date(photo.timestamp).toLocaleDateString()}
						</p>
					</div>
				</div>
			</div>
		</motion.div>
	);
};

export default PolaroidPhoto;
