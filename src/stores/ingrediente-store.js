import { defineStore } from 'pinia';
import ingredienteService from 'src/services/ingredienteService';

export const useIngredienteStore = defineStore('ingrediente', {
  state: () => ({
    ingredientes: [],
    fornecedores: [],
    ligacoes: [], 
    loading: false
  }),

  getters: {
    ingredientesComFornecedor: (state) => {
      if (!state.ingredientes.length) return [];

      return state.ingredientes.map(ing => {
        const links = state.ligacoes.filter(l => l.ID_INGREDIENTE == ing.id);
        
        const nomes = links.map(link => {
          const fornecedor = state.fornecedores.find(f => f.id == link.ID_FORNECEDOR);
          return fornecedor ? fornecedor.NOME_FORNECEDOR : null;
        }).filter(nome => nome !== null); 

        return {
          ...ing,
          NOMES_FORNECEDORES: nomes.length > 0 ? nomes.join(', ') : '-'
        };
      });
    }
  },

  actions: {
    async fetchTudo() {
      this.loading = true;
      try {
        const [ing, forn, lig] = await Promise.all([
          ingredienteService.getIngredientes(),
          ingredienteService.getFornecedores(),
          ingredienteService.getIngredienteFornecedor()
        ]);
        
        this.ingredientes = ing || [];
        this.fornecedores = forn || [];
        this.ligacoes = lig || [];
        
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
      } finally {
        this.loading = false;
      }
    },

    async createIngrediente(ingrediente) {
      this.loading = true;
      try {
        await ingredienteService.createIngrediente(ingrediente);
        await this.fetchTudo();
      } catch (error) {
        console.error('Erro store create:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async updateIngrediente(id, ingrediente) {
      this.loading = true;
      try {
        await ingredienteService.updateIngrediente(id, ingrediente);
        await this.fetchTudo();
      } catch (error) {
        console.error('Erro store update:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async deleteIngrediente(id) {
      this.loading = true;
      try {
        await ingredienteService.deleteIngrediente(id);
        await this.fetchTudo();
      } catch (error) {
        console.error('Erro store delete:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    }
  }
});