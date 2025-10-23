const API_BASE_URL = 'https://api.example.com'; // Replace with the actual API base URL

export const fetchDestinations = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/destinations`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching destinations:', error);
        throw error;
    }
};

export const fetchDestinationById = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/destinations/${id}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching destination by ID:', error);
        throw error;
    }
};