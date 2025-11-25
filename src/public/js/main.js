// Main JavaScript for Spica Dashboard

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Initialize charts (placeholder - would integrate with Chart.js)
    initializeCharts();
    
    // Mobile sidebar auto-close
    const sidebar = document.getElementById('sidebarMenu');
    const sidebarCollapse = new bootstrap.Collapse(sidebar, {
        toggle: false
    });
    
    // Close sidebar when clicking on a link (mobile)
    if (window.innerWidth < 768) {
        document.querySelectorAll('.sidebar .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                sidebarCollapse.hide();
            });
        });
    }

    // Responsive sidebar behavior
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 768) {
            sidebarCollapse.show();
        }
    });
});

// Chart initialization function
function initializeCharts() {
    // This would be replaced with actual Chart.js implementation
    console.log('Charts would be initialized here');
    
    // Example of chart placeholder
    const chartPlaceholders = document.querySelectorAll('canvas');
    chartPlaceholders.forEach(canvas => {
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#f8f9fa';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#6c757d';
        ctx.textAlign = 'center';
        ctx.fillText('Chart Placeholder', canvas.width/2, canvas.height/2);
    });
}

// Utility function to map custom icons to Bootstrap icons
function getBootstrapIcon(iconName) {
    const iconMap = {
        'LayoutDashboard': 'grid-3x3-gap',
        'Grid3x3': 'grid-3x3',
        'BarChart': 'bar-chart',
        'Table': 'table',
        'Zap': 'lightning',
        'BookOpen': 'journal'
    };
    
    return iconMap[iconName] || 'circle';
}