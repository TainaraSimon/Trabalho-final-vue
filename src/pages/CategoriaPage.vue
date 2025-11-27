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
      :rows="categorias"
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
          <q-td key="NOME_CATEGORIA" :props="props">{{ props.row.NOME_CATEGORIA }}</q-td>
          <q-td key="DESCRICAO_CATEGORIA" :props="props">{{ props.row.DESCRICAO_CATEGORIA || '-' }}</q-td>
          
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
          <div class="text-h6">{{ editando ? 'Editar' : 'Nova' }} Categoria</div>
        </q-card-section>

        <q-card-section class="q-pt-md">
          <q-input 
            v-model="form.NOME_CATEGORIA" 
            label="Nome da Categoria *" 
            outlined 
            dense 
            class="q-mb-md" 
          />
          
          <q-input 
            v-model="form.DESCRICAO_CATEGORIA" 
            label="Descrição da Categoria" 
            outlined 
            dense 
            type="textarea"
            rows="3"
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
import { useCategoriaStore } from 'src/stores/categoria-store';
import { useQuasar } from 'quasar';

export default defineComponent({
  name: 'CategoriaPage',

  setup() {
    const store = useCategoriaStore();
    const $q = useQuasar();
    const dialog = ref(false);
    const editando = ref(null);

    const form = ref({
      NOME_CATEGORIA: '',
      DESCRICAO_CATEGORIA: ''
    });

    const colunas = [
      { name: 'id', label: 'Código da categoria', field: 'id', align: 'center', style: 'width: 80px' },
      { name: 'NOME_CATEGORIA', label: 'Nome da categoria', field: 'NOME_CATEGORIA', align: 'left' },
      { name: 'DESCRICAO_CATEGORIA', label: 'Descrição da categoria', field: 'DESCRICAO_CATEGORIA', align: 'left' },
      { name: 'acoes', label: '', field: 'acoes', align: 'center', style: 'width: 100px' }
    ];

    const categorias = computed(() => store.categorias);
    const loading = computed(() => store.loading);

    function abrirDialog(categoria) {
      editando.value = categoria;
      if (categoria) {
        form.value = { ...categoria };
      } else {
        form.value = {
          NOME_CATEGORIA: '',
          DESCRICAO_CATEGORIA: ''
        };
      }
      dialog.value = true;
    }

    async function salvar() {
      try {
        const payload = { ...form.value };
        delete payload.id; 

        if (editando.value) {
          await store.updateCategoria(editando.value.id, payload);
          $q.notify({ type: 'positive', message: 'Categoria atualizada!' });
        } else {
          await store.createCategoria(payload);
          $q.notify({ type: 'positive', message: 'Categoria criada!' });
        }
        dialog.value = false;
        await store.fetchCategorias();
      } catch (error) {
        console.error(error);
        $q.notify({ type: 'negative', message: 'Erro ao salvar.' });
      }
    }

    function confirmarExclusao(categoria) {
      $q.dialog({
        title: 'Confirmar',
        message: `Excluir a categoria "${categoria.NOME_CATEGORIA}"?`,
        cancel: true,
        persistent: true
      }).onOk(async () => {
        try {
          await store.deleteCategoria(categoria.id);
          $q.notify({ type: 'positive', message: 'Excluída com sucesso!' });
        } catch (error) {
          console.error('Erro ao salvar:', error);
          $q.notify({ type: 'negative', message: 'Erro ao excluir.' });
        }
      });
    }

    onMounted(() => {
      store.fetchCategorias();
    });

    return {
      categorias,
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