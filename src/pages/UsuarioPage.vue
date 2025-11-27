<template>
  <q-page class="q-pa-md bg-white">
    
    <div class="row q-mb-none">
      <q-btn
        label="Inserir"
        color="green-7"
        icon="add"
        unelevated
        class="q-px-md q-py-xs"
        style="border-radius: 8px 8px 0 0; margin-bottom: -2px; z-index: 1;"
        @click="abrirDialog(null)"
      />
    </div>

    <q-table
      :rows="usuarios"
      :columns="colunas"
      row-key="id"
      flat
      bordered
      dense
      :loading="loading"
      separator="cell"
      class="tabela-estilo-print"
    >
      <template v-slot:header="props">
        <q-tr :props="props" class="bg-grey-4 text-black text-bold">
          <q-th v-for="col in props.cols" :key="col.name" :props="props">
            {{ col.label }}
          </q-th>
        </q-tr>
      </template>

      <template v-slot:body="props">
        <q-tr :props="props" class="hover-row">
          <q-td key="id" :props="props" class="text-center">{{ props.row.id }}</q-td>
          <q-td key="NOME_USUARIO" :props="props">{{ props.row.NOME_USUARIO }}</q-td>
          <q-td key="EMAIL" :props="props">{{ props.row.EMAIL }}</q-td>
          <q-td key="FUNCAO" :props="props" class="text-center">{{ props.row.FUNCAO }}</q-td>
          
          <q-td key="acoes" :props="props" class="text-center">
            <q-btn flat dense round icon="edit" size="sm" color="grey-8" @click="abrirDialog(props.row)" />
            <q-btn flat dense round icon="delete" size="sm" color="grey-8" @click="confirmarExclusao(props.row)" />
          </q-td>
        </q-tr>
      </template>
    </q-table>

    <q-dialog v-model="dialog">
      <q-card style="min-width: 400px;">
        <q-card-section class="bg-green-7 text-white">
          <div class="text-h6">{{ editando ? 'Editar' : 'Novo' }} Usuário</div>
        </q-card-section>

        <q-card-section class="q-pt-md">
          <q-input v-model="form.NOME_USUARIO" label="Nome do Usuário *" outlined dense class="q-mb-md" />
          <q-input v-model="form.EMAIL" label="E-mail *" type="email" outlined dense class="q-mb-md" />
          
          <q-select
            v-model="form.FUNCAO"
            :options="['Administrador', 'Gerente', 'Operador', 'Estoquista']"
            label="Função *"
            outlined
            dense
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="grey" v-close-popup />
          <q-btn label="Salvar" color="green-7" @click="salvar" />
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script>
import { defineComponent, ref, computed, onMounted } from 'vue';
import { useUsuarioStore } from 'src/stores/usuario-store';
import { useQuasar } from 'quasar';

export default defineComponent({
  name: 'UsuarioPage',

  setup() {
    const store = useUsuarioStore();
    const $q = useQuasar();
    const dialog = ref(false);
    const editando = ref(null);

    const form = ref({
      NOME_USUARIO: '',
      EMAIL: '',
      FUNCAO: ''
    });

    const colunas = [
      { name: 'id', label: 'Código do usuário', field: 'id', align: 'center', style: 'width: 80px' },
      { name: 'NOME_USUARIO', label: 'Nome do usuário', field: 'NOME_USUARIO', align: 'left' },
      { name: 'EMAIL', label: 'E-mail', field: 'EMAIL', align: 'left' },
      { name: 'FUNCAO', label: 'Função', field: 'FUNCAO', align: 'center' },
      { name: 'acoes', label: '', field: 'acoes', align: 'center', style: 'width: 100px' }
    ];

    const usuarios = computed(() => store.usuarios);
    const loading = computed(() => store.loading);

    function abrirDialog(usuario) {
      editando.value = usuario;
      if (usuario) {
        form.value = { ...usuario };
      } else {
        form.value = {
          NOME_USUARIO: '',
          EMAIL: '',
          FUNCAO: ''
        };
      }
      dialog.value = true;
    }

    async function salvar() {
      try {
        const payload = { ...form.value };
        delete payload.id; 

        if (editando.value) {
          await store.updateUsuario(editando.value.id, payload);
          $q.notify({ type: 'positive', message: 'Usuário atualizado!' });
        } else {
          await store.createUsuario(payload);
          $q.notify({ type: 'positive', message: 'Usuário criado!' });
        }
        dialog.value = false;
        await store.fetchUsuarios();
      } catch (error) {
        console.error(error);
        $q.notify({ type: 'negative', message: 'Erro ao salvar.' });
      }
    }

    function confirmarExclusao(usuario) {
      $q.dialog({
        title: 'Confirmar',
        message: `Excluir o usuário "${usuario.NOME_USUARIO}"?`,
        cancel: true,
        persistent: true
      }).onOk(async () => {
        try {
          await store.deleteUsuario(usuario.id);
          $q.notify({ type: 'positive', message: 'Excluído com sucesso!' });
        } catch (error) {
          console.error('Erro ao salvar:', error);
          $q.notify({ type: 'negative', message: 'Erro ao excluir.' });
        }
      });
    }

    onMounted(() => {
      store.fetchUsuarios();
    });

    return {
      usuarios,
      loading,
      colunas,
      dialog,
      form,
      editando,
      abrirDialog,
      salvar,
      confirmarExclusao
    };
  }
});
</script>

<style scoped>
.tabela-estilo-print {
  border: 1px solid #ddd;
}
.hover-row:hover {
  background-color: #f1f1f1;
}
</style>