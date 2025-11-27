import { defineStore } from 'pinia';
import fornecedorService from 'src/services/fornecedorService';

export const useFornecedorStore = defineStore('fornecedor', {
  state: () => ({
    fornecedores: [],
    loading: false
  }),

  actions: {
    async fetchFornecedores() {
      this.loading = true;
      try {
        this.fornecedores = await fornecedorService.getFornecedores();
      } catch (error) {
        console.error('Erro ao buscar fornecedores:', error);
      } finally {
        this.loading = false;
      }
    },

    async createFornecedor(fornecedor) {
      this.loading = true;
      try {
        await fornecedorService.createFornecedor(fornecedor);
        await this.fetchFornecedores(); 
      } catch (error) {
        console.error('Erro ao criar fornecedor:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async updateFornecedor(id, fornecedor) {
      this.loading = true;
      try {
        await fornecedorService.updateFornecedor(id, fornecedor);
        await this.fetchFornecedores(); 
      } catch (error) {
        console.error('Erro ao atualizar fornecedor:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async deleteFornecedor(id) {
      this.loading = true;
      try {
        await fornecedorService.deleteFornecedor(id);
        await this.fetchFornecedores(); 
      } catch (error) {
        console.error('Erro ao excluir fornecedor:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    }
  }
});