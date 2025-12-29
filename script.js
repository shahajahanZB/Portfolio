// 3D Web Animation Canvas
function initializeWebBackground() {
    const canvas = document.getElementById('webCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Particle nodes for 3D web
    const nodes = [];
    const nodeCount = 40;
    const connectionDistance = 150;
    let time = 0;
    
    // Create nodes
    for (let i = 0; i < nodeCount; i++) {
        nodes.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2 + 1,
            depth: Math.random() * 100
        });
    }
    
    function draw() {
        // Clear canvas with fade effect
        ctx.fillStyle = 'rgba(15, 15, 35, 0.02)';
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
        
        time += 0.003;
        
        // Update and draw nodes
        nodes.forEach((node, i) => {
            // Update position
            node.x += node.vx;
            node.y += node.vy;
            
            // Wave effect
            node.y += Math.sin(time + i * 0.1) * 0.2;
            
            // Bounce off edges
            if (node.x < 0 || node.x > window.innerWidth) node.vx *= -1;
            if (node.y < 0 || node.y > window.innerHeight) node.vy *= -1;
            
            // Keep in bounds
            node.x = Math.max(0, Math.min(window.innerWidth, node.x));
            node.y = Math.max(0, Math.min(window.innerHeight, node.y));
            
            // Draw node
            const opacity = 0.6 + Math.sin(time * 2 + i) * 0.3;
            ctx.fillStyle = `rgba(100, 200, 255, ${opacity})`;
            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw connections
            for (let j = i + 1; j < nodes.length; j++) {
                const otherNode = nodes[j];
                const dx = otherNode.x - node.x;
                const dy = otherNode.y - node.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < connectionDistance) {
                    const opacity = 1 - (distance / connectionDistance);
                    const hue = (time * 100 + i * 10 + j * 5) % 360;
                    
                    ctx.strokeStyle = `hsla(${hue}, 100%, 50%, ${opacity * 0.3})`;
                    ctx.lineWidth = opacity * 2;
                    ctx.beginPath();
                    ctx.moveTo(node.x, node.y);
                    ctx.lineTo(otherNode.x, otherNode.y);
                    ctx.stroke();
                }
            }
        });
        
        requestAnimationFrame(draw);
    }
    
    draw();
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeWebBackground();
    
    // Smooth scroll for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    document.querySelectorAll('section, .card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
        const nextSection = document.querySelector('section');
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

