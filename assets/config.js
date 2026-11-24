// Conexão com o Supabase da ZOÍ (projeto zoi-agenda, São Paulo, conta zoicaste@gmail.com).
// A chave "anon" é pública por natureza: a segurança está nas regras (RLS) do banco.
window.ZOI_CONFIG = {
  supabaseUrl: 'https://zehijwgdbgrbtrkywqpu.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InplaGlqd2dkYmdyYnRya3l3cXB1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM2NzkwMzMsImV4cCI6MjEwOTI1NTAzM30.FZpIoRSh5S7-dFcO3iNO_S_GnnmxNJXESAwZ89_0Bb4',
  whatsapp: '5527997065496',
  // robô do Google (Apps Script, app da Web): o site chama na hora do agendamento para gerar o Meet e o e-mail
  roboUrl: 'https://script.google.com/macros/s/AKfycbwmLe9g7TyspUujy95pEuhGmzuT9R8X_Amo7MTIZZqiB-g3J5iPgnoOy1WGoJeF3FII/exec'
};
