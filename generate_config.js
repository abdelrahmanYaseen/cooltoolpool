const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const toolsDir = path.join(publicDir, 'tools');
const outputFile = path.join(publicDir, 'tools.json');

// Recursive function to find all HTML files
function getHtmlFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const filePath = path.join(dir, file);
        if (fs.statSync(filePath).isDirectory()) {
            getHtmlFiles(filePath, fileList);
        } else if (path.extname(file) === '.html') {
            fileList.push(filePath);
        }
    });
    return fileList;
}

try {
    const allFiles = getHtmlFiles(toolsDir);
    const tools = allFiles.map(filePath => {
        const content = fs.readFileSync(filePath, 'utf8');
        const titleMatch = content.match(/<title>([\s\S]*?)<\/title>/i);
        
        // Get path relative to 'tools' folder (e.g., wellness/box.html)
        const relativePath = path.relative(toolsDir, filePath);
        
        // Normalize slashes for web (Windows fix)
        const webPath = 'tools/' + relativePath.replace(/\\/g, '/');

        return {
            filename: path.basename(filePath),
            title: titleMatch ? titleMatch[1].trim() : path.basename(filePath, '.html'),
            path: webPath
        };
    });

    fs.writeFileSync(outputFile, JSON.stringify(tools, null, 2));
    console.log(`Generated tools.json with ${tools.length} tools.`);
} catch (err) {
    console.error(err);
    fs.writeFileSync(outputFile, JSON.stringify([]));
}
