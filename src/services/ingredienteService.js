import axios from 'axios';

const API_URL = 'http://localhost:3000';

export default {
  // Buscar Ingredientes
  async getIngredientes() {
    const response = await axios.get(`${API_URL}/ingredientes`);
    return response.data;
  },

  // Buscar Fornecedores (NOVO)
  async getFornecedores() {
    const response = await axios.get(`${API_URL}/fornecedores`);
    return response.data;
  },

  // Buscar Ligações (NOVO)
  async getIngredienteFornecedor() {
    const response = await axios.get(`${API_URL}/ingrediente_fornecedor`);
    return response.data;
  },

  // Criar
  async createIngrediente(ingrediente) {
    if (!ingrediente.DATA_CADASTRO) {
      ingrediente.DATA_CADASTRO = new Date().toISOString().split('T')[0];
    }
    const response = await axios.post(`${API_URL}/ingredientes`, ingrediente);
    return response.data;
  },

  // Atualizar
  async updateIngrediente(id, ingrediente) {
    const response = await axios.put(`${API_URL}/ingredientes/${id}`, ingrediente);
    return response.data;
  },

  // Excluir
  async deleteIngrediente(id) {
    await axios.delete(`${API_URL}/ingredientes/${id}`);
  }
};