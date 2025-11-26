const fs = require('fs');
const path = require('path');

const toolsDir = path.join(__dirname, 'public', 'tools');
const outputFile = path.join(__dirname, 'public', 'tools.json');

// Ensure tools directory exists
if (!fs.existsSync(toolsDir)) {
    console.log("No tools directory found, creating one...");
    fs.mkdirSync(toolsDir, { recursive: true });
}

console.log("Scanning for tools...");

try {
    const files = fs.readdirSync(toolsDir);
    const tools = [];

    files.forEach(file => {
        if (path.extname(file) === '.html') {
            const filePath = path.join(toolsDir, file);
            const content = fs.readFileSync(filePath, 'utf8');
            
            // Extract <title>
            // Improved regex to capture multi-line titles
            const titleMatch = content.match(/<title>([\s\S]*?)<\/title>/i);
            const title = titleMatch ? titleMatch[1].trim() : file.replace('.html', '');

            tools.push({
                filename: file,
                title: title,
                // We keep .html here so it works locally. 
                // Vercel will auto-redirect this to the "clean" URL when deployed.
                path: `tools/${file}`
            });
        }
    });

    fs.writeFileSync(outputFile, JSON.stringify(tools, null, 2));
    console.log(`Success! Generated tools.json with ${tools.length} tools.`);

} catch (err) {
    console.error("Error generating config:", err);
    fs.writeFileSync(outputFile, JSON.stringify([]));
}
