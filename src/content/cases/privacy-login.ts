import type { Locale } from "@/i18n/config";

/**
 * Conteúdo do case da Privacy (Figma "Privacy", nó 476:1756), em PT-BR e EN.
 * Texto com **negrito** vira <strong> (ver RichText). Imagens em /public/images/work/privacy.
 */

export const privacyFolder = "/images/work/privacy";

type Image = { src: string; width: number; height: number; alt: string };
type Bullet = { lead: string; text: string };

export type PrivacyCaseContent = {
  labels: {
    tldr: string;
    summary: string;
    team: string;
    timeline: string;
    platform: string;
    compareLabel: string;
    compareBefore: string;
    compareAfter: string;
    enlarge: string;
    /** Botão de ampliar dos fluxos (nome acessível e dica). */
    enlargeFlow: string;
    enlargeSheet: string;
    zoomIn: string;
    zoomOut: string;
    close: string;
    dragHint: string;
    pauseVideo: string;
    playVideo: string;
    enlargeVideo: string;
  };
  tldr: { label: string; text: string }[];
  metrics: { value: string; label: string }[];
  cover: Image;
  summary: string[];
  team: { role: string; name: string }[];
  timeline: string;
  platform: string;
  problem: { eyebrow: string; title: string; paragraphs: string[]; impactIntro: string; impacts: string[] };
  comparison: { caption: string; before: Image; after: Image };
  process: { eyebrow: string; title: string; steps: string[] };
  flows: {
    eyebrow: string;
    title: string;
    intro: string;
    mapped: string;
    findingsTitle: string;
    findings: string[];
    /** Prancha do fluxo de conta bloqueada com as anotações OAES (Figma, exportada a 0,5×). */
    diagram: Image;
  };
  oaes: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    /** Ordem do Figma: Observação, Alerta, Erro, Sugestão (grade 2×2). */
    types: { kind: "observation" | "alert" | "error" | "suggestion"; title: string; text: string }[];
  };
  /** `sheet`: planilha do raio-x no Google Sheets (incorporada), com título para leitores de tela. */
  xray: { eyebrow: string; title: string; paragraphs: string[]; sheet: { src: string; title: string } };
  priority: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    matrix: {
      title: string;
      effort: string;
      impact: string;
      legendPriority: { now: string; next: string; later: string };
      legendKind: { new: string; current: string };
      notes: string[];
      label: string;
    };
  };
  investigation: {
    eyebrow: string;
    title: string;
    intro: string;
    findings: { title: string; text: string; bullets: Bullet[]; image: Image }[];
  };
  solution: {
    eyebrow: string;
    title: string;
    intro: string;
    /** Duas lado a lado: tempo de bloqueio e contador de tentativas. */
    highlights: { title: string; text: string; image: Image }[];
    invalidFlow: { title: string; text: string; image: Image };
    emails: { title: string; paragraphs: [string, string]; images: [Image, Image] };
    unlock: {
      title: string;
      text: string;
      reset: { title: string; text: string };
      edgeCases: { intro: string; items: Bullet[] };
      flows: { caption: string; image: Image }[];
    };
  };
  /** Capa do topo (Figma: logo da Privacy sobre bege, 1312 × 738): vídeo do logo animado, com a imagem como capa. */
  hero: Image & { video: string };
  adjusted: {
    eyebrow: string;
    title: string;
    intro: string;
    tabsLabel: string;
    /** `viewport`: altura do painel com rolagem no Figma (o fluxo pode ser mais alto e rola na vertical). */
    tabs: { label: string; image: Image; viewport: number }[];
  };
  /** Resultados (Figma "11"): métrica, rótulo e explicação (com **negrito**). */
  results: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { value: string; label: string; text: string }[];
  };
  /** Rebranding (Figma "13"): duas telas desktop com legenda e a capa com os celulares. */
  rebranding: {
    eyebrow: string;
    title: string;
    intro: string;
    screens: { caption: string; image: Image }[];
    cover: Image;
  };
  /** Reflexões finais e "O que eu faria diferente" (Figma "12"). */
  reflections: {
    title: string;
    paragraphs: string[];
    differentTitle: string;
    different: { title: string; text: string }[];
  };
};

const screenshot = (file: string, alt: string, width = 3004, height = 1504): Image => ({
  src: `${privacyFolder}/${file}`,
  width,
  height,
  alt,
});

const solutionImage = (file: string, width: number, height: number, alt: string): Image => ({
  src: `${privacyFolder}/solution/${file}`,
  width,
  height,
  alt,
});

const adjustedFlow = (file: string, width: number, height: number, alt: string): Image => ({
  src: `${privacyFolder}/adjusted-flows/pt-${file}`,
  width,
  height,
  alt,
});

const rebrandingImage = (file: string, width: number, height: number, alt: string): Image => ({
  src: `${privacyFolder}/rebranding/${file}`,
  width,
  height,
  alt,
});

/**
 * Planilha do raio-x (Google Sheets, compartilhada por link): visualização HTML somente leitura com só a aba
 * do idioma (`single=true`; 0 = Onboarding, 1001 = Onboarding (EN)), letras e números de linha/coluna e sem o
 * título do arquivo. Rola nas duas direções.
 */
const xraySheet = (gid: number) =>
  `https://docs.google.com/spreadsheets/d/1A2neDGoEV83z-0leLcGZrniiRvx0gNDcIBsS0RhXPU8/htmlview?gid=${gid}&single=true&headers=true&chrome=false`;

const pt: PrivacyCaseContent = {
  labels: {
    tldr: "TL;DR",
    summary: "Resumo",
    team: "Equipe",
    timeline: "Timeline",
    platform: "Plataforma",
    compareLabel: "Comparação entre a tela de login antiga e a nova tela de login da Privacy",
    compareBefore: "Versão anterior",
    compareAfter: "Nova versão",
    enlarge: "(ampliar imagem)",
    enlargeFlow: "Ampliar fluxo",
    enlargeSheet: "Ampliar planilha",
    zoomIn: "Aumentar zoom",
    zoomOut: "Diminuir zoom",
    close: "Fechar",
    dragHint: "Arraste ou role para navegar pelo fluxo →",
    pauseVideo: "Pausar vídeo",
    playVideo: "Reproduzir vídeo",
    enlargeVideo: "(ampliar vídeo)",
  },
  tldr: [
    {
      label: "Contexto",
      text: "Startup brasileira dona de uma rede social para criadores de conteúdo. A Privacy, como a rede se chama, movimenta milhões por dia e tem 25 milhões de usuários no mundo. É a maior da América Latina e a segunda maior do mundo, atrás apenas do OnlyFans.",
    },
    {
      label: "Problema",
      text: "Usuários ficavam bloqueados por 4 horas depois da 5ª tentativa de login malsucedida no site, o que gerava tickets no suporte e possível perda de faturamento.",
    },
    {
      label: "Abordagem",
      text: "Avaliação heurística dos 9 fluxos de onboarding com a abordagem OAES (observação, alerta, erro e sugestão), raio-x com a criticidade dos fluxos, priorização das tarefas com uma matriz de impacto × esforço junto com os stakeholders, redesign dos fluxos, criação de 2 fluxos novos e nova UI.",
    },
    {
      label: "Resultado",
      text: "70% menos usuários bloqueados e cerca de R$ 70 mil a mais em vendas por dia, mais de R$ 2 milhões por mês.",
    },
  ],
  metrics: [
    { value: "-70%", label: "usuários bloqueados" },
    { value: "+R$70k", label: "em vendas recuperadas por dia" },
    { value: "R$2M+", label: "por mês" },
  ],
  cover: {
    src: `${privacyFolder}/cover-creators.png`,
    width: 3840,
    height: 2160,
    alt: "Logo laranja da Privacy no centro, cercado por fotos de criadores de conteúdo: viagem, esporte, fotografia, moda e academia.",
  },
  summary: [
    "A Privacy é uma startup e uma plataforma de creator economy nascida em 2020 com a missão de construir a infraestrutura que o mercado do Brasil precisava: pagamentos em moeda nacional e internacional, proteção de conteúdo, ferramentas de crescimento e suporte local.",
    "Com operação na América Latina e principalmente no Brasil, a Privacy conta com 700 mil creators e cerca de 25 milhões de usuários, o que a torna a empresa número 1 do nicho na América Latina e a número 2 do mundo, atrás apenas do OnlyFans.",
    "Neste case, conto um pouco do processo feito nos primeiros 30 dias nos fluxos de onboarding (login, cadastro, redefinição de senha etc.), com foco no fluxo de usuários bloqueados após tentativas de login.",
  ],
  team: [
    { role: "Product Director", name: "Paulo Ricardo" },
    { role: "Founding Product Designer", name: "Lucas Cipriano" },
    { role: "Product Manager (Onboarding)", name: "Mauricio Dorna" },
    { role: "Product Manager (Platform)", name: "Daniel Yada" },
  ],
  timeline: "2025 → primeiros 30 dias",
  platform: "Web (mobile e desktop)",

  problem: {
    eyebrow: "Principal problema",
    title: "5 senhas erradas,\n4 horas fora da plataforma",
    paragraphs: [
      "Por decisão de segurança tomada pelo time de desenvolvimento, quem errava a senha **5 vezes** tinha o acesso bloqueado por **4 horas**. Durante as tentativas, o usuário não sabia quantas chances ainda tinha.\nDepois do bloqueio, não havia nenhum caminho para recuperar o acesso.",
      "A única saída era abrir um ticket no suporte, que não conseguia garantir atendimento dentro dessas **4 horas**. Na prática, o usuário só podia esperar.",
      "**O desafio:** manter a proteção contra acessos indevidos sem tirar da plataforma quem só esqueceu a senha.",
    ],
    impactIntro: "Esse bloqueio afetava diretamente:",
    impacts: [
      "Mais tickets no suporte: **1.500 usuários bloqueados por dia**",
      "Usuário fora da plataforma por **4 horas**",
      "Receita perdida: cada usuário bloqueado deixava de gastar na plataforma durante esse período",
    ],
  },
  comparison: {
    caption: "Antes x depois",
    before: {
      src: `${privacyFolder}/login-old.png`,
      width: 2720,
      height: 1768,
      alt: "Tela de login antiga da Privacy, com o aviso “Senha inválida. Após a quinta tentativa o acesso será bloqueado por 4 horas” em vermelho claro.",
    },
    after: {
      src: `${privacyFolder}/login-new.png`,
      width: 2880,
      height: 1768,
      alt: "Nova tela de login da Privacy, com o aviso “Senha ou e-mail inválidos. Você tem mais 4 tentativas antes do bloqueio temporário” e login com Google, X e Apple.",
    },
  },

  process: {
    eyebrow: "Processo",
    title: "Por onde comecei",
    steps: [
      "Análise de todos os fluxos com a abordagem OAES",
      "Raio-x dos fluxos: 53 problemas, 5 críticos",
      "Priorização dos fluxos (impacto × esforço)",
      "Entendendo mais sobre o problema",
      "Solução criada para usuários bloqueados",
    ],
  },

  flows: {
    eyebrow: "Análise dos fluxos",
    title: "Mapeando 9 fluxos que nunca tinham sido documentados",
    intro:
      "Não existia nenhum mapeamento dos fluxos de acesso da Privacy. Por isso, meu primeiro passo foi documentar todos eles, do cadastro à exclusão de conta.",
    mapped:
      "**Fluxos mapeados:** login manual · login via rede social · login com 2FA · cadastro · login sem conta ativada · redefinição de senha · conta bloqueada · exclusão de conta · reativação de conta",
    findingsTitle: "O que o fluxo de conta bloqueada revelou:",
    findings: [
      "Usuário não conseguia desbloquear a conta sozinho, só via suporte",
      "Usuário não sabia quantas tentativas ainda tinha",
      "Contador de tentativas nunca zerava com o tempo",
      "Usuário não recebia nenhum aviso externo (e-mail, SMS) durante as tentativas",
      "A mensagem de erro sumia rápido demais para ser lida",
      "Baixo contraste da mensagem prejudicava a leitura",
    ],
    diagram: {
      src: `${privacyFolder}/boards/locked-account.png`,
      width: 8782,
      height: 2801,
      alt: "Mapa do fluxo de conta bloqueada: login, senha incorreta e as tentativas até o bloqueio, incluindo o login com Google e X, com as telas da Privacy em cada etapa e anotações coloridas da abordagem OAES (alerta, observação, erro e sugestão).",
    },
  },

  oaes: {
    eyebrow: "Abordagem OAES",
    title: "Um método para dar peso\na cada problema",
    paragraphs: [
      "Para analisar os fluxos, criei o **OAES**, um método simples de anotação que classifica a criticidade de cada problema já no início do processo. Assim, as discussões com PMs e stakeholders partem de critérios claros, não de opinião.",
      "Ao todo, fiz 91 anotações nos 9 fluxos: **11 erros**, **18 alertas**, **31 observações** e **31 sugestões**.",
    ],
    types: [
      { kind: "observation", title: "Observação", text: "Comportamentos e ações que acontecem no fluxo" },
      { kind: "alert", title: "Alerta", text: "Pontos dentro dos fluxos que merecem atenção" },
      { kind: "error", title: "Erro", text: "Problemas urgentes, que quebram a experiência" },
      { kind: "suggestion", title: "Sugestão", text: "Melhorias propostas para resolver o que foi encontrado" },
    ],
  },

  xray: {
    eyebrow: "Raio-x dos fluxos",
    title: "9 dos 53 problemas apontavam\npara o bloqueio de conta",
    paragraphs: [
      "Ao montar o raio-x, percebi que muitas das 91 anotações do OAES se repetiam entre os fluxos. Unificando as repetições, cheguei a **53 problemas únicos**. Cada um tinha fluxo, momento, categoria, descrição, solução possível, sugestão de prioridade e status.",
      "Com tudo na mesma tabela, um padrão ficou claro: **9 problemas estavam ligados ao bloqueio de usuários**, mais do que qualquer outro tema.",
      "O raio-x virou a base da priorização com produto e stakeholders. Em vez de começar do zero, a discussão já partia de uma proposta de prioridade feita por mim.",
    ],
    sheet: {
      src: xraySheet(0),
      title: "Planilha “XRay – Fluxos Privacy” no Google Sheets: fluxo, momento, categoria, descrição, possível solução, sugestão de prioridade e status de cada problema",
    },
  },

  priority: {
    eyebrow: "Priorização",
    title: "O bloqueio de conta virou prioridade 1",
    paragraphs: [
      "Apresentei o raio-x ao time de produto e aos stakeholders, e fizemos juntos uma dinâmica de impacto × esforço para decidir por onde começar.",
      "Minha recomendação era clara: priorizar o fluxo de conta bloqueada. Ele concentrava **9 dos 53 problemas**, gerava tickets que o suporte não conseguia resolver a tempo e tirava da plataforma usuários que estavam prontos para gastar.",
    ],
    matrix: {
      title: "Matriz\nEsforço x Impacto",
      effort: "Esforço",
      impact: "Impacto",
      legendPriority: { now: "Now", next: "Next", later: "Later" },
      legendKind: { new: "Fluxos novos", current: "Fluxos atuais" },
      notes: [
        "Conta bloqueada",
        "Login manual",
        "Redefinir senha",
        "Login com CPF",
        "Cadastro",
        "Desbloquear conta",
        "Recuperar conta",
        "Se tornar criador no fluxo de cadastro",
      ],
      label: "Matriz de esforço × impacto com os fluxos priorizados",
    },
  },

  investigation: {
    eyebrow: "Sobre o problema",
    title: "Como os usuários ficavam bloqueados?",
    intro: "Antes de pensar em solução, investiguei como o bloqueio acontecia e o que o usuário via em cada etapa.",
    findings: [
      {
        title: "Feedback pouco claro",
        text: "No primeiro erro de senha, o único feedback era uma mensagem dizendo que, na quinta tentativa, o acesso seria bloqueado.",
        bullets: [
          { lead: "Contador de tentativas:", text: "o usuário não sabia quantas tentativas ainda tinha" },
          { lead: "Usabilidade:", text: "a mensagem tinha contraste abaixo do nível AA, o mínimo aceitável" },
          { lead: "Tempo do aviso:", text: "o aviso sumia rápido demais para ser lido por completo" },
        ],
        image: screenshot(
          "problem-feedback.png",
          "Tela de login antiga da Privacy com e-mail preenchido e o aviso em vermelho claro: “Senha inválida. Após a quinta tentativa o acesso será bloqueado por 4 horas”.",
        ),
      },
      {
        title: "Bloqueado e sem saída",
        text: "Depois do bloqueio, não havia nada a fazer além de esperar 4 horas.",
        bullets: [
          { lead: "Sem desbloqueio:", text: "o usuário não tinha como desbloquear a conta sozinho" },
          {
            lead: "Redefinir a senha não resolvia:",
            text: "mesmo com a senha nova, a mensagem “Usuário bloqueado temporariamente” continuava aparecendo",
          },
        ],
        image: screenshot(
          "problem-no-way-out.png",
          "Tela de login antiga da Privacy com o aviso “Usuário bloqueado temporariamente por tentativas inválidas”, sem nenhuma opção para recuperar o acesso.",
        ),
      },
      {
        title: "O que o usuário não via",
        text: "Alguns problemas aconteciam por trás da tela e deixavam o usuário sem entender o que estava acontecendo.",
        bullets: [
          {
            lead: "Login social enganoso:",
            text: "ao entrar com Google ou X, aparecia “Acesso validado com sucesso”, mas a pessoa voltava para a tela de login",
          },
          { lead: "Nenhum e-mail:", text: "o usuário não recebia aviso de bloqueio, link para redefinir a senha nem contato do suporte" },
          {
            lead: "Contador que nunca zerava:",
            text: "quem errava a senha 1 vez em um dia e 1 vez no outro já acumulava 2 erros",
          },
        ],
        image: screenshot(
          "problem-hidden.png",
          "Tela de login antiga da Privacy depois de entrar com o Google: aparece “Acesso validado com sucesso!”, mas a pessoa continua na tela de login, com os botões do Twitter e do Google.",
          3024,
          1504,
        ),
      },
    ],
  },
  solution: {
    eyebrow: "Solução proposta",
    title: "Como evitar o bloqueio e o que fazer depois dele?",
    intro:
      "Mantive o bloqueio como camada de segurança, mas mudei tudo em volta dele: o usuário passa a ser avisado durante as tentativas, recebe um caminho para trocar a senha antes de ser bloqueado e, se o bloqueio acontecer, espera bem menos.",
    highlights: [
      {
        title: "Bloqueio de 4h para 1h",
        text: "Junto com o time de desenvolvimento, reduzimos o tempo de bloqueio de 4 horas para 1 hora. Depois desse período, o contador de tentativas volta a zero, então erros antigos deixam de se acumular. A proteção contra tentativas indevidas continua, mas o usuário legítimo passa muito menos tempo fora da plataforma.",
        image: solutionImage(
          "block-time.png",
          2720,
          1536,
          "Nova tela de login da Privacy com o aviso “Seu acesso foi temporariamente bloqueado. Enviamos as instruções de reativação para seu e-mail cadastrado. Caso prefira, desbloqueie sua conta”.",
        ),
      },
      {
        title: "Feedback que avisa a tempo",
        text: "Adicionei um contador de tentativas restantes (“Você tem mais 4 tentativas antes do bloqueio temporário”). Assim, o usuário entende o risco antes de ser bloqueado, não depois. Também ajustei o contraste da mensagem para AAA.",
        image: solutionImage(
          "attempts-feedback.png",
          1288,
          724,
          "Nova tela de login da Privacy com o campo de senha destacado e o aviso “Senha inválida. Você tem mais 4 tentativas antes do bloqueio temporário”.",
        ),
      },
    ],
    invalidFlow: {
      title: "Novo fluxo de senha inválida",
      text: "Redesenhei o fluxo tentativa a tentativa. A partir da 2ª tentativa, a mensagem passa a oferecer a redefinição de senha. Na última, o usuário é avisado de que será bloqueado e recebe o caminho para recuperar a conta. O mesmo feedback passou a valer para o login com Google e X, que antes mostravam “Acesso validado com sucesso” e devolviam o usuário para a tela de login sem explicação.",
      image: solutionImage(
        "invalid-flow.png",
        4000,
        1680,
        "Fluxograma das cinco tentativas de login. Acertar a senha em qualquer tentativa leva à home da Privacy. A cada erro aparece uma mensagem com as tentativas restantes; a partir do segundo erro ela traz o link para recuperar a senha, que também é enviado por e-mail, e no último avisa que a conta será bloqueada.",
      ),
    },
    emails: {
      title: "Comunicação externa com usuário",
      paragraphs: [
        "Na 2ª tentativa inválida, enviamos um e-mail com link para redefinir a senha. Não fizemos isso na 1ª porque, nesse momento, o mais provável é um erro de digitação, e um e-mail ali seria ruído. A partir da 2ª, o padrão já indica que o usuário pode ter esquecido a senha.",
        "O e-mail também protege a conta: se não fosse o próprio usuário tentando entrar, ele ficaria sabendo na hora.",
      ],
      images: [
        solutionImage(
          "email-warning.png",
          2731,
          1536,
          "E-mail da Privacy com o assunto “Sua conta está prestes a ser bloqueada”, avisando sobre as tentativas de senha inválidas, com link para redefinir a senha e evitar o bloqueio.",
        ),
        solutionImage(
          "email-blocked.png",
          2731,
          1536,
          "E-mail da Privacy com o assunto “Sua conta foi bloqueada”, explicando o bloqueio por tentativas inválidas, com link para redefinir a senha e desbloquear a conta.",
        ),
      ],
    },
    unlock: {
      title: "Desbloqueando o acesso",
      text: "Em vez de criar um mecanismo novo, decidi usar a redefinição de senha como caminho de desbloqueio. Como esse fluxo já existia, a solução exigiu muito menos esforço do time de desenvolvimento e pôde ser lançada mais rápido. Ela também é segura: o link vai sempre para o e-mail cadastrado, então só o dono da conta consegue usá-lo. Com isso, o usuário não depende mais do suporte nem precisa esperar.",
      reset: {
        title: "Redefinindo senha",
        text: "O e-mail com o link de redefinição é enviado automaticamente logo após o bloqueio. Se o usuário não encontrar esse e-mail ou preferir pedir pela plataforma, ele pode clicar em “Esqueceu sua senha?” ou “Desbloquear conta”, confirmar o e-mail cadastrado e receber o mesmo link.",
      },
      edgeCases: {
        intro: "Também cobri os edge cases:",
        items: [
          { lead: "E-mail não encontrado:", text: "o usuário pode corrigir e tentar de novo" },
          { lead: "Conta não ativada:", text: "o mesmo e-mail redefine a senha e ativa a conta" },
          { lead: "Senha já usada antes:", text: "o usuário precisa criar uma senha nova" },
          { lead: "Confirmação:", text: "após a troca, um e-mail confirma que a conta foi desbloqueada" },
        ],
      },
      flows: [
        {
          caption: "Quando o e-mail chega automaticamente após o bloqueio",
          image: solutionImage(
            "reset-flow.png",
            6029,
            2152,
            "Fluxo de desbloqueio pelo e-mail automático: com a conta bloqueada, o usuário recebe o e-mail, clica no link e digita uma nova senha. Se a senha já foi usada, precisa criar outra; se não, a senha é atualizada, um e-mail confirma o desbloqueio e o usuário volta ao login.",
          ),
        },
        {
          caption: "Quando o usuário pede o desbloqueio pela plataforma",
          image: solutionImage(
            "unlock-flow.png",
            5590,
            2529,
            "Fluxo de desbloqueio pela plataforma: na tela de conta bloqueada, o usuário clica em “Esqueceu sua senha?” ou “Desbloqueie sua conta” e informa o e-mail. Se o e-mail não está cadastrado, pode corrigir e tentar de novo; se está, recebe o e-mail de redefinição, que também ativa a conta quando ela ainda não foi ativada.",
          ),
        },
      ],
    },
  },
  hero: {
    src: `${privacyFolder}/hero.png`,
    width: 1920,
    height: 1080,
    video: "/videos/privacy/Privacy_logo_16x9.webm",
    alt: "Animação do logo da Privacy, com o símbolo laranja de fechadura, sobre fundo bege.",
  },

  adjusted: {
    eyebrow: "Fluxos reajustados",
    title: "Mais 4 fluxos redesenhados para nenhum usuário ficar sem saída",
    intro:
      "Depois de redesenhar o bloqueio, revisei todos os fluxos que levam a ele ou saem dele. Cada um cobre uma situação diferente, mas todos seguem a mesma regra: o usuário sempre sabe o que aconteceu e o que pode fazer em seguida.",
    tabsLabel: "Fluxos reajustados",
    tabs: [
      {
        label: "Conta bloqueada",
        image: adjustedFlow(
          "locked.png",
          3415,
          1053,
          "Fluxo de conta bloqueada: depois de uma senha errada, se for a segunda tentativa o usuário recebe um e-mail de alerta com link para redefinir a senha. Se continuar errando até a quinta tentativa, a conta é bloqueada e ele recebe o e-mail de conta bloqueada, também com o link de redefinição.",
        ),
        viewport: 900,
      },
      {
        label: "Esqueci minha senha",
        image: adjustedFlow(
          "forgot.png",
          2505,
          1200,
          "Fluxo de “Esqueceu sua senha?”: com a conta bloqueada, o usuário clica no link, preenche o e-mail e confirma. Se o e-mail não está cadastrado, pode corrigir e tentar de novo; se está, recebe o e-mail para redefinir a senha, que também ativa a conta quando ela ainda não foi ativada.",
        ),
        viewport: 900,
      },
      {
        label: "Login social bloqueado",
        image: adjustedFlow(
          "social.png",
          2265,
          740,
          "Fluxo de login social com a conta bloqueada: ao tentar entrar com Google ou X, o usuário vê a tela de conta bloqueada, com as opções “Esqueceu sua senha?” e “Desbloqueie sua conta”, e recebe o e-mail de conta bloqueada com o link para redefinir a senha.",
        ),
        viewport: 740,
      },
      {
        label: "Link expirado",
        image: adjustedFlow(
          "expired.png",
          3355,
          930,
          "Fluxo de link expirado: o usuário clica no link do e-mail de conta bloqueada. Se o link expirou, pode pedir um novo e-mail; se não, redefine a senha. Se a senha já foi usada antes, precisa criar outra; se não, a senha é atualizada, um e-mail confirma o desbloqueio e ele volta ao login.",
        ),
        viewport: 900,
      },
    ],
  },

  results: {
    eyebrow: "Resultados",
    title: "70% menos bloqueios e até R$ 2,1 milhões a mais por mês",
    intro:
      "Comparei dezembro, ainda com o login antigo, com fevereiro, o primeiro mês completo depois dos ajustes, que foram lançados ao longo de janeiro.",
    items: [
      {
        value: "-70%",
        label: "Usuários bloqueados por dia",
        text: "Antes, cerca de **1.500** usuários eram bloqueados por dia.\nDepois das mudanças, esse número caiu para **450**.",
      },
      {
        value: "R$ 60 - 70 mil",
        label: "A mais por dia em faturamento",
        text: "Com menos bloqueios e um caminho para desbloquear a conta na hora, os usuários passaram menos tempo fora da plataforma. Isso equivale a **R$ 1,8–2,1 milhões a mais por mês**.",
      },
      {
        value: "-75%",
        label: "Tempo de bloqueio",
        text: "O bloqueio caiu de 4 horas para 1 hora. E, com o fluxo de desbloqueio,\no usuário não precisa mais esperar: ele recupera o acesso sozinho, sem depender do suporte.",
      },
    ],
  },

  rebranding: {
    eyebrow: "Rebranding",
    title: "Levando os novos fluxos para a nova marca",
    intro:
      "A Privacy anunciou sua nova identidade visual e o reposicionamento em 17 de julho de 2025, e oficializou o rebranding em 3 de agosto. Meu papel inicial foi aplicar a nova marca nos fluxos de acesso que eu tinha redesenhado. Os resultados apresentados acima foram medidos antes do rebranding: o impacto veio da mudança nos fluxos, não do visual.",
    screens: [
      {
        caption: "Novo login",
        image: rebrandingImage(
          "screen-login.png",
          2624,
          1610,
          "Tela de login com a nova marca da Privacy: campos de e-mail ou CPF e senha, “Lembrar da minha senha”, “Esqueceu a senha?”, botão Entrar e login com Google ou X. À direita, o novo símbolo laranja sobre fundo bege com a frase “Monetize, do seu jeito.”",
        ),
      },
      {
        caption: "Componente de feedback mais alinhado ao rebranding",
        image: rebrandingImage(
          "screen-feedback.png",
          2621,
          1609,
          "Login com a nova marca mostrando o novo componente de feedback abaixo do botão Entrar: “Senha ou e-mail inválidos. Você tem mais 4 tentativas antes do bloqueio temporário.”, com uma barra vermelha de tempo e botão para fechar.",
        ),
      },
    ],
    cover: rebrandingImage(
      "rebranding-mobile.png",
      2624,
      1476,
      "Três celulares com o login da nova marca no mobile, cada um com um feedback: senha incorreta com o número de tentativas restantes (vermelho), e-mail de confirmação de conta enviado (amarelo) e e-mail de redefinição enviado com sucesso (verde).",
    ),
  },

  reflections: {
    title: "Reflexões finais",
    paragraphs: [
      "Eu era o primeiro Product Designer da Privacy, e meus primeiros 90 dias precisavam mostrar o valor de design para uma empresa que nunca tinha trabalhado com isso. Numa startup, tempo é receita, então escolhi um problema que unia dor do usuário e impacto direto no faturamento.",
      "O maior aprendizado foi ver como uma mudança aparentemente pequena, em um fluxo crítico, pode mexer no negócio inteiro. O login não era o projeto mais visível, mas era a porta de entrada de toda a receita.",
    ],
    differentTitle: "O que eu faria diferente",
    different: [
      {
        title: "Buscar outras formas de validar",
        text: "Defendi testes de usabilidade com assinantes e criadores várias vezes, mas a empresa não permitia. Compensei com o mapeamento do OAES e os dados de bloqueio, mas sei que, com acesso aos usuários, teríamos encontrado outras dores. Hoje eu buscaria alternativas mais leves, como testes com pessoas de fora da base ou análise de comportamento na própria plataforma.",
      },
      {
        title: "Medir o suporte desde o primeiro dia",
        text: "Acompanhei bloqueios e faturamento, mas não registrei o volume de tickets antes e depois. Era uma das dores que motivaram o projeto, e hoje eu definiria essa métrica junto com o time antes de lançar.",
      },
    ],
  },
};

const en: PrivacyCaseContent = {
  labels: {
    tldr: "TL;DR",
    summary: "Summary",
    team: "Team",
    timeline: "Timeline",
    platform: "Platform",
    compareLabel: "Comparison between Privacy’s old login screen and the new one",
    compareBefore: "Previous version",
    compareAfter: "New version",
    enlarge: "(enlarge image)",
    enlargeFlow: "Enlarge flow",
    enlargeSheet: "Enlarge spreadsheet",
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    close: "Close",
    dragHint: "Drag or scroll to explore the flow →",
    pauseVideo: "Pause video",
    playVideo: "Play video",
    enlargeVideo: "(enlarge video)",
  },
  tldr: [
    {
      label: "Background",
      text: "A Brazilian startup that owns a social network for content creators. Privacy, as the social network is called, generates millions daily and has 25 million users worldwide. It’s the largest in Latin America and the second-largest in the world, trailing only OnlyFans.",
    },
    {
      label: "Problem",
      text: "Users were blocked for 4 hours after their 5th failed login attempt on the website, resulting in support tickets and potential loss of revenue.",
    },
    {
      label: "Approach",
      text: "Heuristic review of the 9 onboarding flows with the OAES approach (observation, alert, error and suggestion), an X-ray ranking how critical each flow was, task prioritization with an impact × effort matrix together with stakeholders, a redesign of the flows, 2 new flows and a new UI.",
    },
    {
      label: "Outcome",
      text: "70% fewer users blocked and around €12K in additional daily sales, more than €330K per month.",
    },
  ],
  metrics: [
    { value: "-70%", label: "blocked users" },
    { value: "+€12K", label: "in daily sales recovered" },
    { value: "€330K+", label: "per month" },
  ],
  cover: {
    ...pt.cover,
    alt: "Privacy’s orange logo in the center, surrounded by photos of content creators: travel, sports, photography, fashion and fitness.",
  },
  summary: [
    "Privacy is a startup and creator economy platform founded in 2020 with the mission of building the infrastructure the Brazilian market needed: payments in local and international currency, content protection, growth tools and local support.",
    "Operating across Latin America, mainly in Brazil, Privacy has 700,000 creators and around 25 million users, which makes it the #1 company in its niche in Latin America and #2 in the world, behind only OnlyFans.",
    "In this case study I walk through the work done in my first 30 days on the onboarding flows (login, sign-up, password reset, etc.), focusing on the flow for users locked out after failed login attempts.",
  ],
  team: pt.team,
  timeline: "2025 → first 30 days",
  platform: "Web (mobile and desktop)",

  problem: {
    eyebrow: "Main problem",
    title: "5 wrong passwords,\n4 hours locked out",
    paragraphs: [
      "Following a security decision by the development team, anyone who got the password wrong **5 times** had their access blocked for **4 hours**. During the attempts, users didn’t know how many tries they had left.\nAfter the block, there was no way to recover access.",
      "The only option was to open a support ticket, and support couldn’t guarantee a response within those **4 hours**. In practice, users could only wait.",
      "**The challenge:** keep the protection against unauthorized access without locking out people who had simply forgotten their password.",
    ],
    impactIntro: "This lockout directly caused:",
    impacts: [
      "More support tickets: Almost **1,500 users locked out per day**",
      "Users kept off the platform for 4 hours",
      "Lost revenue: every locked-out user stopped spending on the platform during that time",
    ],
  },
  comparison: {
    caption: "Before × after",
    before: {
      ...pt.comparison.before,
      // Versão em inglês da captura (textos da interface traduzidos).
      src: `${privacyFolder}/login-old-en.png`,
      alt: "Privacy’s old login screen, with the light red warning “Invalid password. After the fifth attempt, access will be blocked for 4 hours”.",
    },
    after: {
      ...pt.comparison.after,
      src: `${privacyFolder}/login-new-en.png`,
      alt: "Privacy’s new login screen, with the warning “Invalid email or password. You have 4 more attempts before the temporary lockout” and sign-in with Google, X and Apple.",
    },
  },

  process: {
    eyebrow: "Process",
    title: "Where I started",
    steps: [
      "Reviewing every flow with the OAES approach",
      "Flow X-ray: 53 problems, 5 critical",
      "Prioritizing the flows (impact × effort)",
      "Understanding the problem better",
      "The solution for locked-out users",
    ],
  },

  flows: {
    eyebrow: "Flow analysis",
    title: "Mapping 9 flows that had never been documented",
    intro:
      "There was no map of Privacy’s access flows. So my first step was to document all of them, from sign-up to account deletion.",
    mapped:
      "**Flows mapped:** manual login · social login · 2FA login · sign-up · login without an activated account · password reset · locked account · account deletion · account reactivation",
    findingsTitle: "What the locked-account flow revealed:",
    findings: [
      "Users couldn’t unlock their account on their own, only through support",
      "Users didn’t know how many attempts they had left",
      "The attempt counter never reset over time",
      "Users got no external notice (email, SMS) during the attempts",
      "The error message disappeared too quickly to be read",
      "The message’s low contrast made it hard to read",
    ],
    diagram: {
      ...pt.flows.diagram,
      src: `${privacyFolder}/boards/en-locked-account.png`,
      alt: "Map of the locked-account flow: login, wrong password and the attempts up to the lockout, including Google and X sign-in, with Privacy’s screens at each step and color-coded OAES annotations (alert, observation, error and suggestion).",
    },
  },

  oaes: {
    eyebrow: "OAES approach",
    title: "A method to weigh\neach problem",
    paragraphs: [
      "To analyze the flows I created **OAES**, a simple annotation method that rates how critical each problem is right at the start of the process. That way, discussions with PMs and stakeholders start from clear criteria, not opinions.",
      "In total I made 91 annotations across the 9 flows: **11 errors**, **18 alerts**, **31 observations** and **31 suggestions**.",
    ],
    types: [
      { kind: "observation", title: "Observation", text: "Behaviors and actions that happen in the flow" },
      { kind: "alert", title: "Alert", text: "Points in the flows that deserve attention" },
      { kind: "error", title: "Error", text: "Urgent problems that break the experience" },
      { kind: "suggestion", title: "Suggestion", text: "Improvements proposed to fix what was found" },
    ],
  },

  xray: {
    eyebrow: "Flow X-ray",
    title: "9 of the 53 problems pointed\nto account lockout",
    paragraphs: [
      "While building the X-ray, I noticed that many of the 91 OAES annotations repeated across flows. After merging the repeats, I ended up with **53 unique problems**. Each one had a flow, moment, category, description, possible solution, suggested priority and status.",
      "With everything in one table, a pattern became clear: **9 problems were tied to users being locked out**, more than any other theme.",
      "The X-ray became the basis for prioritizing with product and stakeholders. Instead of starting from scratch, the discussion began with a priority proposal I had prepared.",
    ],
    sheet: {
      src: xraySheet(1001),
      title: "“XRay – Fluxos Privacy” spreadsheet in Google Sheets: flow, moment, category, description, possible solution, suggested priority and status for each problem",
    },
  },

  priority: {
    eyebrow: "Prioritization",
    title: "Account lockout became priority #1",
    paragraphs: [
      "I presented the X-ray to the product team and stakeholders, and we ran an impact × effort exercise together to decide where to start.",
      "My recommendation was clear: prioritize the locked-account flow. It concentrated **9 of the 53 problems**, generated tickets support couldn’t resolve in time and pushed users who were ready to spend off the platform.",
    ],
    matrix: {
      title: "Matrix\nEffort x Impact",
      effort: "Effort",
      impact: "Impact",
      legendPriority: { now: "Now", next: "Next", later: "Later" },
      legendKind: { new: "New flows", current: "Current flows" },
      notes: [
        "Locked account",
        "Manual login",
        "Reset password",
        "Login with CPF",
        "Sign-up",
        "Unlock account",
        "Recover account",
        "Become a creator in the sign-up flow",
      ],
      label: "Effort × impact matrix with the prioritized flows",
    },
  },

  investigation: {
    eyebrow: "About the problem",
    title: "How were users getting locked out?",
    intro: "Before thinking about solutions, I looked into how the lockout happened and what users saw at each step.",
    findings: [
      {
        title: "Unclear feedback",
        text: "After the first wrong password, the only feedback was a message saying access would be blocked on the fifth attempt.",
        bullets: [
          { lead: "Attempt counter:", text: "users didn’t know how many attempts they had left" },
          { lead: "Usability:", text: "the message’s contrast was below AA, the minimum acceptable level" },
          { lead: "Message timeout:", text: "the warning disappeared too quickly to be read in full" },
        ],
        image: {
          ...pt.investigation.findings[0].image,
          alt: "Privacy’s old login screen with the email filled in and the light red warning: “Invalid password. After the fifth attempt access will be blocked for 4 hours”.",
        },
      },
      {
        title: "Locked out with no way back",
        text: "After the block, there was nothing to do but wait 4 hours.",
        bullets: [
          { lead: "No self-unlock:", text: "users had no way to unlock their account on their own" },
          {
            lead: "Resetting the password didn’t help:",
            text: "even with a new password, the message “User temporarily blocked” kept showing",
          },
        ],
        image: {
          ...pt.investigation.findings[1].image,
          alt: "Privacy’s old login screen with the warning “User temporarily blocked due to invalid attempts”, with no option to recover access.",
        },
      },
      {
        title: "What users couldn’t see",
        text: "Some problems happened behind the screen and left users without understanding what was going on.",
        bullets: [
          {
            lead: "Misleading social login:",
            text: "when signing in with Google or X, “Access validated successfully” appeared, but users were sent back to the login screen",
          },
          { lead: "No email:", text: "users got no lockout notice, no password reset link and no support contact" },
          {
            lead: "A counter that never reset:",
            text: "getting the password wrong once one day and once the next already added up to 2 errors",
          },
        ],
        image: {
          ...pt.investigation.findings[2].image,
          alt: "Privacy’s old login screen after signing in with Google: “Access validated successfully!” appears, but the person stays on the login screen, with the Twitter and Google buttons.",
        },
      },
    ],
  },
  solution: {
    eyebrow: "Proposed solution",
    title: "How to prevent the lockout, and what to do after it?",
    intro:
      "I kept the lockout as a security layer but changed everything around it: users are now warned during their attempts, get a way to change their password before being locked out and, if the lockout happens, wait much less.",
    highlights: [
      {
        title: "Lockout cut from 4h to 1h",
        text: "Together with the development team, we cut the lockout time from 4 hours to 1 hour. After that period, the attempt counter resets to zero, so old errors no longer add up. Protection against unauthorized attempts remains, but legitimate users spend much less time locked out of the platform.",
        image: {
          ...pt.solution.highlights[0].image,
          alt: "Privacy’s new login screen with the warning “Your access has been temporarily blocked. We sent reactivation instructions to your registered email. If you prefer, unlock your account”.",
        },
      },
      {
        title: "Feedback that warns in time",
        text: "I added a remaining-attempts counter (“You have 4 more attempts before the temporary lockout”). That way, users understand the risk before being locked out, not after. I also raised the message’s contrast to AAA.",
        image: {
          ...pt.solution.highlights[1].image,
          alt: "Privacy’s new login screen with the password field highlighted and the warning “Invalid password. You have 4 more attempts before the temporary lockout”.",
        },
      },
    ],
    invalidFlow: {
      title: "New invalid password flow",
      text: "I redesigned the flow attempt by attempt. From the 2nd attempt on, the message offers a password reset. On the last one, users are warned they’ll be locked out and get a way to recover their account. The same feedback now applies to Google and X sign-in, which used to show “Access validated successfully” and send users back to the login screen with no explanation.",
      image: {
        ...pt.solution.invalidFlow.image,
        src: `${privacyFolder}/solution/invalid-flow-en.png`,
        alt: "Flowchart of the five login attempts. Entering the right password on any attempt leads to Privacy’s home. Each error shows a message with the remaining attempts; from the second error on it includes a link to recover the password, which is also sent by email, and on the last one it warns that the account will be locked.",
      },
    },
    emails: {
      title: "Reaching users outside the platform",
      paragraphs: [
        "On the 2nd invalid attempt, we send an email with a password reset link. We didn’t do it on the 1st because, at that point, a typo is the most likely cause, and an email would be noise. From the 2nd on, the pattern suggests the user may have forgotten their password.",
        "The email also protects the account: if it wasn’t the user trying to sign in, they’d know right away.",
      ],
      images: [
        {
          ...pt.solution.emails.images[0],
          alt: "Privacy email with the subject “Your account is about to be locked”, warning about invalid password attempts, with a link to reset the password and avoid the lockout.",
        },
        {
          ...pt.solution.emails.images[1],
          alt: "Privacy email with the subject “Your account has been locked”, explaining the lockout due to invalid attempts, with a link to reset the password and unlock the account.",
        },
      ],
    },
    unlock: {
      title: "Unlocking access",
      text: "Instead of building a new mechanism, I chose to use the password reset as the way to unlock the account. Since that flow already existed, the solution took much less effort from the development team and could ship faster. It’s also secure: the link always goes to the registered email, so only the account owner can use it. Users no longer depend on support or have to wait.",
      reset: {
        title: "Resetting the password",
        text: "The email with the reset link is sent automatically right after the lockout. If users can’t find it or prefer to ask through the platform, they can click “Forgot your password?” or “Unlock account”, confirm their registered email and get the same link.",
      },
      edgeCases: {
        intro: "I also covered the edge cases:",
        items: [
          { lead: "Email not found:", text: "users can correct it and try again" },
          { lead: "Account not activated:", text: "the same email resets the password and activates the account" },
          { lead: "Previously used password:", text: "users have to create a new one" },
          { lead: "Confirmation:", text: "after the change, an email confirms the account was unlocked" },
        ],
      },
      flows: [
        {
          caption: "When the email arrives automatically after the lockout",
          image: {
            ...pt.solution.unlock.flows[0].image,
            src: `${privacyFolder}/solution/en-reset-flow.png`,
            alt: "Unlock flow through the automatic email: with the account locked, users get the email, click the link and type a new password. If the password was used before, they must create another; if not, the password is updated, an email confirms the unlock and users go back to login.",
          },
        },
        {
          caption: "When users ask to unlock through the platform",
          image: {
            ...pt.solution.unlock.flows[1].image,
            src: `${privacyFolder}/solution/en-unlock-flow.png`,
            alt: "Unlock flow through the platform: on the locked account screen, users click “Forgot your password?” or “Unlock your account” and enter their email. If the email isn’t registered, they can correct it and try again; if it is, they get the reset email, which also activates the account if it hasn’t been activated yet.",
          },
        },
      ],
    },
  },
  hero: { ...pt.hero, alt: "Animation of the Privacy logo, with its orange keyhole symbol, on a beige background." },

  adjusted: {
    eyebrow: "Adjusted flows",
    title: "4 more flows redesigned so no user is left without a way out",
    intro:
      "After redesigning the lockout, I reviewed every flow that leads to it or out of it. Each one covers a different situation, but they all follow the same rule: users always know what happened and what they can do next.",
    tabsLabel: "Adjusted flows",
    tabs: [
      {
        label: "Account locked",
        viewport: pt.adjusted.tabs[0].viewport,
        image: {
          ...pt.adjusted.tabs[0].image,
          src: `${privacyFolder}/adjusted-flows/en-locked.png`,
          alt: "Locked account flow: after a wrong password, on the second attempt users get a warning email with a password reset link. If they keep failing until the fifth attempt, the account is locked and they get the locked account email, also with the reset link.",
        },
      },
      {
        label: "Forgot my password",
        viewport: pt.adjusted.tabs[1].viewport,
        image: {
          ...pt.adjusted.tabs[1].image,
          src: `${privacyFolder}/adjusted-flows/en-forgot.png`,
          alt: "“Forgot your password?” flow: with the account locked, users click the link, enter their email and confirm. If the email isn’t registered, they can correct it and try again; if it is, they get the reset email, which also activates the account if it hasn’t been activated yet.",
        },
      },
      {
        label: "Social login locked",
        viewport: pt.adjusted.tabs[2].viewport,
        image: {
          ...pt.adjusted.tabs[2].image,
          src: `${privacyFolder}/adjusted-flows/en-social.png`,
          alt: "Social login flow with a locked account: when trying to sign in with Google or X, users see the locked account screen, with the “Forgot your password?” and “Unlock your account” options, and get the locked account email with the password reset link.",
        },
      },
      {
        label: "Expired link",
        viewport: pt.adjusted.tabs[3].viewport,
        image: {
          ...pt.adjusted.tabs[3].image,
          src: `${privacyFolder}/adjusted-flows/en-expired.png`,
          alt: "Expired link flow: users click the link in the locked account email. If the link has expired, they can request a new email; if not, they reset the password. If the password was used before, they must create another; if not, the password is updated, an email confirms the unlock and they go back to login.",
        },
      },
    ],
  },

  results: {
    eyebrow: "Results",
    title: "70% fewer lockouts and up to €350K more per month",
    intro:
      "I compared December, still with the old login, with February, the first full month after the changes, which were released throughout January.",
    items: [
      {
        value: "-70%",
        label: "Users locked out per day",
        text: "Before, around **1,500** users were locked out every day.\nAfter the changes, that number dropped to **450**.",
      },
      {
        value: "€10–12K",
        label: "More revenue per day",
        text: "With fewer lockouts and a way to unlock the account right away, users spent less time away from the platform. That adds up to **€300–350K more per month**.",
      },
      {
        value: "-75%",
        label: "Lockout time",
        text: "The lockout went from 4 hours to 1 hour. And with the unlock flow,\nusers no longer have to wait: they get their access back on their own, without contacting support.",
      },
    ],
  },

  rebranding: {
    eyebrow: "Rebranding",
    title: "Bringing the new flows to the new brand",
    intro:
      "Privacy announced its new visual identity and repositioning on July 17, 2025, and made the rebrand official on August 3. My first task was applying the new brand to the access flows I had redesigned. The results above were measured before the rebrand: the impact came from the flow changes, not the visuals.",
    screens: [
      {
        caption: "New login",
        image: {
          ...pt.rebranding.screens[0].image,
          src: `${privacyFolder}/rebranding/screen-login-en.png`,
          alt: "Login screen with the new Privacy brand: email or CPF and password fields, “Remember me”, “Forgot password?”, a Sign in button and Google or X login. On the right, the new orange symbol on a beige background with the line “Monetize your way.”.",
        },
      },
      {
        caption: "Feedback component more aligned with the rebrand",
        image: {
          ...pt.rebranding.screens[1].image,
          src: `${privacyFolder}/rebranding/screen-feedback-en.png`,
          alt: "Login with the new brand showing the new feedback component below the Sign in button: “Invalid password or email. You have 4 more attempts before the temporary lockout.”, with a red timer bar and a close button.",
        },
      },
    ],
    cover: {
      ...pt.rebranding.cover,
      src: `${privacyFolder}/rebranding/rebranding-mobile-en.png`,
      alt: "Three phones with the new-brand mobile login, each with a feedback message: wrong password with the remaining attempts (red), account confirmation email sent (yellow) and reset email sent successfully (green).",
    },
  },

  reflections: {
    title: "Final thoughts",
    paragraphs: [
      "I was Privacy’s first Product Designer, and my first 90 days had to show the value of design to a company that had never worked with it. At a startup, time is revenue, so I picked a problem that combined user pain with a direct impact on revenue.",
      "The biggest lesson was seeing how a seemingly small change, in a critical flow, can move the whole business. Login wasn’t the most visible project, but it was the entry point for all the revenue.",
    ],
    differentTitle: "What I’d do differently",
    different: [
      {
        title: "Find other ways to validate",
        text: "I pushed for usability tests with subscribers and creators several times, but the company didn’t allow it. I made up for it with the OAES mapping and the lockout data, but I know that with access to users we would have found other pain points. Today I’d look for lighter alternatives, like tests with people outside the user base or behavior analysis on the platform itself.",
      },
      {
        title: "Measure support from day one",
        text: "I tracked lockouts and revenue, but didn’t record ticket volume before and after. It was one of the pain points behind the project, and today I’d define that metric with the team before launch.",
      },
    ],
  },
};

export const privacyLogin: Record<Locale, PrivacyCaseContent> = { "pt-br": pt, en };
