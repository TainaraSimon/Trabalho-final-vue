const routes = [
  {
    path: '/',
    component: () => import('layouts/LoginLayout.vue'),
    children: [
      { path: '', component: () => import('pages/LoginPage.vue') }
    ]
  },

  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '/dashboard', component: () => import('pages/DashboardPage.vue') },
      { path: '/receitas', component: () => import('pages/ReceitaPage.vue') },
      { path: '/ingredientes', component: () => import('pages/IngredientePage.vue') },
      { path: '/fornecedores', component: () => import('pages/FornecedorPage.vue') },
      { path: 'categorias', component: () => import('pages/CategoriaPage.vue') },
      { path: 'usuarios', component: () => import('pages/UsuarioPage.vue') }
    ]
  }
]

export default routes

