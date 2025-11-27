<template>
  <q-page class="q-pa-md bg-grey-2">
    
    <div class="text-h5 q-mb-md text-grey-8 text-bold">Visão Geral</div>

    <div class="row q-col-gutter-md q-mb-lg">
      
      <div class="col-12 col-md-3">
        <q-card class="my-card bg-white text-black" flat bordered>
          <q-card-section class="row items-center">
            <div class="col">
              <div class="text-subtitle2 text-grey-7">Total Receitas</div>
              <div class="text-h4 text-green-8 text-bold">{{ totalReceitas }}</div>
            </div>
            <div class="col-auto">
              <q-icon name="menu_book" size="xl" class="text-green-2" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-3">
        <q-card class="my-card bg-white text-black" flat bordered>
          <q-card-section class="row items-center">
            <div class="col">
              <div class="text-subtitle2 text-grey-7">Ingredientes</div>
              <div class="text-h4 text-orange-8 text-bold">{{ totalIngredientes }}</div>
            </div>
            <div class="col-auto">
              <q-icon name="kitchen" size="xl" class="text-orange-2" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-3">
        <q-card class="my-card bg-white text-black" flat bordered>
          <q-card-section class="row items-center">
            <div class="col">
              <div class="text-subtitle2 text-grey-7">Fornecedores</div>
              <div class="text-h4 text-blue-8 text-bold">{{ totalFornecedores }}</div>
            </div>
            <div class="col-auto">
              <q-icon name="local_shipping" size="xl" class="text-blue-2" />
            </div>
          </q-card-section>
        </q-card>
      </div>

      <div class="col-12 col-md-3">
        <q-card class="my-card bg-white text-black" flat bordered>
          <q-card-section class="row items-center">
            <div class="col">
              <div class="text-subtitle2 text-grey-7">Usuários</div>
              <div class="text-h4 text-purple-8 text-bold">{{ totalUsuarios }}</div>
            </div>
            <div class="col-auto">
              <q-icon name="group" size="xl" class="text-purple-2" />
            </div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <div class="row q-col-gutter-md">
      
      <div class="col-12 col-md-6">
        <q-card flat bordered class="q-pa-md">
          <div class="text-subtitle1 q-mb-md text-bold text-grey-8">Receitas por Categoria</div>
          <div v-if="!loading && seriesPizza.length > 0">
            <apexchart 
              type="donut" 
              height="300" 
              :options="opcoesPizza" 
              :series="seriesPizza"
            ></apexchart>
          </div>
          <div v-else class="text-center q-pa-lg text-grey">
            Carregando dados...
          </div>
        </q-card>
      </div>

      <div class="col-12 col-md-6">
        <q-card flat bordered class="q-pa-md">
          <div class="text-subtitle1 q-mb-md text-bold text-grey-8">Comparativo de Cadastros</div>
          <div v-if="!loading">
            <apexchart 
              type="bar" 
              height="300" 
              :options="opcoesBarra" 
              :series="seriesBarra"
            ></apexchart>
          </div>
        </q-card>
      </div>

    </div>

  </q-page>
</template>

<script>
import { defineComponent, ref, onMounted, computed } from 'vue';
import VueApexCharts from 'vue3-apexcharts'; 

import { useReceitaStore } from 'src/stores/receita-store';
import { useIngredienteStore } from 'src/stores/ingrediente-store';
import { useFornecedorStore } from 'src/stores/fornecedor-store';
import { useUsuarioStore } from 'src/stores/usuario-store';
import { useCategoriaStore } from 'src/stores/categoria-store';

export default defineComponent({
  name: 'DashboardPage',
  components: {
    apexchart: VueApexCharts
  },

  setup() {
    const sReceita = useReceitaStore();
    const sIngrediente = useIngredienteStore();
    const sFornecedor = useFornecedorStore();
    const sUsuario = useUsuarioStore();
    const sCategoria = useCategoriaStore();

    const loading = ref(true);
    const seriesPizza = ref([]);
    const opcoesPizza = ref({
      labels: [], 
      colors: ['#4caf50', '#ff9800', '#2196f3', '#9c27b0', '#e91e63'], 
      legend: { position: 'bottom' },
      plotOptions: { pie: { donut: { size: '65%' } } }
    });

    const seriesBarra = ref([]);
    const opcoesBarra = ref({
      chart: { id: 'bar-chart' },
      xaxis: { categories: ['Receitas', 'Ingredientes', 'Fornecedores', 'Usuários'] },
      colors: ['#3f4d1f'], // Verde ChefLink
      plotOptions: { bar: { borderRadius: 4, horizontal: false } }
    });

    async function carregarDados() {
      loading.value = true;
      
      await Promise.all([
        sReceita.fetchReceitas(),
        sIngrediente.fetchTudo(),
        sFornecedor.fetchFornecedores(),
        sUsuario.fetchUsuarios(),
        sCategoria.fetchCategorias() 
      ]);

      const categoriasMap = {}; 

      sCategoria.categorias.forEach(cat => {
        categoriasMap[cat.NOME_CATEGORIA] = 0;
      });

      sReceita.receitas.forEach(receita => {
        const cat = sCategoria.categorias.find(c => c.id == receita.ID_CATEGORIA);
        if (cat) {
          categoriasMap[cat.NOME_CATEGORIA]++;
        } else {
          categoriasMap['Sem Categoria'] = (categoriasMap['Sem Categoria'] || 0) + 1;
        }
      });

      opcoesPizza.value = {
        ...opcoesPizza.value,
        labels: Object.keys(categoriasMap)
      };
      seriesPizza.value = Object.values(categoriasMap); 

      seriesBarra.value = [{
        name: 'Quantidade',
        data: [
          sReceita.receitas.length,
          sIngrediente.ingredientes.length,
          sFornecedor.fornecedores.length,
          sUsuario.usuarios.length
        ]
      }];

      loading.value = false;
    }

    onMounted(() => {
      carregarDados();
    });

    return {
      loading,
      // Totais Simples
      totalReceitas: computed(() => sReceita.receitas.length),
      totalIngredientes: computed(() => sIngrediente.ingredientes.length),
      totalFornecedores: computed(() => sFornecedor.fornecedores.length),
      totalUsuarios: computed(() => sUsuario.usuarios.length),
      
      // Gráficos
      seriesPizza,
      opcoesPizza,
      seriesBarra,
      opcoesBarra
    };
  }
});
</script>

<style scoped>
.my-card {
  transition: transform 0.2s;
}
.my-card:hover {
  transform: translateY(-5px); 
}
</style>