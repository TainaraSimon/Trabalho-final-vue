<template>
  <div class="fullscreen row items-center justify-center" style="background-color: #72803a;">
    
    <q-card style="width: 350px; border-radius: 8px; background-color: #3f4d1f;" class="shadow-10">
      <q-card-section class="q-pa-lg">
        
        <div class="text-center">
          <div class="text-h3 text-white q-mb-sm" style="font-family: 'Times New Roman', serif;">
            ChefLink
          </div>
          
          <div style="border-bottom: 1px solid #aebf8e; margin: 0 auto 15px auto; width: 100%;"></div>
          
          <div class="text-h6 text-white q-mb-lg" style="font-weight: 400;">
            Entrar
          </div>
        </div>

        <q-form @submit.prevent="handleLogin" class="q-gutter-y-md">
          
          <q-input
            v-model="form.usuario"
            placeholder="Usuário"
            bg-color="grey-3"
            outlined
            dense
            class="input-rounded"
          >
            <template v-slot:prepend>
              <div class="row items-center">
                <q-icon name="person_outline" color="black" size="xs" />
                <div class="vertical-separator"></div>
              </div>
            </template>
          </q-input>

          <q-input
            v-model="form.senha"
            placeholder="Senha"
            type="password"
            bg-color="grey-3"
            outlined
            dense
            class="input-rounded"
          >
            <template v-slot:prepend>
              <div class="row items-center">
                <q-icon name="lock_outline" color="black" size="xs" />
                <div class="vertical-separator"></div>
              </div>
            </template>
          </q-input>

          <q-btn
            label="Login"
            type="submit"
            color="orange-8"
            text-color="white"
            class="full-width q-mt-lg text-bold"
            rounded
            unelevated
            size="lg"
            :loading="loading"
          />
        </q-form>

      </q-card-section>
    </q-card>

  </div>
</template>

<script>
import { defineComponent, ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';
import { useUsuarioStore } from 'src/stores/usuario-store';

export default defineComponent({
  name: 'LoginPage',

  setup() {
    const router = useRouter();
    const $q = useQuasar();
    const store = useUsuarioStore();

    const loading = ref(false);
    const form = ref({
      usuario: '',
      senha: ''
    });

    onMounted(() => {
      store.fetchUsuarios();
    });

    async function handleLogin() {
      loading.value = true;

      setTimeout(() => {
        const usuarioValido = store.usuarios.find(u => 
          u.NOME_USUARIO.toLowerCase() === form.value.usuario.toLowerCase() || 
          u.EMAIL.toLowerCase() === form.value.usuario.toLowerCase()
        );

        if (usuarioValido || form.value.usuario === 'admin') {
          $q.notify({ type: 'positive', message: 'Bem-vindo ao ChefLink!' });
          router.push('/dashboard'); 
        } else {
          $q.notify({ type: 'negative', message: 'Usuário não encontrado.' });
        }
        
        loading.value = false;
      }, 1000);
    }

    return {
      form,
      loading,
      handleLogin
    };
  }
});
</script>

<style scoped>
.input-rounded .q-field__control {
  border-radius: 6px !important;
}

.vertical-separator {
  height: 24px;
  border-right: 1px solid #ccc;
  margin-left: 8px;
  margin-right: 8px;
}
</style>