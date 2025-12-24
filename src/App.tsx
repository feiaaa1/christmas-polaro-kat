import { useState, useRef, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import RetroCamera from "./components/RetroCamera";
import PolaroidPhoto from "./components/PolaroidPhoto";
import Snowfall from "./components/Snowfall";
import { PolaroidPhoto as PolaroidPhotoType } from "./types";

const captions = [
	"Jolly Times",
	"Winter Magic",
	"Season's Greetings",
	"Warm & Cozy",
	"Pure Joy",
	"Merry & Bright",
	"Cozy Cocoa Vibes",
	"Under the Mistletoe",
	"Holly Jolly",
	"Festive Cheer",
	"Snow Day Fun",
	"Christmas Spirit",
];

function App() {
	const [photos, setPhotos] = useState<PolaroidPhotoType[]>([]);
	const [isCapturing, setIsCapturing] = useState(false);
	const videoRef = useRef<HTMLVideoElement>(null);

	const getRandomCaption = useCallback(() => {
		return captions[Math.floor(Math.random() * captions.length)];
	}, []);

	const handleCapture = useCallback(async () => {
		console.log(
			"handleCapture called, isCapturing:",
			isCapturing,
			"videoRef:",
			!!videoRef.current
		);

		if (isCapturing || !videoRef.current) {
			console.log("Early return - capturing or no videoRef");
			return;
		}

		setIsCapturing(true);

		try {
			// Check if video is ready
			if (!videoRef.current.srcObject) {
				console.error("Camera not ready - no srcObject");
				alert("Camera not ready. Please allow camera permissions.");
				return;
			}

			console.log("Video srcObject:", videoRef.current.srcObject);

			// Create offscreen canvas
			const canvas = document.createElement("canvas");
			canvas.width = 640;
			canvas.height = 640;
			const ctx = canvas.getContext("2d");

			if (!ctx) {
				console.error("Canvas context not available");
				return;
			}

			// Draw video frame to canvas
			const video = videoRef.current;
			console.log("Drawing video frame:", video.videoWidth, video.videoHeight);
			ctx.drawImage(video, 0, 0, 640, 640);

			// Convert to Base64
			const imageData = canvas.toDataURL("image/jpeg", 0.8);
			console.log("Image captured, length:", imageData.length);

			// Create photo object
			const newPhoto: PolaroidPhotoType = {
				id: uuidv4(),
				imageData,
				caption: getRandomCaption(),
				timestamp: Date.now(),
				rotation: (Math.random() - 0.5) * 20, // ±10 degrees
				x: 150 + photos.length * 20, // Stagger positions
				y: 100 + photos.length * 10,
				isDeveloping: true,
			};

			console.log("New photo object:", newPhoto);

			// Add to photos array
			setPhotos((prev) => {
				console.log("Adding photo to array, current count:", prev.length);
				return [...prev, newPhoto];
			});

			// Reset developing flag after 4 seconds
			setTimeout(() => {
				setPhotos((prev) =>
					prev.map((p) =>
						p.id === newPhoto.id ? { ...p, isDeveloping: false } : p
					)
				);
			}, 4000);
		} catch (error) {
			console.error("Capture error:", error);
			alert(
				"Capture failed: " +
					(error instanceof Error ? error.message : "Unknown error")
			);
		} finally {
			// Reset capturing flag after 1 second (debounce)
			setTimeout(() => {
				setIsCapturing(false);
			}, 1000);
		}
	}, [isCapturing, getRandomCaption, photos.length]);

	const handleDragEnd = useCallback((id: string, x: number, y: number) => {
		setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, x, y } : p)));
	}, []);

	return (
		<div className="min-h-screen bg-gradient-to-br from-red-900 via-green-900 to-blue-900 overflow-hidden relative font-christmas">
			{/* Snowfall Background */}
			<Snowfall />

			{/* Main Content */}
			<div className="relative z-10 container mx-auto p-8">
				{/* Header */}
				<header className="text-center mb-8">
					<h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg font-christmas">
						🎄 Retro Polaroid Camera 🎄
					</h1>
					<p className="text-yellow-200 text-xl font-christmas">
						Capture Your Holiday Magic
					</p>
				</header>

				{/* Camera Section - Fixed at bottom left */}
				<div className="fixed bottom-8 left-8 z-50">
					<RetroCamera
						ref={videoRef}
						onCapture={handleCapture}
						isCapturing={isCapturing}
					/>
				</div>

				{/* Photos Wall */}
				<div className="relative z-30 min-h-screen pb-64">
					{/* Debug info - remove in production */}
					<div className="fixed top-20 right-8 bg-red-900/80 text-white p-3 rounded-lg text-xs font-mono z-[1000] border-2 border-yellow-400 shadow-lg">
						<div className="font-bold text-yellow-300 mb-1">
							📸 Photo Count: {photos.length}
						</div>
						{photos.map((p) => (
							<div key={p.id} className="opacity-80 mt-1">
								{p.id.slice(0, 6)}...{" "}
								{p.isDeveloping ? "✨ Developing" : "✅ Ready"}
							</div>
						))}
					</div>

					{photos.length === 0 && (
						<div className="flex items-center justify-center h-96 text-white/70">
							<div className="text-center">
								<p className="text-6xl mb-4">📸</p>
								<p className="text-2xl font-christmas">
									Click the camera to capture moments
								</p>
							</div>
						</div>
					)}

					{photos.map((photo) => (
						<PolaroidPhoto
							key={photo.id}
							photo={photo}
							onDragEnd={handleDragEnd}
						/>
					))}
				</div>

				{/* Instructions */}
				<div className="fixed bottom-8 right-8 bg-green-900/90 backdrop-blur-md rounded-lg p-5 text-white border-4 border-yellow-400 shadow-2xl z-40 max-w-xs">
					<p className="font-bold mb-3 text-yellow-300 text-lg font-christmas">
						📸 How to Use:
					</p>
					<ul className="space-y-2 text-sm opacity-90 font-christmas">
						<li>• Click red button to capture</li>
						<li>• Watch photo develop (4s)</li>
						<li>• Drag photos anywhere</li>
						<li>• Create your photo wall!</li>
					</ul>
					<p className="mt-3 text-xs text-yellow-200 font-christmas">
						💡 Tip: Use localhost or HTTPS for camera access
					</p>
				</div>
			</div>
		</div>
	);
}

export default App;
