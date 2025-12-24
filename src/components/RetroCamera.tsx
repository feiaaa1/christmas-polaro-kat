import { useState, useRef, useEffect, forwardRef } from "react";
import { Camera } from "lucide-react";

interface RetroCameraProps {
	onCapture: () => void;
	isCapturing: boolean;
}

const RetroCamera = forwardRef<HTMLVideoElement, RetroCameraProps>(
	({ onCapture, isCapturing }, ref) => {
		const videoRef = useRef<HTMLVideoElement>(null);
		const [stream, setStream] = useState<MediaStream | null>(null);
		const [error, setError] = useState<string>("");

		useEffect(() => {
			const initCamera = async () => {
				try {
					const mediaStream = await navigator.mediaDevices.getUserMedia({
						video: {
							width: 640,
							height: 640,
							facingMode: "user",
						},
					});

					setStream(mediaStream);
					if (videoRef.current) {
						videoRef.current.srcObject = mediaStream;

						// Pass the video element to parent via ref
						if (ref) {
							if (typeof ref === "function") {
								ref(videoRef.current);
							} else {
								ref.current = videoRef.current;
							}
						}
					}
				} catch (err) {
					let errorMessage = "Cannot access camera";
					if (err instanceof DOMException) {
						if (err.name === "NotAllowedError") {
							errorMessage = "Camera permission denied";
						} else if (err.name === "NotFoundError") {
							errorMessage = "No camera device found";
						} else if (err.name === "NotReadableError") {
							errorMessage = "Camera is in use by another app";
						}
					}
					setError(errorMessage);
					console.error("Camera error:", err);
				}
			};

			initCamera();

			return () => {
				if (stream) {
					stream.getTracks().forEach((track) => track.stop());
				}
			};
		}, []);

		return (
			<div className="relative w-80 h-80 bg-red-900 rounded-lg shadow-2xl border-4 border-yellow-400 overflow-hidden">
				{/* Camera Body */}
				<div className="absolute inset-0 bg-gradient-to-br from-red-900 via-red-800 to-red-950">
					{/* Lens */}
					<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
						<div className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-700 to-black border-4 border-yellow-600 shadow-inner relative overflow-hidden">
							<div className="absolute inset-2 rounded-full bg-gradient-to-br from-gray-900 to-black border-2 border-gray-600"></div>
							<div className="absolute top-2 left-2 w-4 h-4 rounded-full bg-yellow-300/30"></div>
						</div>
					</div>

					{/* Viewfinder */}
					<div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-64 h-48 bg-black rounded-md overflow-hidden border-2 border-yellow-600">
						{error ? (
							<div className="flex items-center justify-center h-full text-red-300 text-xs p-3 text-center flex-col gap-2">
								<span className="font-bold">⚠️ {error}</span>
								<span className="opacity-80 text-[10px]">
									{error.includes("permission")
										? "Please allow camera access"
										: error.includes("HTTPS")
										? "Need HTTPS or localhost"
										: "Check camera connection"}
								</span>
							</div>
						) : (
							<video
								ref={videoRef}
								autoPlay
								playsInline
								muted
								className="w-full h-full object-cover transform scale-x-[-1]"
							/>
						)}
					</div>

					{/* Top Decorative Bar */}
					<div className="absolute top-0 left-0 right-0 h-6 bg-gradient-to-b from-yellow-600 to-red-900 border-b border-yellow-400"></div>

					{/* Capture Button */}
					<button
						onClick={onCapture}
						disabled={isCapturing || !!error}
						className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 
            w-16 h-16 rounded-full border-4 border-yellow-600 
            flex items-center justify-center transition-all duration-200
            ${
							isCapturing
								? "bg-red-700 animate-pulse cursor-not-allowed"
								: "bg-red-600 hover:bg-red-500 hover:scale-110 active:scale-95 cursor-pointer shadow-lg hover:shadow-red-500/50"
						}`}
					>
						<Camera
							className={isCapturing ? "animate-bounce" : ""}
							size={28}
							color="white"
						/>
					</button>

					{/* Side Buttons */}
					<div className="absolute right-4 top-20 flex flex-col gap-2">
						<div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]"></div>
						<div className="w-2 h-2 rounded-full bg-yellow-400"></div>
						<div className="w-2 h-2 rounded-full bg-red-400"></div>
					</div>

					{/* Brand Label */}
					<div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-yellow-300 text-xs font-mono tracking-widest opacity-80 font-christmas">
						HOLIDAY CAM
					</div>
				</div>

				{/* Camera Bottom Slot - Where photos emerge */}
				<div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-24 h-8 bg-red-900 border-x-4 border-b-4 border-yellow-600 rounded-b-lg"></div>
			</div>
		);
	}
);

export default RetroCamera;
