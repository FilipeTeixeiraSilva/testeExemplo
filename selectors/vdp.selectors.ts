export const VDP_SELECTORS = {
  loginPage: {
    container: '#login_button_container',
    userInput: '#user-name', // Novo
    passInput: '#password',  // Novo
    loginBtn: '#login-button' // Novo
  },
  dashboard: {
    title: '.title',
    products: '.inventory_item_name' // Novo seletor
  },
  // Adicione este bloco dentro do VDP_SELECTORS
  pageSections: {
    'Header': '.primary_header',
    'Products': '.inventory_list',
    'Footer': '.footer'
  }
} as const;