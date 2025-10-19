// build.js
const fs = require('fs');
const path = require('path');

const imagesDirectory = path.join(__dirname, 'public/images');
const templatePath = path.join(__dirname, 'public/template.html');
const outputPath = path.join(__dirname, 'public/index.html');

console.log('Starting build...');

try {
    // 1. Read all filenames from the images directory
    const imageFiles = fs.readdirSync(imagesDirectory)
        .filter(file => /\.(jpe?g|png|gif)$/i.test(file));

    console.log(`Found ${imageFiles.length} images.`);

    // 2. Format the list as a JavaScript array string
    const jsArrayString = JSON.stringify(imageFiles, null, 2);

    // 3. Read the HTML template
    let htmlContent = fs.readFileSync(templatePath, 'utf8');

    // 4. Replace the placeholder with the real array
    htmlContent = htmlContent.replace(
        'const imageFiles = []; // PLACEHOLDER',
        `const imageFiles = ${jsArrayString};`
    );

    // 5. Write the final index.html file
    fs.writeFileSync(outputPath, htmlContent, 'utf8');

    console.log(`✅ Successfully generated index.html!`);

} catch (error) {
    console.error('Build failed:', error);
}