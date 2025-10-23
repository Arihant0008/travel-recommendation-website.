// main.js

document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');

    // Function to fetch and display recommendations
    const fetchRecommendations = async () => {
        try {
            const response = await fetch('/api/recommendations');
            const recommendations = await response.json();
            displayRecommendations(recommendations);
        } catch (error) {
            console.error('Error fetching recommendations:', error);
        }
    };

    // Function to display recommendations on the page
    const displayRecommendations = (recommendations) => {
        recommendations.forEach(rec => {
            const card = createRecommendationCard(rec);
            app.appendChild(card);
        });
    };

    // Function to create a recommendation card
    const createRecommendationCard = (rec) => {
        const card = document.createElement('div');
        card.className = 'recommendation-card';
        card.innerHTML = `
            <img src="${rec.image}" alt="${rec.name}">
            <h3>${rec.name}</h3>
            <p>${rec.description}</p>
        `;
        return card;
    };

    // Initialize the application
    fetchRecommendations();
});