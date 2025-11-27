import { defineStore } from 'pinia';
import receitaService from '../services/receitaService';

export const useReceitaStore = defineStore('receita', {
  state: () => ({
    receitas: [],
    categorias: [],
    ingredientesDisponiveis: [],
    receitaSelecionada: null,
    ingredientesReceita: [],
    loading: false,
    error: null
  }),

  getters: {
    getCategoriaNome: (state) => (idCategoria) => {
      if (!idCategoria) return '-'; 
      const categoria = state.categorias.find(c => c.id == idCategoria);
      return categoria ? categoria.NOME_CATEGORIA : 'Categoria não encontrada';
    },

    getIngredienteNome: (state) => (idIngrediente) => {
      const ingrediente = state.ingredientesDisponiveis.find(i => i.id == idIngrediente);
      return ingrediente ? ingrediente.NOME_INGREDIENTE : 'Ingrediente removido';
    },

    getIngredienteUnidade: (state) => (idIngrediente) => {
      const ingrediente = state.ingredientesDisponiveis.find(i => i.id == idIngrediente);
      return ingrediente ? ingrediente.UNIDADE_MEDIDA : '';
    }
  },

  actions: {
    async fetchReceitas() {
      this.loading = true;
      try {
        this.receitas = await receitaService.getReceitas();
      } catch (error) {
        console.error('Erro receitas:', error);
      } finally {
        this.loading = false;
      }
    },

    async fetchCategorias() {
      try {
        this.categorias = await receitaService.getCategorias();
      } catch (error) {
        console.error('Erro categorias:', error);
      }
    },

    async fetchIngredientesDisponiveis() {
      try {
        this.ingredientesDisponiveis = await receitaService.getIngredientes();
      } catch (error) {
        console.error('Erro ingredientes:', error);
      }
    },

    async fetchIngredientesReceita(idReceita) {
      this.loading = true;
      try {
        this.ingredientesReceita = await receitaService.getIngredientesByReceita(idReceita);
      } catch (error) {
        console.error(error);
      } finally {
        this.loading = false;
      }
    },

    async createReceita(receita) {
      this.loading = true;
      try {
        const nova = await receitaService.createReceita(receita);
        this.receitas.push(nova);
      } catch (error) {
        console.error(error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async updateReceita(id, receita) {
      this.loading = true;
      try {
        await receitaService.updateReceita(id, receita);
        await this.fetchReceitas(); 
      } catch (error) {
        console.error(error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async deleteReceita(id) {
      this.loading = true;
      try {
        await receitaService.deleteReceita(id);
        this.receitas = this.receitas.filter(r => r.id !== id);
      } catch (error) {
        console.error(error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async addIngredienteReceita(ligacao) {
      try {
        const nova = await receitaService.addIngredienteReceita(ligacao);
        this.ingredientesReceita.push(nova);
      } catch (error) {
        console.error(error);
        throw error;
      }
    },

    async updateIngredienteReceita(id, ligacao) {
      try {
        await receitaService.updateIngredienteReceita(id, ligacao);
      } catch (error) {
        console.error(error);
        throw error;
      }
    },

    async deleteIngredienteReceita(id) {
      try {
        await receitaService.deleteIngredienteReceita(id);
        this.ingredientesReceita = this.ingredientesReceita.filter(i => i.id !== id);
      } catch (error) {
        console.error(error);
        throw error;
      }
    },

    setReceitaSelecionada(receita) {
      this.receitaSelecionada = receita;
      if (receita) {
        this.fetchIngredientesReceita(receita.id);
      } else {
        this.ingredientesReceita = [];
      }
    }
  }
});

export default useReceitaStore;