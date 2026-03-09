const fs = require('fs');
const path = require('path');

const build = () => {
    try {
        // Define paths
        const srcDir = path.join(__dirname, 'src');
        const distDir = path.join(__dirname, 'dist');
        const talksDataPath = path.join(__dirname, 'talks.json');

        // Read source files
        const htmlTemplate = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf-8');
        const css = fs.readFileSync(path.join(srcDir, 'style.css'), 'utf-8');
        const jsTemplate = fs.readFileSync(path.join(srcDir, 'script.js'), 'utf-8');
        const talksData = fs.readFileSync(talksDataPath, 'utf-8');

        // Inject data and styles
        let finalJs = jsTemplate.replace('/* TALKS_DATA_PLACEHOLDER */', talksData);
        
        let finalHtml = htmlTemplate.replace(
            '<!-- CSS will be injected here -->',
            `<style>${css}</style>`
        );

        finalHtml = finalHtml.replace(
            '<!-- JavaScript will be injected here -->',
            `<script>${finalJs}</script>`
        );

        // Ensure dist directory exists
        if (!fs.existsSync(distDir)) {
            fs.mkdirSync(distDir);
        }

        // Write the final HTML file
        fs.writeFileSync(path.join(distDir, 'index.html'), finalHtml);

        console.log('Website successfully built into dist/index.html');

    } catch (error) {
        console.error('Error building the website:', error);
    }
};

build();
