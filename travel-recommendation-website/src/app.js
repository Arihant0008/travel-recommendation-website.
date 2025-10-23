const header = require('./components/header');
const footer = require('./components/footer');
const { destinations } = require('./data/destinations');
const { renderRecommendationCard } = require('./components/recommendationCard');
const { fetchDestinations } = require('./utils/api');

const app = () => {
    const rootElement = document.getElementById('app');

    // Render Header
    rootElement.innerHTML += header();

    // Fetch and Render Destinations
    fetchDestinations().then(data => {
        data.forEach(destination => {
            rootElement.innerHTML += renderRecommendationCard(destination);
        });
    });

    // Render Footer
    rootElement.innerHTML += footer();
};

document.addEventListener('DOMContentLoaded', app);