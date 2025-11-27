<template>
  <q-layout view="hHh lpR fFf">
    
    <q-header elevated class="bg-transparent" style="color: white;">
      
      <div class="row items-center q-px-md q-py-sm" style="background-color: #3f4d1f;">
        <div class="text-h4 q-mr-md" style="font-family: 'Times New Roman', serif;">
          ChefLink
        </div>
        <div style="border-left: 1px solid #aebf8e; height: 25px; margin-right: 15px;"></div>
        <div class="text-subtitle1" style="font-family: 'Times New Roman', serif; font-style: italic; opacity: 0.9;">
          Conectando receitas e ingredientes
        </div>
      </div>

      <div class="row items-center q-px-md q-py-xs" style="background-color: #72803a;">
        <div class="q-gutter-x-sm row no-wrap">
          
          <q-btn 
            unelevated
            no-caps
            :color="isAtivo('/dashboard') ? 'white' : 'grey-3'" 
            text-color="black" 
            label="Dashboard" 
            to="/dashboard"
            class="btn-menu"
          />

          <q-btn 
            unelevated
            no-caps
            :color="isAtivo('/receitas') ? 'white' : 'grey-3'" 
            text-color="black" 
            label="Receitas" 
            to="/receitas"
            class="btn-menu"
          />

          <q-btn 
            unelevated
            no-caps
            :color="isAtivo('/ingredientes') ? 'white' : 'grey-3'" 
            text-color="black" 
            label="Ingredientes" 
            to="/ingredientes" 
            class="btn-menu"
          />

          <q-btn 
            unelevated
            no-caps
            :color="isAtivo('/fornecedores') ? 'white' : 'grey-3'"  
            text-color="black" 
            label="Fornecedores" 
            to="/fornecedores"
            class="btn-menu"
          />

          <q-btn 
            unelevated
            no-caps
            :color="isAtivo('/categorias') ? 'white' : 'grey-3'"  
            text-color="black" 
            label="Categorias" 
            to="/categorias"
            class="btn-menu"
          />

          <q-btn 
            unelevated
            no-caps
            :color="isAtivo('/usuarios') ? 'white' : 'grey-3'"  
            text-color="black" 
            label="Usuários" 
            to="/usuarios"
            class="btn-menu"
          />

        </div>

        <q-space />

      </div>

    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script>
import { defineComponent } from 'vue'
import { useRoute } from 'vue-router' 

export default defineComponent({
  name: 'MainLayout',

  setup() {
    const route = useRoute(); 

    function isAtivo(caminho) {
      return route.path.startsWith(caminho);
    }

    return {
      isAtivo
    }
  }
})
</script>

<style scoped>
.btn-menu {
  border-radius: 4px;
  font-size: 14px;
  padding: 4px 16px;
  min-width: 100px;
}
</style>