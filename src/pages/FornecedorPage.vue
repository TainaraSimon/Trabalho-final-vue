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
      :rows="fornecedores"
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
          <q-td key="NOME_FORNECEDOR" :props="props">{{ props.row.NOME_FORNECEDOR }}</q-td>
          <q-td key="CNPJ" :props="props" class="text-center">{{ props.row.CNPJ }}</q-td>
          <q-td key="EMAIL_FORNECEDOR" :props="props">{{ props.row.EMAIL_FORNECEDOR }}</q-td>
          <q-td key="CONTATO_FORNECEDOR" :props="props">{{ props.row.CONTATO_FORNECEDOR }}</q-td>
          <q-td key="ENDERECO" :props="props">{{ props.row.ENDERECO }}</q-td>
          
          <q-td key="acoes" :props="props" class="text-center">
            <q-btn flat dense round icon="edit" size="sm" color="grey-8" @click="abrirDialog(props.row)" />
            <q-btn flat dense round icon="delete" size="sm" color="grey-8" @click="confirmarExclusao(props.row)" />
          </q-td>
        </q-tr>
      </template>
    </q-table>

    <q-dialog v-model="dialog">
      <q-card style="min-width: 500px;">
        <q-card-section class="bg-green-7 text-white">
          <div class="text-h6">{{ editando ? 'Editar' : 'Novo' }} Fornecedor</div>
        </q-card-section>

        <q-card-section class="q-pt-md">
          <q-input v-model="form.NOME_FORNECEDOR" label="Nome do Fornecedor *" outlined dense class="q-mb-md" />
          <q-input v-model="form.CNPJ" label="CNPJ" outlined dense class="q-mb-md" mask="##.###.###/####-##" />
          
          <div class="row q-col-gutter-sm">
            <div class="col-6">
              <q-input v-model="form.EMAIL_FORNECEDOR" label="E-mail" outlined dense class="q-mb-md" />
            </div>
            <div class="col-6">
              <q-input v-model="form.CONTATO_FORNECEDOR" label="Contato (Tel)" outlined dense class="q-mb-md" mask="(##) ####-####" />
            </div>
          </div>
          
          <q-input v-model="form.ENDERECO" label="Endereço" outlined dense />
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
import { useFornecedorStore } from 'src/stores/fornecedor-store';
import { useQuasar } from 'quasar';

export default defineComponent({
  name: 'FornecedorPage',

  setup() {
    const store = useFornecedorStore();
    const $q = useQuasar();
    const dialog = ref(false);
    const editando = ref(null);

    const form = ref({
      NOME_FORNECEDOR: '',
      CNPJ: '',
      EMAIL_FORNECEDOR: '',
      CONTATO_FORNECEDOR: '',
      ENDERECO: ''
    });

    const colunas = [
      { name: 'id', label: 'Código', field: 'id', align: 'center', style: 'width: 80px' },
      { name: 'NOME_FORNECEDOR', label: 'Nome do fornecedor', field: 'NOME_FORNECEDOR', align: 'left' },
      { name: 'CNPJ', label: 'CNPJ', field: 'CNPJ', align: 'center' },
      { name: 'EMAIL_FORNECEDOR', label: 'E-mail', field: 'EMAIL_FORNECEDOR', align: 'left' },
      { name: 'CONTATO_FORNECEDOR', label: 'Contato', field: 'CONTATO_FORNECEDOR', align: 'left' },
      { name: 'ENDERECO', label: 'Endereço', field: 'ENDERECO', align: 'left' },
      { name: 'acoes', label: '', field: 'acoes', align: 'center', style: 'width: 100px' }
    ];

    const fornecedores = computed(() => store.fornecedores);
    const loading = computed(() => store.loading);

    function abrirDialog(fornecedor) {
      editando.value = fornecedor;
      if (fornecedor) {
        form.value = { ...fornecedor };
      } else {
        form.value = {
          NOME_FORNECEDOR: '',
          CNPJ: '',
          EMAIL_FORNECEDOR: '',
          CONTATO_FORNECEDOR: '',
          ENDERECO: ''
        };
      }
      dialog.value = true;
    }

    async function salvar() {
      try {
        const payload = { ...form.value };
        delete payload.id; 

        if (editando.value) {
          const id = editando.value.id;
          await store.updateFornecedor(id, payload);
          $q.notify({ type: 'positive', message: 'Fornecedor atualizado!' });
        } else {
          await store.createFornecedor(payload);
          $q.notify({ type: 'positive', message: 'Fornecedor criado!' });
        }
        dialog.value = false;
        await store.fetchFornecedores(); 
      } catch (error) {
        console.error(error);
        $q.notify({ type: 'negative', message: 'Erro ao salvar.' });
      }
    }

    function confirmarExclusao(fornecedor) {
      $q.dialog({
        title: 'Confirmar',
        message: `Excluir ${fornecedor.NOME_FORNECEDOR}?`,
        cancel: true,
        persistent: true
      }).onOk(async () => {
        try {
          await store.deleteFornecedor(fornecedor.id);
          $q.notify({ type: 'positive', message: 'Excluído com sucesso!' });
        } catch (error) {
            console.error('Erro ao salvar:', error);
          $q.notify({ type: 'negative', message: 'Erro ao excluir.' });
        }
      });
    }

    onMounted(() => {
      store.fetchFornecedores();
    });

    return {
      fornecedores,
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