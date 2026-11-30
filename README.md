# 🔥 Forja do Save — A forja dos aventureiros

![Logo da Forja do Save](img/logo.gif)

**Painel de atendimento | Projeto acadêmico de ADS**

## Sobre o projeto

Forja do Save é uma loja fictícia de jogos eletrônicos. O projeto simula uma central de atendimento presencial, na qual um funcionário registra solicitações, gera senhas e acompanha os pedidos em uma única tela.

Desenvolvido para o primeiro semestre de Análise e Desenvolvimento de Sistemas (ADS), o protótipo aplica conceitos de desenvolvimento web, manipulação do DOM, eventos, formulários e armazenamento local. Não é uma loja virtual e não realiza pagamentos ou vendas reais. Projeto acadêmico sem finalidade comercial e sem vínculo com empresas reais.

## Identidade visual

A interface combina a estética de RPGs medievais em pixel art com tons escuros, detalhes dourados, molduras retrô, logo própria e uma fogueira animada ao fundo. O carrossel apresenta nomes, gêneros e descrições de dez jogos, sem utilizar capas ou logotipos oficiais.

## Funcionalidades

- Cadastro de pedidos pelo atendente: cliente, jogo, plataforma, tipo de atendimento e etapa inicial.
- Geração de senhas com identificadores como `FS-104`.
- Exibição de múltiplos pedidos em Forjando, próximos chamados, carrossel de pedidos concluídos e lista de cancelados.
- Alteração manual dos estados dos pedidos, inclusive dos atendimentos ativos e dos registros do histórico.
- Chamadas por balcão, conclusão e cancelamento de pedidos.
- Histórico de atendimentos e reinicialização da demonstração.
- Relógio atualizado e estimativa simplificada de cinco minutos por rodada, considerando a quantidade de atendimentos ativos.
- Aviso sonoro opcional e modo de tela cheia.
- Carrossel automático a cada seis segundos no painel principal, com navegação e pausa.
- Persistência de dados no navegador com `localStorage`.

## Estados dos pedidos

| Estado | Significado |
| --- | --- |
| Lendo a Receita | Pedido em aberto, aguardando atendimento. |
| Forjando | Pedido ativo no balcão selecionado. |
| Saiu da Fornalha | Atendimento finalizado. |
| Quebrou a Arma | Atendimento cancelado. |

O atendente pode cadastrar pedidos em Lendo a Receita ou diretamente em Forjando, mesmo com outros atendimentos ativos. O botão Chamar próximo acrescenta um pedido da fila aos atendimentos ativos. Cada pedido possui controles individuais. O carrossel Saiu da Fornalha alterna todos os pedidos concluídos a cada cinco segundos, com navegação manual e pausa. Os pedidos concluídos e cancelados ficam no histórico e podem ter seu estado alterado manualmente.

## Tecnologias utilizadas

- **HTML5:** estrutura das páginas e formulários.
- **CSS3:** layout, responsividade e identidade visual.
- **JavaScript:** gerenciamento de pedidos, eventos, carrossel, relógio e armazenamento local.
- **Web Audio API:** aviso sonoro opcional.

Não é necessário instalar bibliotecas, frameworks ou dependências de backend.

## Como executar

1. Baixe o repositório pelo GitHub (Code > Download ZIP) e extraia os arquivos.
2. Abra a pasta `ForjaDoSave` no Visual Studio Code.
3. Instale a extensão Live Server, caso ainda não esteja instalada.
4. Clique com o botão direito em `index.html` e selecione **Open with Live Server**.
5. Utilize a seção **Comando da forja** para cadastrar e gerenciar os pedidos na mesma página.

O arquivo `index.html` abre diretamente o painel completo. Para publicar no GitHub Pages, selecione a branch `main` e a pasta `/ (root)` em Settings > Pages.

## Estrutura do projeto

```text
ForjaDoSave/
├── index.html              # Painel completo
├── estilo.css              # Estilos e identidade visual
├── painel.js               # Lógica de atendimento
├── img/
│   ├── logo.gif            # Logo animada
│   └── fogueira.gif        # Fundo animado
├── CREDITOS.md             # Créditos
├── .gitignore              # Configuração do Git
└── README.md               # Documentação
```

## Demonstração sugerida

1. Cadastre um pedido em Lendo a Receita.
2. Cadastre outro pedido diretamente em Forjando.
3. Chame o próximo pedido ou altere seu estado para Forjando.
4. Finalize em Saiu da Fornalha ou cancele em Quebrou a Arma.
5. Confira o carrossel de pedidos concluídos e consulte o histórico.

## Limitações e melhorias futuras

O projeto funciona localmente, sem servidor, banco de dados externo ou autenticação real. Os dados são armazenados no navegador e não são compartilhados entre computadores. A espera exibida é uma estimativa simplificada, não uma previsão baseada em medições reais.

Possíveis evoluções incluem autenticação de funcionários, integração com banco de dados, relatórios de atendimento e testes automatizados.

## Créditos e direitos autorais

A logo animada foi criada para este protótipo com auxílio de IA (OpenAI). Os nomes dos jogos pertencem aos respectivos titulares e são utilizados para identificação, sem vínculo oficial com a Forja do Save.

A fogueira animada é uma arte original gerada com auxílio de IA (OpenAI) para a Forja do Save. A animação não utiliza recursos de terceiros.

Consulte [CREDITOS.md](CREDITOS.md) para mais informações. Nenhuma licença de distribuição do código foi definida neste projeto.

---

**Forja do Save — A forja dos aventureiros.**
