import { useEffect, useState } from "react";

interface Snowflake {
	id: number;
	left: string;
	delay: string;
	duration: string;
	size: string;
	color: string;
}

const Snowfall: React.FC = () => {
	const [snowflakes, setSnowflakes] = useState<Snowflake[]>([]);

	useEffect(() => {
		const flakes: Snowflake[] = [];
		for (let i = 0; i < 50; i++) {
			// Mix of snowflakes and small stars
			const isStar = Math.random() > 0.8;
			flakes.push({
				id: i,
				left: `${Math.random() * 100}%`,
				delay: `${Math.random() * 5}s`,
				duration: `${5 + Math.random() * 10}s`,
				size: isStar
					? `${3 + Math.random() * 3}px`
					: `${2 + Math.random() * 4}px`,
				color: isStar ? "#fbbf24" : "#ffffff",
			});
		}
		setSnowflakes(flakes);
	}, []);

	return (
		<div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
			{snowflakes.map((flake) => (
				<div
					key={flake.id}
					className="absolute rounded-full"
					style={{
						left: flake.left,
						width: flake.size,
						height: flake.size,
						backgroundColor: flake.color,
						animationName: "fallAndRotate",
						animationDelay: flake.delay,
						animationDuration: flake.duration,
						animationTimingFunction: "linear",
						animationIterationCount: "infinite",
						opacity: flake.color === "#fbbf24" ? 0.9 : 0.7,
						boxShadow: flake.color === "#fbbf24" ? "0 0 6px #fbbf24" : "none",
					}}
				/>
			))}
			<style>{`
        @keyframes fallAndRotate {
          0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: ${"0.9"};
          }
          90% {
            opacity: ${"0.9"};
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
		</div>
	);
};

export default Snowfall;
