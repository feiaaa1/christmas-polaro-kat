export interface PolaroidPhoto {
	id: string;
	imageData: string;
	caption: string;
	timestamp: number;
	rotation: number;
	x: number;
	y: number;
	isDeveloping: boolean;
}
