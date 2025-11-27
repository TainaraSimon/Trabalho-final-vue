<template>
  <q-page class="q-pa-md" style="background-color: #ffffff;"> <div class="row q-mb-none">
      <q-btn
        label="Inserir"
        color="green-7"
        icon="add"
        unelevated
        class="q-px-md q-py-xs"
        style="border-radius: 8px 8px 0 0; margin-bottom: -2px; z-index: 1;"
        @click="abrirDialogReceita(null)"
      />
    </div>

    <q-table
      :rows="receitas"
      :columns="colunasReceitas"
      row-key="id"
      flat
      bordered
      dense
      :loading="loading"
      separator="cell"
      class="tabela-estilo-print q-mb-lg"
    >
      <template v-slot:header="props">
        <q-tr :props="props" class="bg-grey-4 text-black text-bold">
          <q-th v-for="col in props.cols" :key="col.name" :props="props">
            {{ col.label }}
          </q-th>
        </q-tr>
      </template>

      <template v-slot:body="props">
        <q-tr 
          :props="props" 
          @click="selecionarReceita(props.row)"
          class="cursor-pointer"
          :class="isReceitaSelecionada(props.row) ? 'bg-receita-selecionada' : 'bg-white hover-row'"
        >
          <q-td key="id" :props="props" class="text-center">{{ props.row.id }}</q-td>
          <q-td key="NOME_RECEITA" :props="props">{{ props.row.NOME_RECEITA }}</q-td>
          <q-td key="TEMPO_PREPARO" :props="props" class="text-center">{{ props.row.TEMPO_PREPARO }} min</q-td>
          <q-td key="PORCOES" :props="props" class="text-center">{{ props.row.PORCOES }}</q-td>
          <q-td key="ID_CATEGORIA" :props="props" class="text-center">{{ getCategoriaNome(props.row.ID_CATEGORIA) }}</q-td>
          
          <q-td key="MODO_PREPARO" :props="props" class="text-center">
            <q-btn flat dense round icon="visibility" size="sm" color="black" @click.stop="visualizarReceita(props.row)">
              <q-tooltip>Ver Modo de Preparo</q-tooltip>
            </q-btn>
          </q-td>

          <q-td key="acoes" :props="props" class="text-center">
            <q-btn flat dense round icon="edit" size="sm" color="grey-8" @click.stop="abrirDialogReceita(props.row)" />
            <q-btn flat dense round icon="delete" size="sm" color="grey-8" @click.stop="confirmarExclusao(props.row)" />
          </q-td>
        </q-tr>
      </template>
    </q-table>


    <div v-if="receitaSelecionada" class="animate-fade">
      
      <div class="row q-mb-none">
        <q-btn
          label="Inserir"
          color="green-7"
          icon="add"
          unelevated
          class="q-px-md q-py-xs"
          style="border-radius: 8px 8px 0 0; margin-bottom: -2px; z-index: 1;"
          @click="abrirDialogIngrediente(null)"
        />
        <div class="q-ml-md content-center text-subtitle2 text-grey-8 flex flex-center">
          Ingredientes de: <strong>{{ receitaSelecionada.NOME_RECEITA }}</strong>
        </div>
      </div>

      <q-table
        :rows="ingredientesComDetalhes"
        :columns="colunasIngredientes"
        row-key="id"
        flat
        bordered
        dense
        separator="cell"
        class="tabela-estilo-print"
        :loading="loading"
      >
        <template v-slot:header="props">
          <q-tr :props="props" class="bg-grey-4 text-black text-bold">
            <q-th v-for="col in props.cols" :key="col.name" :props="props">
              {{ col.label }}
            </q-th>
          </q-tr>
        </template>

        <template v-slot:body-cell-acoes="props">
          <q-td :props="props" class="text-center">
            <q-btn flat dense round icon="edit" size="sm" color="grey-8" @click="abrirDialogIngrediente(props.row)" />
            <q-btn flat dense round icon="delete" size="sm" color="grey-8" @click="confirmarExclusaoIngrediente(props.row)" />
          </q-td>
        </template>
      </q-table>
    </div>

    <div v-else class="text-center q-mt-xl text-grey-5">
      Selecione uma receita acima para ver os ingredientes
    </div>

    <q-dialog v-model="dialogReceita">
      <q-card style="min-width: 500px;">
        <q-card-section class="bg-green-7 text-white">
          <div class="text-h6">{{ receitaEditando ? 'Editar' : 'Nova' }} Receita</div>
        </q-card-section>

        <q-card-section class="q-pt-md">
          <q-input v-model="formReceita.NOME_RECEITA" label="Nome da Receita *" outlined dense class="q-mb-sm" />
          <div class="row q-col-gutter-sm">
            <div class="col-6">
              <q-input v-model="formReceita.TEMPO_PREPARO" label="Tempo (min)" type="number" outlined dense class="q-mb-sm" />
            </div>
            <div class="col-6">
              <q-input v-model.number="formReceita.PORCOES" label="Porções" type="number" outlined dense class="q-mb-sm" />
            </div>
          </div>
          <q-select
            v-model="formReceita.ID_CATEGORIA"
            :options="opcoesCategoria"
            option-value="id"
            option-label="NOME_CATEGORIA"
            emit-value
            map-options
            label="Categoria *"
            outlined
            dense
            class="q-mb-sm"
          />
          <q-input v-model="formReceita.MODO_PREPARO" label="Modo de Preparo" type="textarea" outlined rows="4" />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="grey" v-close-popup />
          <q-btn label="Salvar" color="green-7" @click="salvarReceita" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="dialogIngrediente">
      <q-card style="min-width: 400px;">
        <q-card-section class="bg-green-7 text-white">
          <div class="text-h6">{{ ingredienteEditando ? 'Editar' : 'Adicionar' }} Ingrediente</div>
        </q-card-section>
        <q-card-section class="q-pt-md">
          <q-select
            v-model="formIngrediente.ID_INGREDIENTE"
            :options="ingredientesDisponiveis"
            option-value="id"
            option-label="NOME_INGREDIENTE"
            emit-value
            map-options
            label="Ingrediente *"
            outlined
            dense
            class="q-mb-md"
          />
          <q-input v-model.number="formIngrediente.QUANTIDADE_INGREDIENTE" label="Quantidade" type="number" outlined dense step="0.01" />
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="grey" v-close-popup />
          <q-btn label="Salvar" color="green-7" @click="salvarIngrediente" />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <q-dialog v-model="dialogVisualizar">
      <q-card style="min-width: 500px;">
        <q-card-section class="bg-grey-2">
          <div class="text-h6">{{ receitaVisualizando?.NOME_RECEITA }}</div>
        </q-card-section>
        <q-card-section>
          <p class="text-body1 q-mt-sm">{{ receitaVisualizando?.MODO_PREPARO }}</p>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Fechar" color="primary" v-close-popup />
        </q-card-actions>
      </q-card>
    </q-dialog>

  </q-page>
</template>

<script>
import { defineComponent, computed, ref, onMounted } from 'vue';
import { useReceitaStore } from 'src/stores/receita-store';
import { useQuasar } from 'quasar';

export default defineComponent({
  name: 'ReceitaPage',

  setup() {
    const store = useReceitaStore();
    const $q = useQuasar();

    const dialogReceita = ref(false);
    const dialogIngrediente = ref(false);
    const dialogVisualizar = ref(false);
    const receitaEditando = ref(null);
    const ingredienteEditando = ref(null);
    const receitaVisualizando = ref(null);

    const formReceita = ref({
      NOME_RECEITA: '',
      MODO_PREPARO: '',
      TEMPO_PREPARO: null,
      PORCOES: null,
      ID_CATEGORIA: null
    });

    const formIngrediente = ref({
      ID_INGREDIENTE: null,
      QUANTIDADE_INGREDIENTE: null
    });

    // CONFIGURAÇÃO DAS COLUNAS
    const colunasReceitas = [
      { name: 'id', label: 'Código', field: 'id', align: 'center', sortable: true, style: 'width: 80px' },
      { name: 'NOME_RECEITA', label: 'Nome da receita', field: 'NOME_RECEITA', align: 'left', sortable: true },
      { name: 'TEMPO_PREPARO', label: 'Tempo de preparo', field: 'TEMPO_PREPARO', align: 'center', style: 'width: 150px' },
      { name: 'PORCOES', label: 'Porções', field: 'PORCOES', align: 'center', style: 'width: 100px' },
      { name: 'ID_CATEGORIA', label: 'Categoria', field: 'ID_CATEGORIA', align: 'center' },
      { name: 'MODO_PREPARO', label: 'Modo de preparo', field: 'MODO_PREPARO', align: 'center', style: 'width: 150px' },
      { name: 'acoes', label: '', field: 'acoes', align: 'center', style: 'width: 100px' }
    ];

    const colunasIngredientes = [
      { name: 'ID_INGREDIENTE', label: 'Código do ingrediente', field: 'ID_INGREDIENTE', align: 'center' },
      { name: 'NOME_INGREDIENTE', label: 'Nome do ingrediente', field: 'nomeIngrediente', align: 'left' },
      { name: 'UNIDADE_MEDIDA', label: 'Unidade de medida', field: 'unidadeMedida', align: 'center' },
      { name: 'QUANTIDADE_INGREDIENTE', label: 'Quantidade', field: 'QUANTIDADE_INGREDIENTE', align: 'center' },
      { name: 'acoes', label: '', field: 'acoes', align: 'center', style: 'width: 100px' }
    ];

    const receitas = computed(() => store.receitas);
    const receitaSelecionada = computed(() => store.receitaSelecionada);
    const loading = computed(() => store.loading);
    const opcoesCategoria = computed(() => store.categorias);
    const ingredientesDisponiveis = computed(() => store.ingredientesDisponiveis);

    const ingredientesComDetalhes = computed(() => {
      return store.ingredientesReceita.map(ing => ({
        ...ing,
        nomeIngrediente: store.getIngredienteNome(ing.ID_INGREDIENTE),
        unidadeMedida: store.getIngredienteUnidade(ing.ID_INGREDIENTE)
      }));
    });

    function isReceitaSelecionada(row) {
      return receitaSelecionada.value && receitaSelecionada.value.id === row.id;
    }

    function selecionarReceita(row) {
      store.setReceitaSelecionada(row);
    }

    function abrirDialogReceita(receita) {
      receitaEditando.value = receita;
      if (receita) {
        formReceita.value = { ...receita };
      } else {
        formReceita.value = {
          NOME_RECEITA: '',
          MODO_PREPARO: '',
          TEMPO_PREPARO: null,
          PORCOES: null,
          ID_CATEGORIA: null
        };
      }
      dialogReceita.value = true;
    }

    async function salvarReceita() {
      try {
        if (receitaEditando.value) {
          await store.updateReceita(receitaEditando.value.id, formReceita.value);
          $q.notify({ type: 'positive', message: 'Receita atualizada!' });
        } else {
          // Criação
          await store.createReceita(formReceita.value);
          $q.notify({ type: 'positive', message: 'Receita criada!' });
        }
        
        dialogReceita.value = false;
        
        await store.fetchReceitas(); 
      } catch (err) {
        console.error('Erro ao salvar receita:', err);
        $q.notify({ type: 'negative', message: 'Erro ao salvar. Verifique os campos.' });
      }
    }

    function confirmarExclusao(receita) {
      $q.dialog({
        title: 'Confirmar Exclusão',
        message: `Tem certeza que deseja apagar a receita "${receita.NOME_RECEITA}"?`,
        cancel: true,
        persistent: true
      }).onOk(async () => {
        try {
          await store.deleteReceita(receita.id);
          
          if (receitaSelecionada.value && receitaSelecionada.value.id === receita.id) {
            store.setReceitaSelecionada(null);
          }

          $q.notify({ type: 'positive', message: 'Receita excluída com sucesso!' });
          
          await store.fetchReceitas();
        } catch (err) {
          console.error('Erro ao excluir:', err);
          $q.notify({ type: 'negative', message: 'Erro ao excluir a receita.' });
        }
      });
    }

    function visualizarReceita(receita) {
      receitaVisualizando.value = receita;
      dialogVisualizar.value = true;
    }

    function abrirDialogIngrediente(ingrediente) {
      ingredienteEditando.value = ingrediente;
      if (ingrediente) {
        formIngrediente.value = {
          ID_INGREDIENTE: ingrediente.ID_INGREDIENTE,
          QUANTIDADE_INGREDIENTE: ingrediente.QUANTIDADE_INGREDIENTE
        };
      } else {
        formIngrediente.value = { ID_INGREDIENTE: null, QUANTIDADE_INGREDIENTE: null };
      }
      dialogIngrediente.value = true;
    }

    async function salvarIngrediente() {
      try {
        const ligacao = {
          ID_RECEITA: receitaSelecionada.value.id,
          ID_INGREDIENTE: formIngrediente.value.ID_INGREDIENTE,
          QUANTIDADE_INGREDIENTE: formIngrediente.value.QUANTIDADE_INGREDIENTE
        };

        if (ingredienteEditando.value) {
          await store.updateIngredienteReceita(ingredienteEditando.value.id, { 
            ...ligacao, 
            id: ingredienteEditando.value.id 
          });
        } else {
          await store.addIngredienteReceita(ligacao);
        }
        
        $q.notify({ type: 'positive', message: 'Ingrediente salvo!' });
        dialogIngrediente.value = false;
        
        await store.fetchIngredientesReceita(receitaSelecionada.value.id);
      } catch (err) {
        console.error('Erro ao salvar ingrediente:', err);
        $q.notify({ type: 'negative', message: 'Erro ao salvar ingrediente' });
      }
    }

    function confirmarExclusaoIngrediente(ingrediente) {
      $q.dialog({
        title: 'Confirmar',
        message: 'Remover este ingrediente da receita?',
        cancel: true,
        persistent: true
      }).onOk(async () => {
        try {
          await store.deleteIngredienteReceita(ingrediente.id);
          $q.notify({ type: 'positive', message: 'Ingrediente removido!' });
          
          await store.fetchIngredientesReceita(receitaSelecionada.value.id);
        } catch (err) {
          console.error('Erro ao excluir ingrediente:', err);
          $q.notify({ type: 'negative', message: 'Erro ao excluir ingrediente.' });
        }
      });
    }

    function getCategoriaNome(id) {
      return store.getCategoriaNome(id);
    }

    onMounted(() => {
      store.fetchReceitas();
      store.fetchCategorias();
      store.fetchIngredientesDisponiveis();
    });

    return {
      receitas,
      receitaSelecionada,
      loading,
      colunasReceitas,
      colunasIngredientes,
      ingredientesComDetalhes,
      dialogReceita,
      dialogIngrediente,
      dialogVisualizar,
      receitaEditando,
      ingredienteEditando,
      receitaVisualizando,
      formReceita,
      formIngrediente,
      opcoesCategoria,
      ingredientesDisponiveis,
      isReceitaSelecionada,
      selecionarReceita,
      abrirDialogReceita,
      salvarReceita,
      confirmarExclusao,
      visualizarReceita,
      abrirDialogIngrediente,
      salvarIngrediente,
      confirmarExclusaoIngrediente,
      getCategoriaNome
    };
  }
});
</script>

<style scoped>
.tabela-estilo-print {
  border: 1px solid #ddd;
}

.bg-receita-selecionada {
  background-color: #a8a878 !important; 
  color: white;
}

.hover-row:hover {
  background-color: #f1f1f1;
}

.q-field--dense .q-field__control {
  height: 40px;
}
</style>