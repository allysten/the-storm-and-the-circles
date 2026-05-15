document.addEventListener('DOMContentLoaded', () => {
    const textArea = document.getElementById('text-area');
    const choicesArea = document.getElementById('choices-container');
    const statusBar = document.getElementById('current-state');
    const app = document.getElementById('app');
    const stormContainer = document.getElementById('storm');

    let currentNode = 'start';

    // Particle System Initialization
    function createStorm() {
        const particleCount = 50;
        for (let i = 0; i < particleCount; i++) {
            const p = document.createElement('div');
            p.className = 'storm-particle';
            
            // Random properties
            const size = Math.random() * 4 + 1;
            const left = Math.random() * 100;
            const duration = Math.random() * 10 + 5;
            const delay = Math.random() * 10;
            
            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.left = `${left}vw`;
            p.style.animationDuration = `${duration}s`;
            p.style.animationDelay = `-${delay}s`;
            
            stormContainer.appendChild(p);
        }
    }

    function renderNode(nodeId) {
        const node = storyData[nodeId];
        currentNode = nodeId;

        // Reset text visibility
        textArea.classList.remove('visible');
        
        setTimeout(() => {
            // Update Text
            textArea.textContent = node.text;
            textArea.classList.add('visible');

            // Update Status
            statusBar.textContent = node.status;

            // Update Visual Classes
            app.className = node.class;

            // Render Choices
            choicesArea.innerHTML = '';
            node.choices.forEach(choice => {
                const btn = document.createElement('button');
                btn.className = 'choice-btn';
                btn.textContent = choice.text;
                btn.onclick = () => renderNode(choice.next);
                choicesArea.appendChild(btn);
            });
        }, 500);
    }

    // Start the experience
    createStorm();
    renderNode('start');
});
