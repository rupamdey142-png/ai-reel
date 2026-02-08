const puppeteer = require('puppeteer');
const { exec } = require('child_process');

async function convertHtmlToVideo() {
    // Launch Puppeteer browser
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    // Load the HTML file or URL
    await page.goto('file:///path/to/your/html_file.html');  // Update with your actual path
    
    // Set the dimensions of the viewport
    await page.setViewport({ width: 1280, height: 720 });
    
    // Capture frames
    const frames = [];
    for (let i = 0; i < 660; i++) {  // 30 FPS * 22 seconds = 660 frames
        const screenshot = await page.screenshot();
        frames.push(screenshot);
        await new Promise(resolve => setTimeout(resolve, 1000 / 30));  // Wait for 1/30th of a second
    }

    // Close the browser
    await browser.close();

    // Save frames to disk and encode to MP4 using FFmpeg
    const frameFiles = frames.map((frame, index) => {
        const frameFile = `frame_${index.toString().padStart(3, '0')}.png`;
        require('fs').writeFileSync(frameFile, frame);
        return frameFile;
    });

    const ffmpegCommand = `ffmpeg -r 30 -i frame_%03d.png -c:v libx264 -pix_fmt yuv420p output.mp4`;

    exec(ffmpegCommand, (error, stdout, stderr) => {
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

convertHtmlToVideo();
