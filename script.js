// Initialize charts when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Oxygen Credits Chart
    const oxygenCtx = document.getElementById('oxygenChart').getContext('2d');
    const oxygenChart = new Chart(oxygenCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Oxygen Credit Yield',
                data: [85, 92, 78, 95, 110, 125, 118, 132, 145, 150, 162, 175],
                borderColor: 'rgba(100, 255, 150, 0.8)',
                backgroundColor: 'rgba(100, 255, 150, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: 'rgba(100, 255, 255, 1)',
                pointRadius: 5,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
                    }
                }
            }
        }
    });

    // Neural Data Stocks Chart
    const neuralCtx = document.getElementById('neuralChart').getContext('2d');
    const neuralChart = new Chart(neuralCtx, {
        type: 'bar',
        data: {
            labels: ['NeuroLink', 'CogniTech', 'Synapse Inc', 'BrainFlow', 'MindMeld', 'ThinkAI'],
            datasets: [{
                label: 'Neural Data Stocks',
                data: [45, 68, 75, 82, 56, 90],
                backgroundColor: [
                    'rgba(100, 255, 255, 0.7)',
                    'rgba(200, 100, 255, 0.7)',
                    'rgba(100, 255, 150, 0.7)',
                    'rgba(255, 200, 100, 0.7)',
                    'rgba(255, 100, 200, 0.7)',
                    'rgba(100, 200, 255, 0.7)'
                ],
                borderColor: [
                    'rgba(100, 255, 255, 1)',
                    'rgba(200, 100, 255, 1)',
                    'rgba(100, 255, 150, 1)',
                    'rgba(255, 200, 100, 1)',
                    'rgba(255, 100, 200, 1)',
                    'rgba(100, 200, 255, 1)'
                ],
                borderWidth: 1,
                borderRadius: 10,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
                    }
                }
            }
        }
    });

    // Interactive 3D Heart
    const heart = document.getElementById('crystallineHeart');
    let mouseX = 0;
    let mouseY = 0;
    let heartX = 0;
    let heartY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    });

    function updateHeartPosition() {
        // Smooth follow mouse effect
        heartX += (mouseX * 15 - heartX) * 0.05;
        heartY += (mouseY * 15 - heartY) * 0.05;
        
        heart.style.transform = `translateY(${heartY}px) translateX(${heartX}px) rotateX(60deg) rotateZ(45deg)`;
        
        requestAnimationFrame(updateHeartPosition);
    }

    updateHeartPosition();

    // Button interactions
    const primaryButtons = document.querySelectorAll('.btn-primary');
    primaryButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 5px 15px rgba(100, 255, 255, 0.3)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    const outlineButtons = document.querySelectorAll('.btn-outline');
    outlineButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.borderColor = 'rgba(100, 255, 255, 0.8)';
            this.style.background = 'rgba(100, 255, 255, 0.1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            this.style.background = 'transparent';
        });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Update chart values dynamically every 5 seconds
    setInterval(() => {
        // Oxygen credit random update
        const oxygenChange = (Math.random() * 0.5) - 0.25;
        const currentOxygenValue = parseFloat(document.querySelector('.chart-card:first-child .chart-value').textContent);
        const newOxygenValue = Math.max(0, currentOxygenValue + oxygenChange).toFixed(1);
        document.querySelector('.chart-card:first-child .chart-value').textContent = `+${newOxygenValue}%`;
        
        // Neural data random update
        const neuralChange = (Math.random() * 0.4) - 0.2;
        const currentNeuralValue = parseFloat(document.querySelector('.chart-card:nth-child(2) .chart-value').textContent);
        const newNeuralValue = Math.max(0, currentNeuralValue + neuralChange).toFixed(1);
        document.querySelector('.chart-card:nth-child(2) .chart-value').textContent = `+${newNeuralValue}%`;
    }, 5000);
});