import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function removeWhiteBackground(inputPath, outputPath) {
    try {
        await sharp(inputPath)
            .removeAlpha() // Remove existing alpha
            .ensureAlpha() // Add alpha channel
            .raw()
            .toBuffer({ resolveWithObject: true })
            .then(({ data, info }) => {
                // Process each pixel
                for (let i = 0; i < data.length; i += 4) {
                    const r = data[i];
                    const g = data[i + 1];
                    const b = data[i + 2];

                    // If pixel is white or near-white, make it transparent
                    if (r > 240 && g > 240 && b > 240) {
                        data[i + 3] = 0; // Set alpha to 0 (transparent)
                    }
                }

                return sharp(data, {
                    raw: {
                        width: info.width,
                        height: info.height,
                        channels: 4
                    }
                })
                    .png()
                    .toFile(outputPath);
            });

        console.log(`✓ Saved transparent image to: ${outputPath}`);
    } catch (error) {
        console.error(`Error processing ${inputPath}:`, error);
    }
}

// Process both images
const brainDir = 'C:\\Users\\sachi\\.gemini\\antigravity\\brain\\79bd0240-7e6d-4705-88d7-7be8f1e00af2';
const assetsDir = join(__dirname, 'assets');

await removeWhiteBackground(
    join(brainDir, 'monkey_clean_1770198474873.png'),
    join(assetsDir, 'monkey.png')
);

await removeWhiteBackground(
    join(brainDir, 'dog_clean_1770198492477.png'),
    join(assetsDir, 'dog.png')
);

console.log('\n✓ All backgrounds removed successfully!');
