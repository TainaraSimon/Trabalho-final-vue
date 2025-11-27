import axios from 'axios';

const API_URL = 'http://localhost:3000';

export default {
  async getUsuarios() {
    const response = await axios.get(`${API_URL}/usuarios`);
    return response.data;
  },

  async createUsuario(usuario) {
    const response = await axios.post(`${API_URL}/usuarios`, usuario);
    return response.data;
  },

  async updateUsuario(id, usuario) {
    const response = await axios.put(`${API_URL}/usuarios/${id}`, usuario);
    return response.data;
  },

  async deleteUsuario(id) {
    await axios.delete(`${API_URL}/usuarios/${id}`);
  }
};