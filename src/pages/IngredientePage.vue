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
      :rows="ingredientes"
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
          <q-td key="NOME_INGREDIENTE" :props="props">{{ props.row.NOME_INGREDIENTE }}</q-td>
          <q-td key="UNIDADE_MEDIDA" :props="props" class="text-center">{{ props.row.UNIDADE_MEDIDA }}</q-td>
          <q-td key="DATA_CADASTRO" :props="props" class="text-center">{{ formatarData(props.row.DATA_CADASTRO) }}</q-td>
          
          <q-td key="NOMES_FORNECEDORES" :props="props" class="text-center">
             {{ props.row.NOMES_FORNECEDORES }}
          </q-td>
          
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
          <div class="text-h6">{{ editando ? 'Editar' : 'Novo' }} Ingrediente</div>
        </q-card-section>

        <q-card-section class="q-pt-md">
          <q-input v-model="form.NOME_INGREDIENTE" label="Nome do Ingrediente *" outlined dense class="q-mb-md" />
          <q-select
            v-model="form.UNIDADE_MEDIDA"
            :options="['kg', 'unidade', 'litro', 'maço', 'lata']"
            label="Unidade de Medida *"
            outlined
            dense
            class="q-mb-md"
          />
          <q-input v-model="form.DATA_CADASTRO" label="Data de Cadastro" type="date" outlined dense stack-label />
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
import { useIngredienteStore } from 'src/stores/ingrediente-store';
import { useQuasar, date } from 'quasar';

export default defineComponent({
  name: 'IngredientePage',

  setup() {
    const store = useIngredienteStore();
    const $q = useQuasar();
    const dialog = ref(false);
    const editando = ref(null);

    const form = ref({
      NOME_INGREDIENTE: '',
      UNIDADE_MEDIDA: '',
      DATA_CADASTRO: ''
    });

    const colunas = [
      { name: 'id', label: 'Código do ingrediente', field: 'id', align: 'center', style: 'width: 100px' },
      { name: 'NOME_INGREDIENTE', label: 'Nome do ingrediente', field: 'NOME_INGREDIENTE', align: 'left' },
      { name: 'UNIDADE_MEDIDA', label: 'Unidade de medida', field: 'UNIDADE_MEDIDA', align: 'center' },
      { name: 'DATA_CADASTRO', label: 'Data de cadastro', field: 'DATA_CADASTRO', align: 'center' },
      { name: 'NOMES_FORNECEDORES', label: 'Fornecedor', field: 'NOMES_FORNECEDORES', align: 'center' },
      { name: 'acoes', label: '', field: 'acoes', align: 'center', style: 'width: 100px' }
    ];

    const ingredientes = computed(() => store.ingredientesComFornecedor);
    const loading = computed(() => store.loading);

    function formatarData(dataString) {
      if (!dataString) return '-';
      return date.formatDate(dataString, 'DD/MM/YYYY');
    }

    function abrirDialog(ingrediente) {
      editando.value = ingrediente;
      if (ingrediente) {
        form.value = { ...ingrediente };
      } else {
        form.value = {
          NOME_INGREDIENTE: '',
          UNIDADE_MEDIDA: '',
          DATA_CADASTRO: new Date().toISOString().split('T')[0]
        };
      }
      dialog.value = true;
    }

    async function salvar() {
      try {
        const payload = { ...form.value };
        delete payload.id; 
        delete payload.NOMES_FORNECEDORES;

        if (editando.value) {
          await store.updateIngrediente(editando.value.id, payload);
          $q.notify({ type: 'positive', message: 'Atualizado com sucesso!' });
        } else {
          await store.createIngrediente(payload);
          $q.notify({ type: 'positive', message: 'Criado com sucesso!' });
        }
        dialog.value = false;
        await store.fetchTudo(); 
      } catch (error) {
        console.error(error);
        $q.notify({ type: 'negative', message: 'Erro ao salvar' });
      }
    }

    function confirmarExclusao(ingrediente) {
      $q.dialog({
        title: 'Confirmar',
        message: 'Deseja excluir este ingrediente?',
        cancel: true,
        persistent: true
      }).onOk(async () => {
        try {
          await store.deleteIngrediente(ingrediente.id);
          $q.notify({ type: 'positive', message: 'Excluído com sucesso!' });
          await store.fetchTudo();
        } catch (error) {
            console.error('Erro ao salvar:', error);
          $q.notify({ type: 'negative', message: 'Erro ao excluir' });
        }
      });
    }

    onMounted(() => {
      store.fetchTudo();
    });

    return {
      ingredientes,
      loading,
      colunas,
      dialog,
      form,
      editando,
      abrirDialog,
      salvar,
      confirmarExclusao,
      formatarData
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