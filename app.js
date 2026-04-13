const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/api/classify', async (req, res) => {
    try {
        const { name } = req.query;

        if (!name || name.trim() === '') {
            return res.status(400).json({ 
                status: 'error',
                message: 'Name query parameter is required'
            });
        }

        if (!/^[a-zA-Z]+$/.test(name)) {
            return res.status(422).json({
                status: 'error',
                message: 'Name must be a string containing only letters'
           });
        }

        // call genderize API
        const response = await axios.get(`https://api.genderize.io/?name=${encodeURIComponent(name)}`);
        const { gender, probability, count } = response.data;

        if (!gender || count ===0) {
            return res.status(400).json({
                status: 'error',
                message: 'No prediction available for the provided name'
            });
        };

        const sample_size = count;
        const is_confident = 
            probability >= 0.7 && sample_size >= 100;

        const processed_at = new Date().toISOString();

        return res.status(200).json({
            status: 'success',
            data: {
                name: name.toLowerCase(),
                gender,
                probability,
                sample_size,
                is_confident,
                processed_at
            }
        });
    } catch (error) {
        if (error.response) {
            return res.status(502).json({
                status: 'error',
                message: 'Error from genderize API',
            });
        }

        // server error
        return res.status(500).json({
            status: 'error',
            message: 'Internal server error',
        });
    }

});











module.exports = app;