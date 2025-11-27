<template>
  <q-page class="flex flex-center bg-green-8">

    <q-card class="q-pa-xl q-px-xl text-center bg-green-10 text-white" style="width: 350px; border-radius: 20px;">
      <!-- Logo -->
      <div class="text-h4 text-weight-bold q-mb-md">
        ChefLink
      </div>

      <q-separator color="green-7" spaced />

      <div class="text-subtitle2 q-mt-md q-mb-lg">
        Entrar
      </div>

      <!-- Formulário -->
      <q-form @submit.prevent="login">
        <q-input
          v-model="usuario"
          filled
          dense
          label="Usuário"
          bg-color="white"
          color="green-10"
          class="q-mb-md"
          clearable
          prepend-inner-icon="person"
        />

        <q-input
          v-model="senha"
          filled
          dense
          label="Senha"
          type="password"
          bg-color="white"
          color="green-10"
          class="q-mb-lg"
          clearable
          prepend-inner-icon="lock"
        />

        <q-btn
          type="submit"
          label="LOGIN"
          color="orange"
          text-color="white"
          rounded
          class="full-width text-weight-bold"
        />
      </q-form>
    </q-card>

  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const usuario = ref('')
const senha = ref('')

const login = () => {
  router.push('/dashboard')
}
</script>
