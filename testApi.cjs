const axios = require('axios');

async function testApi() {
  try {
    const res = await axios.get('https://api.openweathermap.org/geo/1.0/direct', {
      params: {
        q: 'kolkata',
        limit: 5,
        appid: '2f1f9e438955636c75cf670dc26ae49d'
      }
    });
    console.log("Success:", res.data);
  } catch (error) {
    console.error("Error:", error.response ? error.response.status : error.message);
    if (error.response) console.error(error.response.data);
  }
}

testApi();
