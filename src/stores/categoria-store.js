import { defineStore } from 'pinia';
import categoriaService from 'src/services/categoriaService';

export const useCategoriaStore = defineStore('categoria', {
  state: () => ({
    categorias: [],
    loading: false
  }),

  actions: {
    async fetchCategorias() {
      this.loading = true;
      try {
        this.categorias = await categoriaService.getCategorias();
      } catch (error) {
        console.error('Erro ao buscar categorias:', error);
      } finally {
        this.loading = false;
      }
    },

    async createCategoria(categoria) {
      this.loading = true;
      try {
        await categoriaService.createCategoria(categoria);
        await this.fetchCategorias();
      } catch (error) {
        console.error('Erro ao criar categoria:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async updateCategoria(id, categoria) {
      this.loading = true;
      try {
        await categoriaService.updateCategoria(id, categoria);
        await this.fetchCategorias();
      } catch (error) {
        console.error('Erro ao atualizar categoria:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async deleteCategoria(id) {
      this.loading = true;
      try {
        await categoriaService.deleteCategoria(id);
        await this.fetchCategorias();
      } catch (error) {
        console.error('Erro ao excluir categoria:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    }
  }
});