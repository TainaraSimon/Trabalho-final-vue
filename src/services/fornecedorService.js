import axios from 'axios';

const API_URL = 'http://localhost:3000';

export default {
  async getFornecedores() {
    const response = await axios.get(`${API_URL}/fornecedores`);
    return response.data;
  },

  async createFornecedor(fornecedor) {
    const response = await axios.post(`${API_URL}/fornecedores`, fornecedor);
    return response.data;
  },

  async updateFornecedor(id, fornecedor) {
    const response = await axios.put(`${API_URL}/fornecedores/${id}`, fornecedor);
    return response.data;
  },

  async deleteFornecedor(id) {
    await axios.delete(`${API_URL}/fornecedores/${id}`);
  }
};