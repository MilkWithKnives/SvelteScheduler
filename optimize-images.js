import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import { join, extname } from 'path';
import { existsSync } from 'fs';

const STATIC_DIR = './static';
const OUTPUT_DIR = './static/optimized';
const SIZES = [400, 800, 1200, 1600]; // Responsive image sizes
const QUALITY = 85; // JPEG quality

async function optimizeImages() {
	console.log('🖼️  Starting image optimization...\n');

	// Create output directory
	if (!existsSync(OUTPUT_DIR)) {
		await mkdir(OUTPUT_DIR, { recursive: true });
		console.log(`📁 Created directory: ${OUTPUT_DIR}\n`);
	}

	// Get all files
	const files = await readdir(STATIC_DIR);

	// Filter for images
	const imageFiles = files.filter(file => {
		const ext = extname(file).toLowerCase();
		return ['.jpg', '.jpeg', '.png', '.webp'].includes(ext) && file.startsWith('portfolio-');
	});

	console.log(`Found ${imageFiles.length} portfolio images to optimize\n`);

	let totalOriginalSize = 0;
	let totalOptimizedSize = 0;

	for (const file of imageFiles) {
		const inputPath = join(STATIC_DIR, file);
		const baseName = file.replace(/\.[^.]+$/, '');

		console.log(`Processing: ${file}`);

		try {
			const originalStats = await sharp(inputPath).metadata();
			const originalSize = originalStats.size || 0;
			totalOriginalSize += originalSize;

			// Generate responsive sizes
			for (const size of SIZES) {
				const outputPath = join(OUTPUT_DIR, `${baseName}-${size}w.jpg`);

				await sharp(inputPath)
					.resize(size, null, {
						withoutEnlargement: true,
						fit: 'inside'
					})
					.jpeg({ quality: QUALITY, progressive: true })
					.toFile(outputPath);

				const stats = await sharp(outputPath).metadata();
				totalOptimizedSize += stats.size || 0;

				console.log(`  ✓ ${size}w: ${((stats.size || 0) / 1024 / 1024).toFixed(2)}MB`);
			}

			// Also create WebP versions for modern browsers
			const webpPath = join(OUTPUT_DIR, `${baseName}.webp`);
			await sharp(inputPath)
				.resize(1600, null, { withoutEnlargement: true, fit: 'inside' })
				.webp({ quality: QUALITY })
				.toFile(webpPath);

			const webpStats = await sharp(webpPath).metadata();
			totalOptimizedSize += webpStats.size || 0;
			console.log(`  ✓ WebP: ${((webpStats.size || 0) / 1024 / 1024).toFixed(2)}MB`);

		} catch (error) {
			console.error(`  ✗ Error processing ${file}:`, error.message);
		}

		console.log('');
	}

	const originalMB = (totalOriginalSize / 1024 / 1024).toFixed(2);
	const optimizedMB = (totalOptimizedSize / 1024 / 1024).toFixed(2);
	const savedMB = ((totalOriginalSize - totalOptimizedSize) / 1024 / 1024).toFixed(2);
	const savedPercent = ((1 - totalOptimizedSize / totalOriginalSize) * 100).toFixed(1);

	console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
	console.log('📊 Optimization Summary');
	console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
	console.log(`Original size:   ${originalMB} MB`);
	console.log(`Optimized size:  ${optimizedMB} MB (multiple sizes)`);
	console.log(`Space saved:     ${savedMB} MB (${savedPercent}% reduction)`);
	console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
	console.log('✅ Optimization complete!');
	console.log('💡 Update your components to use /optimized/ images\n');
}

optimizeImages().catch(console.error);
