import axios from 'axios';

const API_URL = 'http://localhost:3000';

export default {
  async getCategorias() {
    const response = await axios.get(`${API_URL}/categorias`);
    return response.data;
  },

  async createCategoria(categoria) {
    const response = await axios.post(`${API_URL}/categorias`, categoria);
    return response.data;
  },

  async updateCategoria(id, categoria) {
    const response = await axios.put(`${API_URL}/categorias/${id}`, categoria);
    return response.data;
  },

  async deleteCategoria(id) {
    await axios.delete(`${API_URL}/categorias/${id}`);
  }
};