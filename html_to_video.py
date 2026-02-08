import puppeteer from 'puppeteer';
import { exec } from 'child_process';

async function htmlToVideo(htmlFilePath, videoFilePath) {
    // Launch Puppeteer
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Load the HTML file
    await page.goto(`file://${htmlFilePath}`);

    // Set the viewport for the video
    await page.setViewport({ width: 1280, height: 720 });

    // Wait for the animation to complete (you can adjust the timeout)
    await page.waitForTimeout(5000);

    // Capture a screenshot and save it as an image
    await page.screenshot({ path: 'screenshot.png' });

    // Close the browser
    await browser.close();

    // Convert the image to video using FFmpeg
    exec(`ffmpeg -loop 1 -i screenshot.png -c:v libx264 -t 5 -pix_fmt yuv420p -vf "scale=1280:720,format=yuv420p" ${videoFilePath}`, (error, stdout, stderr) => {
        if (error) {
            console.error(`Error: ${error.message}`);
            return;
        }
        if (stderr) {
            console.error(`stderr: ${stderr}`);
            return;
        }
        console.log(`stdout: ${stdout}`);
    });
}

// Example usage
htmlToVideo('path/to/your/animation.html', 'output/video.mp4');
