document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById('grid-container');

    // Check for File Protocol immediately
    if (window.location.protocol === 'file:') {
        grid.innerHTML = `
            <div class="loading error-box">
                <strong>⚠️ SECURITY BLOCK</strong><br><br>
                Browsers block 'file://' access for security.<br>
                You cannot just double-click index.html.<br><br>
                <strong>The Fix:</strong><br>
                1. Open terminal in 'public' folder<br>
                2. Run: <code>python -m http.server</code><br>
                3. Go to: <a href="http://localhost:8000">http://localhost:8000</a>
            </div>
        `;
        return;
    }

    // Fetch Tools
    fetch('tools.json?t=' + Date.now())
        .then(response => {
            if (!response.ok) throw new Error("Config not found");
            return response.json();
        })
        .then(tools => {
            grid.innerHTML = ''; 
            
            if (tools.length === 0) {
                grid.innerHTML = '<div class="loading">POOL IS EMPTY.<br>Drop .html files in /public/tools</div>';
                return;
            }

            tools.forEach((tool, index) => {
                const card = document.createElement('a');
                card.className = 'tool-card';
                card.href = tool.path;
                
                // Staggered fade in
                card.style.opacity = '0'; 
                card.style.animation = `fadeIn 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards ${index * 0.1}s`;
                
                const title = document.createElement('h2');
                title.textContent = tool.title;
                
                card.appendChild(title);
                grid.appendChild(card);
            });
        })
        .catch(err => {
            console.error(err);
            grid.innerHTML = `
                <div class="loading error-box">
                    <strong>SYSTEM ERROR</strong><br>
                    Could not load tools.<br>
                    <span class="error-code">${err.message}</span>
                </div>
            `;
        });
});
