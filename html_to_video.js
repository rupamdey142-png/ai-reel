const puppeteer = require('puppeteer');
const ffmpeg = require('fluent-ffmpeg');

async function convertHtmlToVideo(htmlFilePath, outputVideoPath) {
    // Launch browser
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Load the HTML file
    await page.goto(`file://${htmlFilePath}`);

    // Wait for the content to load, adjust the timeout as necessary
    await page.waitForTimeout(3000);

    // Screenshot the HTML page
    const screenshotPath = 'screenshot.png';
    await page.screenshot({ path: screenshotPath });

    await browser.close();

    // Convert screenshot to video using FFmpeg
    ffmpeg(screenshotPath)
        .loop(5) // Length of the video in seconds
        .outputOptions('-pix_fmt yuv420p')
        .save(outputVideoPath)
        .on('end', () => {
            console.log('Video created successfully!');
        })
        .on('error', (err) => {
            console.error('Error creating video: ', err);
        });
}

// Example usage
const htmlFile = 'path/to/your/animation.html';
const videoFile = 'output/video.mp4';
convertHtmlToVideo(htmlFile, videoFile);