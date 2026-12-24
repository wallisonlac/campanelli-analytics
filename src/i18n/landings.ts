// Content for the dedicated service landing pages (SEO). One entry per page
// key, with PT and EN versions. Meta titles/descriptions live in pt.json/en.json.
import type { Lang } from "./routes";

export type LandingKey = "svcPowerBI" | "svcAutomation" | "svcFabric" | "svcPremiumFabric";

interface Landing {
  eyebrow: string;
  title: string;
  subtitle: string;
  pains: { title: string; items: string[] };
  solution: { title: string; text: string; items: string[] };
  steps: { title: string; items: { title: string; text: string }[] };
  stack: string[];
  faq: { q: string; a: string }[];
  cta: { title: string; text: string };
  serviceName: string;
}

export const landings: Record<LandingKey, Record<Lang, Landing>> = {
  svcPowerBI: {
    pt: {
      eyebrow: "Migração Excel → Power BI",
      title: "Do Excel ao Power BI, sem perder nenhuma regra de negócio.",
      subtitle:
        "Transformamos planilhas complexas e relatórios manuais em modelos Power BI confiáveis, que se atualizam sozinhos e que qualquer gestor consegue usar.",
      pains: {
        title: "Sinais de que a planilha já não aguenta",
        items: [
          "Fechamento mensal que leva dias de copiar, colar e conferir",
          "Fórmulas que só uma pessoa entende",
          "Números diferentes para o mesmo indicador em áreas diferentes",
          "Arquivos pesados, lentos e com abas escondidas",
          "Nenhuma forma de auditar de onde veio cada valor",
        ],
      },
      solution: {
        title: "Como resolvemos",
        text:
          "Mapeamos cada cálculo da planilha com a sua equipe, documentamos as regras e reconstruímos tudo num modelo em estrela no Power BI, validado linha a linha contra o resultado original.",
        items: [
          "Levantamento e documentação das regras de negócio",
          "Modelo de dados em estrela (fatos e dimensões)",
          "Medidas DAX testadas e documentadas",
          "Atualização automática a partir das fontes",
          "Validação contra os números do Excel antes de entrar em produção",
          "Treinamento da equipe que vai usar os painéis",
        ],
      },
      steps: {
        title: "Como funciona o projeto",
        items: [
          { title: "Escopo", text: "Vemos a planilha e fechamos por escrito o escopo, o prazo e o investimento." },
          { title: "Modelo", text: "Construímos o modelo de dados e as medidas, com as fontes ligadas." },
          { title: "Validação", text: "Comparamos os resultados com o Excel até bater, linha a linha." },
          { title: "Entrega", text: "Publicamos os painéis, documentamos e treinamos a equipe." },
        ],
      },
      stack: ["Power BI", "DAX", "Power Query", "SQL", "Microsoft Fabric", "Excel / VBA"],
      faq: [
        { q: "Quanto tempo leva uma migração?", a: "Depende do tamanho e da complexidade das planilhas. Depois de ver a planilha, enviamos um prazo e um valor fechados." },
        { q: "Precisamos de licenças do Power BI?", a: "Para publicar e compartilhar painéis, sim. Indicamos o licenciamento mais econômico para o seu caso." },
        { q: "E se as regras de negócio não estiverem documentadas?", a: "É o cenário mais comum. Parte do nosso trabalho é descobrir e documentar essas regras com a sua equipe." },
        { q: "Trabalham remotamente?", a: "Sim. Atendemos empresas e órgãos públicos no Brasil, em Portugal e no resto da Europa." },
      ],
      cta: { title: "Quer tirar uma planilha crítica do Excel?", text: "Agende uma conversa gratuita de 30 minutos e nos mostre o seu caso." },
      serviceName: "Migração de Excel para Power BI",
    },
    en: {
      eyebrow: "Excel → Power BI migration",
      title: "From Excel to Power BI, without losing a single business rule.",
      subtitle:
        "We turn complex spreadsheets and manual reports into reliable Power BI models that refresh on their own and that any manager can use.",
      pains: {
        title: "Signs your spreadsheet has hit its limit",
        items: [
          "Month-end close takes days of copying, pasting and checking",
          "Formulas only one person understands",
          "Different numbers for the same KPI in different teams",
          "Heavy, slow files with hidden tabs",
          "No way to audit where each value comes from",
        ],
      },
      solution: {
        title: "How we solve it",
        text:
          "We map every calculation in the spreadsheet with your team, document the rules and rebuild everything as a star-schema Power BI model, validated line by line against the original output.",
        items: [
          "Business rules gathered and documented",
          "Star-schema data model (facts and dimensions)",
          "Tested, documented DAX measures",
          "Automatic refresh from the source systems",
          "Validation against the Excel figures before go-live",
          "Training for the team that will use the dashboards",
        ],
      },
      steps: {
        title: "How the project works",
        items: [
          { title: "Scope", text: "We look at the spreadsheet and agree scope, timeline and budget in writing." },
          { title: "Model", text: "We build the data model and measures, connected to the sources." },
          { title: "Validation", text: "We compare results with Excel until they match, line by line." },
          { title: "Handover", text: "We publish the dashboards, document them and train your team." },
        ],
      },
      stack: ["Power BI", "DAX", "Power Query", "SQL", "Microsoft Fabric", "Excel / VBA"],
      faq: [
        { q: "How long does a migration take?", a: "It depends on the size and complexity of the spreadsheets. Once we have seen the spreadsheet, we send a fixed timeline and price." },
        { q: "Do we need Power BI licences?", a: "To publish and share dashboards, yes. We recommend the most cost-effective licensing for your case." },
        { q: "What if the business rules aren't documented?", a: "That's the most common scenario. Part of our work is uncovering and documenting those rules with your team." },
        { q: "Do you work remotely?", a: "Yes. We work with companies and public bodies in Brazil, Portugal and across Europe." },
      ],
      cta: { title: "Want to move a critical spreadsheet out of Excel?", text: "Book a free 30-minute call and walk us through your case." },
      serviceName: "Excel to Power BI migration",
    },
  },

  svcAutomation: {
    pt: {
      eyebrow: "Automação de relatórios e processos",
      title: "Relatórios que se fazem sozinhos. Equipe livre para decidir.",
      subtitle:
        "Automatizamos extração, conferência, conciliação e envio de relatórios. O que hoje leva horas de trabalho manual passa a rodar sozinho, com menos erro.",
      pains: {
        title: "Onde o trabalho manual custa caro",
        items: [
          "Relatórios montados à mão toda semana ou todo mês",
          "Dados copiados entre sistemas e planilhas",
          "Conferências e conciliações feitas linha a linha",
          "Erros que só aparecem depois de o relatório ser enviado",
          "Hora extra no fechamento",
        ],
      },
      solution: {
        title: "Como resolvemos",
        text:
          "Mapeamos o processo de ponta a ponta, medimos quanto tempo ele custa hoje e escolhemos a automação mais simples que resolve, sem trocar os sistemas que já funcionam.",
        items: [
          "Extração automática de sistemas, bases de dados, APIs e planilhas",
          "Regras de validação e conciliação automáticas",
          "Relatórios e painéis atualizados sem intervenção",
          "Alertas por e-mail ou Teams quando algo sai do padrão",
          "Documentação e passagem para a equipe",
        ],
      },
      steps: {
        title: "Como funciona o projeto",
        items: [
          { title: "Mapeamento", text: "Desenhamos o processo atual e medimos o tempo gasto." },
          { title: "Desenho", text: "Propomos a automação mais enxuta e o ganho esperado." },
          { title: "Construção", text: "Implementamos, testamos com dados reais e ajustamos." },
          { title: "Operação", text: "Colocamos em produção, monitoramos e treinamos a equipe." },
        ],
      },
      stack: ["Python", "SQL", "Power Automate", "Power BI", "Azure", "VBA"],
      faq: [
        { q: "Precisamos trocar de sistema?", a: "Não. Trabalhamos por cima dos sistemas que já existem e ligamos o que estiver separado." },
        { q: "Que tipo de processo dá para automatizar?", a: "Qualquer rotina repetitiva baseada em dados: relatórios, conciliações, fechamentos, extrações e alertas." },
        { q: "Quanto se poupa?", a: "Medimos o tempo do processo atual no diagnóstico e estimamos a economia antes de começar." },
        { q: "Atendem órgãos públicos?", a: "Sim, incluindo contratação pela Lei 14.133 no Brasil. Veja a página de Setor Público." },
      ],
      cta: { title: "Qual relatório consome mais horas da sua equipe?", text: "Conte para nós numa conversa de 30 minutos e estimamos o ganho." },
      serviceName: "Automação de relatórios e processos",
    },
    en: {
      eyebrow: "Report and process automation",
      title: "Reports that build themselves. A team free to decide.",
      subtitle:
        "We automate extraction, checks, reconciliation and report delivery. What takes hours of manual work today runs on its own, with fewer errors.",
      pains: {
        title: "Where manual work gets expensive",
        items: [
          "Reports assembled by hand every week or month",
          "Data copied between systems and spreadsheets",
          "Checks and reconciliations done line by line",
          "Errors that only show up after the report is sent",
          "Overtime at month-end close",
        ],
      },
      solution: {
        title: "How we solve it",
        text:
          "We map the process end to end, measure what it costs today and pick the simplest automation that solves it, without replacing the systems that already work.",
        items: [
          "Automatic extraction from systems, databases, APIs and spreadsheets",
          "Automated validation and reconciliation rules",
          "Reports and dashboards refreshed without manual steps",
          "Email or Teams alerts when something is off",
          "Documentation and handover to your team",
        ],
      },
      steps: {
        title: "How the project works",
        items: [
          { title: "Mapping", text: "We map the current process and measure the time spent." },
          { title: "Design", text: "We propose the leanest automation and the expected gain." },
          { title: "Build", text: "We implement, test with real data and fine-tune." },
          { title: "Run", text: "We go live, monitor and train your team." },
        ],
      },
      stack: ["Python", "SQL", "Power Automate", "Power BI", "Azure", "VBA"],
      faq: [
        { q: "Do we need to replace our systems?", a: "No. We work on top of the systems you already have and connect what is disconnected." },
        { q: "What kind of process can be automated?", a: "Any repetitive, data-based routine: reports, reconciliations, closings, extractions and alerts." },
        { q: "How much can we save?", a: "We measure the current process during the assessment and estimate the savings before we start." },
        { q: "Do you work with public bodies?", a: "Yes, in Brazil and in Europe. See our Public Sector page." },
      ],
      cta: { title: "Which report eats most of your team's hours?", text: "Tell us in a 30-minute call and we'll estimate the gain." },
      serviceName: "Report and process automation",
    },
  },

  svcFabric: {
    pt: {
      eyebrow: "Engenharia de dados · Microsoft Fabric e Azure",
      title: "Uma plataforma de dados moderna, do sistema de origem ao painel.",
      subtitle:
        "Projetamos e construímos pipelines, lakehouses e data warehouses em Microsoft Fabric e Azure, com qualidade, governança e custos sob controle.",
      pains: {
        title: "Quando é hora de modernizar",
        items: [
          "ETL legado (SSIS, scripts, Access) difícil de manter",
          "Dados espalhados em vários sistemas sem uma fonte única",
          "Relatórios lentos e cargas que falham sem aviso",
          "Custos de nuvem que crescem sem controle",
          "Novas áreas que exigem retrabalho em toda a estrutura",
        ],
      },
      solution: {
        title: "Como resolvemos",
        text:
          "Desenhamos a arquitetura (bronze, prata e ouro), construímos os pipelines e entregamos modelos prontos para Power BI, com monitoramento e documentação.",
        items: [
          "Arquitetura lakehouse e data warehouse em Microsoft Fabric ou Azure",
          "Pipelines de ingestão e transformação com PySpark e SQL",
          "Migração de SSIS e cargas on-premises para a nuvem",
          "Qualidade de dados, testes e monitoramento das cargas",
          "Modelos semânticos prontos para Power BI",
          "Controle de capacidade e de custos",
        ],
      },
      steps: {
        title: "Como funciona o projeto",
        items: [
          { title: "Arquitetura", text: "Levantamos fontes e necessidades e desenhamos a plataforma." },
          { title: "Fundação", text: "Montamos ambientes, segurança e os primeiros pipelines." },
          { title: "Expansão", text: "Migramos cargas e domínios de dados por etapas." },
          { title: "Operação", text: "Monitoramos, otimizamos custos e repassamos o conhecimento para a equipe." },
        ],
      },
      stack: ["Microsoft Fabric", "Azure Data Factory", "PySpark", "SQL", "Databricks", "Power BI", "SSIS"],
      faq: [
        { q: "Microsoft Fabric ou Azure?", a: "Depende do volume, da equipe e do que já existe. Recomendamos a opção mais simples e econômica para o seu caso." },
        { q: "Conseguem migrar o nosso SSIS?", a: "Sim. Migramos por etapas, mantendo as cargas atuais funcionando até a nova versão ser validada." },
        { q: "Também atuam como reforço de equipe?", a: "Sim. Atuamos em projetos fechados ou como engenheiros dedicados junto à sua equipe ou consultoria." },
        { q: "Trabalham com empresas na Europa?", a: "Sim. Já entregamos projetos em Fabric e Azure para empresas em Portugal, no Reino Unido e na Suíça." },
      ],
      cta: { title: "Planejando uma migração para a nuvem?", text: "Converse 30 minutos conosco sobre a arquitetura certa para os seus dados." },
      serviceName: "Engenharia de dados com Microsoft Fabric e Azure",
    },
    en: {
      eyebrow: "Data engineering · Microsoft Fabric & Azure",
      title: "A modern data platform, from source system to dashboard.",
      subtitle:
        "We design and build pipelines, lakehouses and data warehouses on Microsoft Fabric and Azure, with quality, governance and costs under control.",
      pains: {
        title: "When it's time to modernise",
        items: [
          "Legacy ETL (SSIS, scripts, Access) that is hard to maintain",
          "Data scattered across systems with no single source of truth",
          "Slow reports and loads that fail silently",
          "Cloud costs growing without control",
          "Every new business area means reworking the whole stack",
        ],
      },
      solution: {
        title: "How we solve it",
        text:
          "We design the architecture (bronze, silver and gold), build the pipelines and deliver Power BI-ready models, with monitoring and documentation.",
        items: [
          "Lakehouse and data warehouse architecture on Microsoft Fabric or Azure",
          "Ingestion and transformation pipelines with PySpark and SQL",
          "Migration of SSIS and on-premises loads to the cloud",
          "Data quality, testing and load monitoring",
          "Power BI-ready semantic models",
          "Capacity and cost control",
        ],
      },
      steps: {
        title: "How the project works",
        items: [
          { title: "Architecture", text: "We map sources and needs and design the platform." },
          { title: "Foundation", text: "We set up environments, security and the first pipelines." },
          { title: "Scale-out", text: "We migrate loads and data domains in stages." },
          { title: "Run", text: "We monitor, optimise costs and transfer knowledge to your team." },
        ],
      },
      stack: ["Microsoft Fabric", "Azure Data Factory", "PySpark", "SQL", "Databricks", "Power BI", "SSIS"],
      faq: [
        { q: "Microsoft Fabric or Azure?", a: "It depends on volume, team and what you already have. We recommend the simplest, most cost-effective option for your case." },
        { q: "Can you migrate our SSIS packages?", a: "Yes. We migrate in stages and keep the current loads running until the new version is validated." },
        { q: "Do you also provide team augmentation?", a: "Yes. We deliver fixed-scope projects or work as dedicated engineers alongside your team or consultancy." },
        { q: "Do you work with companies in Europe?", a: "Yes. We have delivered Fabric and Azure projects for companies in Portugal, the UK and Switzerland." },
      ],
      cta: { title: "Planning a move to the cloud?", text: "Spend 30 minutes with us on the right architecture for your data." },
      serviceName: "Data engineering with Microsoft Fabric and Azure",
    },
  },
  svcPremiumFabric: {
    pt: {
      eyebrow: "Migração Power BI Premium → Microsoft Fabric",
      title: "Seu Power BI Premium vai acabar no fim do contrato. Migre para o Fabric sem parar os relatórios.",
      subtitle:
        "A Microsoft não vende nem renova mais as capacidades Power BI Premium (P SKU). Planejamos e executamos a mudança para capacidade Fabric (F SKU), com o tamanho certo e sem surpresas no custo.",
      pains: {
        title: "O que muda para quem usa Power BI Premium",
        items: [
          "A capacidade P SKU deixa de existir no fim do contrato atual",
          "A migração não é automática, cada workspace precisa ser reatribuído",
          "Sem uma capacidade F SKU pronta, o conteúdo entra em período de carência e depois fica inacessível",
          "Dimensionar a F SKU errada gera throttling ou custo desnecessário",
          "Gateways, permissões e atualizações agendadas precisam ser validados",
        ],
      },
      solution: {
        title: "Como fazemos a migração",
        text:
          "Levantamos o uso real da capacidade atual, definimos a F SKU adequada, movemos os workspaces por etapas e validamos cada relatório antes de desligar o P SKU. Depois mostramos o que o Fabric passa a permitir no mesmo contrato, como lakehouse e engenharia de dados.",
        items: [
          "Inventário de workspaces, modelos, gateways e atualizações",
          "Dimensionamento da F SKU com base no uso medido",
          "Plano de migração por ondas, sem janela de indisponibilidade",
          "Validação de relatórios, permissões e agendamentos",
          "Controle de custo e pausa/escala da capacidade",
          "Roteiro opcional para lakehouse e engenharia de dados no Fabric",
        ],
      },
      steps: {
        title: "Como funciona o projeto",
        items: [
          { title: "Assessment", text: "Medimos o uso atual e mapeamos riscos e dependências." },
          { title: "Plano", text: "Definimos a F SKU, a região e a ordem das ondas de migração." },
          { title: "Migração", text: "Reatribuímos os workspaces e validamos cada relatório." },
          { title: "Otimização", text: "Ajustamos capacidade e custo e só então o P SKU é cancelado." },
        ],
      },
      stack: ["Microsoft Fabric", "Power BI", "Fabric Capacity Metrics", "Azure", "Microsoft 365 admin"],
      faq: [
        { q: "Posso continuar renovando o Power BI Premium?", a: "Não. A Microsoft deixou de vender e renovar as capacidades P SKU. A continuidade é pela capacidade Fabric (F SKU)." },
        { q: "A migração é automática?", a: "Não. É preciso contratar a F SKU no Azure, reatribuir os workspaces e validar. O P SKU também precisa ser cancelado manualmente depois." },
        { q: "Quando devo começar?", a: "Antes do vencimento do contrato. Assessment, arquitetura e testes levam semanas, e deixar para a última hora aumenta o risco." },
        { q: "Vocês já trabalham com Fabric?", a: "Sim. Entregamos projetos de plataforma de dados em Microsoft Fabric e Azure para empresas na Europa." },
      ],
      cta: { title: "Quando vence o seu contrato Premium?", text: "Em 30 minutos avaliamos o seu cenário e o caminho mais seguro para o Fabric." },
      serviceName: "Migração de Power BI Premium para Microsoft Fabric",
    },
    en: {
      eyebrow: "Power BI Premium → Microsoft Fabric migration",
      title: "Your Power BI Premium capacity ends with your contract. Move to Fabric without stopping your reports.",
      subtitle:
        "Microsoft no longer sells or renews Power BI Premium capacities (P SKU). We plan and run the move to Fabric capacity (F SKU), right-sized and with no cost surprises.",
      pains: {
        title: "What changes for Power BI Premium customers",
        items: [
          "Your P SKU capacity ends with your current agreement",
          "Migration is not automatic, every workspace must be reassigned",
          "Without an F SKU in place, content enters a grace period and then becomes inaccessible",
          "A wrongly sized F SKU means throttling or wasted spend",
          "Gateways, permissions and scheduled refreshes must be validated",
        ],
      },
      solution: {
        title: "How we run the migration",
        text:
          "We measure how your current capacity is really used, pick the right F SKU, move workspaces in waves and validate every report before the P SKU is switched off. Then we show what Fabric unlocks in the same contract, such as lakehouse and data engineering.",
        items: [
          "Inventory of workspaces, models, gateways and refreshes",
          "F SKU sizing based on measured usage",
          "Wave-based migration plan with no downtime window",
          "Validation of reports, permissions and schedules",
          "Cost control, pause and scale of capacity",
          "Optional roadmap for lakehouse and data engineering on Fabric",
        ],
      },
      steps: {
        title: "How the project works",
        items: [
          { title: "Assessment", text: "We measure current usage and map risks and dependencies." },
          { title: "Plan", text: "We choose the F SKU, the region and the order of migration waves." },
          { title: "Migration", text: "We reassign workspaces and validate every report." },
          { title: "Optimise", text: "We tune capacity and cost, and only then is the P SKU cancelled." },
        ],
      },
      stack: ["Microsoft Fabric", "Power BI", "Fabric Capacity Metrics", "Azure", "Microsoft 365 admin"],
      faq: [
        { q: "Can I keep renewing Power BI Premium?", a: "No. Microsoft stopped selling and renewing P SKU capacities. Continuity is through Fabric capacity (F SKU)." },
        { q: "Is the migration automatic?", a: "No. You buy the F SKU in Azure, reassign workspaces and validate. The P SKU must also be cancelled manually afterwards." },
        { q: "When should I start?", a: "Before your agreement ends. Assessment, architecture and testing take weeks, and leaving it to the last minute adds risk." },
        { q: "Do you already work with Fabric?", a: "Yes. We have delivered data platform projects on Microsoft Fabric and Azure for companies in Europe." },
      ],
      cta: { title: "When does your Premium agreement end?", text: "In 30 minutes we review your setup and the safest path to Fabric." },
      serviceName: "Power BI Premium to Microsoft Fabric migration",
    },
  },
};
