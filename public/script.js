document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById('grid');

    // 1. Safety Check: Are we on file://?
    if (window.location.protocol === 'file:') {
        grid.innerHTML = `
            <div class="message error">
                <h2>⚠️ Local Security Block</h2>
                <p>Browsers block 'file://' access. You must run a local server.</p>
                <p>Run this in your terminal:</p>
                <p class="code">python -m http.server</p>
                <p>Then go to <a href="http://localhost:8000">http://localhost:8000</a></p>
            </div>
        `;
        return;
    }

    // 2. Fetch the tools list
    // We add ?t=Date to stop the browser from caching an old list
    fetch('tools.json?t=' + Date.now())
        .then(res => {
            if (!res.ok) throw new Error("Could not find tools.json");
            return res.json();
        })
        .then(tools => {
            grid.innerHTML = ''; // Clear loading message

            if (tools.length === 0) {
                grid.innerHTML = '<div class="message">No tools found. Drop HTML files in public/tools/</div>';
                return;
            }

            tools.forEach(tool => {
                const a = document.createElement('a');
                a.className = 'card';
                a.href = tool.path; 
                a.innerText = tool.title;
                grid.appendChild(a);
            });
        })
        .catch(err => {
            console.error(err);
            grid.innerHTML = `
                <div class="message error">
                    <h3>System Error</h3>
                    <p>${err.message}</p>
                    <p>Did you run the setup script?</p>
                </div>
            `;
        });
});
