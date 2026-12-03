// Formulários que a Vercel cria sozinha na primeira vez que o link público é
// aberto (ou na primeira resposta), caso ainda não existam no CRM. Depois de
// criados, tudo é editado na aba Formulários do CRM — este arquivo não é lido
// de novo e não sobrescreve nada.
const DEFAULT_FORMS = {
  'pausa-club-lp': {
    title: 'Pausa Club LP',
    description: 'Conte um pouco sobre você. Cada perfil passa por uma curadoria e a equipe responde pelo WhatsApp.',
    layout: 'page',
    final_page: {
      title: 'Recebemos o seu interesse.',
      message: 'Obrigada por chegar até aqui. Vamos conhecer o seu perfil com carinho e retornamos pelo WhatsApp.',
      buttonLabel: '',
      buttonUrl: '',
    },
    fields: [
      { key: 'q1_nome_completo', label: 'Nome completo', type: 'text', required: true },
      { key: 'q2_whatsapp', label: 'WhatsApp', type: 'tel', required: true },
      { key: 'q3_e_mail', label: 'E-mail', type: 'email', required: true },
      { key: 'q4_instagram', label: 'Instagram', type: 'text', required: false },
      { key: 'q5_o_que_te_trouxe_ate_aqui', label: 'O que te trouxe até aqui? Foi convidada ou indicada por alguém?', type: 'textarea', required: false },
    ],
  },
};

module.exports = { DEFAULT_FORMS };
