import axios from 'axios';

const API_URL = 'http://localhost:3000';

export default {
  // Receitas
  async getReceitas() {
    console.log('Service: buscando receitas em', `${API_URL}/receitas`);
    const response = await axios.get(`${API_URL}/receitas`);
    console.log('Service: receitas recebidas', response.data);
    return response.data;
  },

  async getReceitaById(id) {
    const response = await axios.get(`${API_URL}/receitas/${id}`);
    return response.data;
  },

  async createReceita(receita) {
    console.log('Service: criando receita', receita);
    const response = await axios.post(`${API_URL}/receitas`, receita);
    console.log('Service: receita criada', response.data);
    return response.data;
  },

  async updateReceita(id, receita) {
    const response = await axios.put(`${API_URL}/receitas/${id}`, receita);
    return response.data;
  },

  async deleteReceita(id) {
    await axios.delete(`${API_URL}/receitas/${id}`);
  },

  // Categorias
  async getCategorias() {
    console.log('Service: buscando categorias');
    const response = await axios.get(`${API_URL}/categorias`);
    console.log('Service: categorias recebidas', response.data);
    return response.data;
  },

  // Ingredientes
  async getIngredientes() {
    console.log('Service: buscando ingredientes');
    const response = await axios.get(`${API_URL}/ingredientes`);
    console.log('Service: ingredientes recebidos', response.data);
    return response.data;
  },

  // Ingredientes da Receita
  async getIngredientesByReceita(idReceita) {
    const response = await axios.get(`${API_URL}/receitas_ingredientes?ID_RECEITA=${idReceita}`);
    return response.data;
  },

  async addIngredienteReceita(ligacao) {
    const response = await axios.post(`${API_URL}/receitas_ingredientes`, ligacao);
    return response.data;
  },

  async updateIngredienteReceita(id, ligacao) {
    const response = await axios.put(`${API_URL}/receitas_ingredientes/${id}`, ligacao);
    return response.data;
  },

  async deleteIngredienteReceita(id) {
    await axios.delete(`${API_URL}/receitas_ingredientes/${id}`);
  }
};