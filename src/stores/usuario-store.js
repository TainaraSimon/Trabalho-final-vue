import { defineStore } from 'pinia';
import usuarioService from 'src/services/usuarioService';

export const useUsuarioStore = defineStore('usuario', {
  state: () => ({
    usuarios: [],
    loading: false
  }),

  actions: {
    async fetchUsuarios() {
      this.loading = true;
      try {
        this.usuarios = await usuarioService.getUsuarios();
      } catch (error) {
        console.error('Erro ao buscar usuários:', error);
      } finally {
        this.loading = false;
      }
    },

    async createUsuario(usuario) {
      this.loading = true;
      try {
        await usuarioService.createUsuario(usuario);
        await this.fetchUsuarios();
      } catch (error) {
        console.error('Erro ao criar usuário:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async updateUsuario(id, usuario) {
      this.loading = true;
      try {
        await usuarioService.updateUsuario(id, usuario);
        await this.fetchUsuarios();
      } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async deleteUsuario(id) {
      this.loading = true;
      try {
        await usuarioService.deleteUsuario(id);
        await this.fetchUsuarios();
      } catch (error) {
        console.error('Erro ao excluir usuário:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    }
  }
});