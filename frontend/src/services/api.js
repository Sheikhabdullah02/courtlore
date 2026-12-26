import axios from 'axios';

const BASE_URL = '/api';

// Lets App show one message when the server cannot be reached.
axios.interceptors.response.use(null, (error) => {
    window.dispatchEvent(new Event('api-error'));
    throw error;
});

// Teams API
export const teamsAPI = {
    getAllTeams: async (conference = null) => {
        try {
            const url = conference 
                ? `${BASE_URL}/teams?conference=${conference}` 
                : `${BASE_URL}/teams`;
            const response = await axios.get(url);
            return response.data;
        } catch (error) {
            console.log('Error fetching teams:', error);
            throw error;
        }
    },
    getTeamById: async (id) => {
        try {
            const response = await axios.get(`${BASE_URL}/teams/${id}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    getStatsSummary: async () => {
        try {
            const response = await axios.get(`${BASE_URL}/teams/stats/summary`);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};

// Players API
export const playersAPI = {
    getAllPlayers: async (position = null) => {
        try {
            const url = position 
                ? `${BASE_URL}/players?position=${position}` 
                : `${BASE_URL}/players`;
            const response = await axios.get(url);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    getScoringLeaders: async () => {
        try {
            const response = await axios.get(`${BASE_URL}/players/leaders/scoring`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    getAssistLeaders: async () => {
        try {
            const response = await axios.get(`${BASE_URL}/players/leaders/assists`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    getReboundLeaders: async () => {
        try {
            const response = await axios.get(`${BASE_URL}/players/leaders/rebounds`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    getPlayersByTeam: async (teamId) => {
        try {
            const response = await axios.get(`${BASE_URL}/players/team/${teamId}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};

// Matches API
export const matchesAPI = {
    getAllMatches: async () => {
        try {
            const response = await axios.get(`${BASE_URL}/matches`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    getUpcomingMatches: async () => {
        try {
            const response = await axios.get(`${BASE_URL}/matches/upcoming`);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
    getCompletedMatches: async () => {
        try {
            const response = await axios.get(`${BASE_URL}/matches/completed`);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};