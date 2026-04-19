# DataShield - Projeto de Conscientização sobre Vazamento de Dados

## 📋 Descrição

Site educativo completo desenvolvido para conscientizar usuários sobre vazamentos de dados na internet, com ferramentas práticas de segurança e recursos educacionais.

## 🎯 Objetivo

Educar o público sobre:
- O que são vazamentos de dados
- Casos reais de vazamentos históricos
- Consequências de ter dados expostos
- Como criar senhas fortes
- Como se proteger online
- Cursos gratuitos disponíveis

## 🚀 Como Usar

### Opção 1: Abrir diretamente no navegador

1. Navegue até a pasta "Projeto de Extensão"
2. Dê um duplo clique no arquivo `index.html`
3. O site abrirá no seu navegador padrão

### Opção 2: Usar um servidor local (recomendado)

```bash
# Se você tiver Python instalado:
python -m http.server 8000

# Se você tiver Node.js instalado:
npx serve

# Se você tiver PHP instalado:
php -S localhost:8000
```

Depois acesse: `http://localhost:8000`

## 📁 Estrutura de Arquivos

```
Projeto de Extensão/
├── index.html      # Estrutura HTML do site
├── styles.css      # Estilos e design
├── script.js       # Funcionalidades interativas
└── README.md       # Este arquivo
```

## ✨ Funcionalidades

### 🔍 Verificação de E-mail
- ✅ Simulação de verificação de e-mail
- ✅ Validação de formato
- ✅ Não armazena dados (apenas educativo)

### 🔐 Gerador de Senhas Fortes
- ✅ Gera senhas seguras personalizadas
- ✅ Opções configuráveis:
  - Maiúsculas (A-Z)
  - Minúsculas (a-z)
  - Números (0-9)
  - Símbolos (!@#$%)
- ✅ Comprimento ajustável (8-32 caracteres)
- ✅ Botão de copiar senha
- ✅ Geração automática ao carregar a página

### 📊 Calculadora de Força de Senha
- ✅ Análise em tempo real
- ✅ Barra de progresso visual
- ✅ Classificação: Muito Fraca → Muito Forte
- ✅ Feedback detalhado:
  - Comprimento adequado
  - Presença de maiúsculas
  - Presença de minúsculas
  - Presença de números
  - Presença de símbolos
  - Variedade de caracteres
- ✅ Toggle mostrar/ocultar senha

### 📅 Timeline de Vazamentos Históricos
- ✅ 4 maiores vazamentos (2016-2023):
  1. **Yahoo (2016)** - 3 bilhões de contas
  2. **Facebook (2018)** - 87 milhões de usuários
  3. **LinkedIn (2021)** - 700 milhões de usuários
  4. **Twitter/X (2023)** - 200 milhões de usuários
- ✅ Layout visual com linha do tempo
- ✅ Descrição de cada incidente
- ✅ Efeito hover interativo

### 🎓 Cursos Gratuitos
- ✅ 6 cursos e recursos selecionados:
  1. **Fundação Bradesco** - Segurança da Informação
  2. **CERT.br** - Cartilha de Segurança
  3. **Google** - Segurança Online
  4. **Coursera** - Cibersegurança para Todos
  5. **Senac** - Privacidade e Proteção de Dados (LGPD)
  6. **Kaspersky** - Academia de Segurança
- ✅ Links diretos para cada recurso
- ✅ Informações sobre duração e certificação

### 📚 Conteúdo Educativo
- ✅ Cards informativos
- ✅ Estatísticas impactantes
- ✅ Links para casos reais (BBC, CNN)
- ✅ Dicas de proteção

### 🎨 Design e UX
- ✅ Navbar fixa com navegação suave
- ✅ Design responsivo (mobile e desktop)
- ✅ Efeito glassmorphism
- ✅ Animações e transições suaves
- ✅ Tema escuro moderno

## 🎨 Tecnologias Utilizadas

- **HTML5** - Estrutura semântica
- **CSS3** - Estilos avançados
  - Flexbox & Grid
  - Backdrop-filter (glassmorphism)
  - Transições e animações
  - Media queries (responsivo)
- **JavaScript (Vanilla)** - Interatividade
  - Geração de senhas
  - Análise de força
  - Validações
  - Manipulação do DOM
- **SVG** - Ícones vetoriais

## 🔒 Privacidade e Segurança

**IMPORTANTE:** 
- ✅ Este site **NÃO** coleta dados
- ✅ Este site **NÃO** armazena senhas
- ✅ Este site **NÃO** envia informações para servidores
- ✅ Todas as operações são feitas localmente no navegador
- ✅ Finalidade **100% educativa**

## 📱 Compatibilidade

- ✅ Google Chrome
- ✅ Mozilla Firefox
- ✅ Microsoft Edge
- ✅ Safari
- ✅ Dispositivos móveis (iOS/Android)

## 🎯 Como Usar as Ferramentas

### Gerador de Senhas:
1. Ajuste as opções (maiúsculas, números, símbolos, etc.)
2. Defina o comprimento desejado (use o slider)
3. Clique em "Gerar Senha Forte"
4. Copie a senha gerada

### Calculadora de Força:
1. Digite uma senha no campo
2. Veja a análise em tempo real
3. Siga as recomendações do feedback
4. Melhore a senha até atingir "Muito Forte"

## 💡 Dicas de Uso

- Use o **gerador** para criar senhas novas e fortes
- Use a **calculadora** para testar suas senhas atuais
- Confira a **timeline** para entender o histórico de vazamentos
- Explore os **cursos gratuitos** para aprender mais

## 👨‍💻 Desenvolvedor

**Lucas Marinho** - Ciência da Computação

## 📝 Notas Técnicas

- O site funciona **100% offline** após o download
- A imagem de fundo vem do Unsplash (requer internet na primeira vez)
- Os links externos levam para fontes confiáveis
- Código limpo e comentado para fácil manutenção

## 🔄 Atualizações

**Versão 2.0:**
- ✅ Gerador de Senhas Fortes
- ✅ Calculadora de Força de Senha
- ✅ Timeline de Vazamentos Históricos
- ✅ Seção de Cursos Gratuitos
- ✅ Melhorias de responsividade
- ✅ Novos efeitos visuais

**Versão 1.0:**
- ✅ Verificação de e-mail
- ✅ Conteúdo educativo básico
- ✅ Design responsivo

---

**Finalidade:** Projeto educativo sobre segurança digital e conscientização sobre vazamento de dados.

**Licença:** Uso educacional livre.
