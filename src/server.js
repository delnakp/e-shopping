const express = require('express');
const connectDB = require('./config/db');
const { configDotenv } = require('dotenv');
const { errorHandler, notFound } = require('./middlewares/errorHandler');
const path = require('path');

configDotenv();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Add this helper function to make it available in EJS templates
app.locals.getBootstrapIcon = function(iconName) {
    const iconMap = {
        'LayoutDashboard': 'grid-3x3-gap',
        'Grid3x3': 'grid-3x3',
        'BarChart': 'bar-chart-line',
        'Table': 'table',
        'Zap': 'lightning-charge',
        'BookOpen': 'journal-text',
        'LayoutDashboard': 'layout-sidebar'
    };
    
    return iconMap[iconName] || 'circle';
};

// Dashboard data
const dashboardData = {
  title: 'E-shopping',
  user: {
    name: 'Brandon Haynes',
    avatar: 'https://placehold.co/32x32/7356bf/ffffff?text=BR'
  },
  sidebarNav: [
    { title: 'Dashboard', icon: 'LayoutDashboard', href: '#dashboard', current: true },
    { title: 'Components', icon: 'Grid3x3', children: ['UI Elements', 'Form elements'] },
    { title: 'Charts', icon: 'BarChart', href: '#charts' },
    { title: 'Tables', icon: 'Table', href: '#tables' },
    { title: 'Icons', icon: 'Zap', href: '#icons' },
    { title: 'Pages', icon: 'BookOpen', children: ['User Pages'] },
    { title: 'Apps', icon: 'LayoutDashboard', href: '#apps' },
    { title: 'Documentation', icon: 'BookOpen', href: '#docs' },
  ],
  metrics: {
    users: '93,956',
    bounceRate: '58,605',
    pageViews: '78,254',
    timeOnSite: '77.15%',
    pageViewsPercent: '14.15%'
  },

};

// Home route
app.get('/', (req, res) => {
  res.render('layouts/admin', {title: 'E-shopping', content: 'users'});
});

// 404 handler
app.use(notFound);

// Global Error Handler 
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  if (connectDB) {
    connectDB();
  }
});