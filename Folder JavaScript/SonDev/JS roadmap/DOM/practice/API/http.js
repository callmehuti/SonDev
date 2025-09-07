const url = `https://pokeapi.co/api/v2/`;
// endPoint = /pokedex/kalos

// https://pokeapi.co/api/v2/type


class httpService {
  getUrl(endPoint, params) {
    return url + endPoint + params;
  }

  async get(endPoint, params, url = null) {
    if (!url) {
      url = this.getUrl(endPoint, params);
    }

    const headers = {
      "Content-Type": "text/plain",
    };

    // use axios, do need to use fetch -> json, axios no
    try {
      const response = await axios.get(url, { headers });
      const dataResults = response.data;
      return dataResults;
    } catch (err) {
      console.log(err);
    }
  }

  async post(body, url = null) {
    if (!url) {
      url = this.getUrl();
    }

    const headers = {
      'Content-Type': 'application/json',
    };

    try {
      const bodyParser = JSON.stringify(body);
      const response = await axios.post(url, bodyParser, { headers });
      return response;
    } catch (err) {
      console.log(err);
    }
  }
}

const http = new httpService();
