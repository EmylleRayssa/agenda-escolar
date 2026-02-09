# 📚 Minha Agenda
## 📝 Descrição do Projeto
O **Minha Agenda** é uma aplicação web simples e intuitiva projetada para o contexto escolar infantil. O objetivo principal é permitir que alunos ou responsáveis consultem recados diários (como materiais necessários, datas de provas e uniformes) de forma rápida, simulando um ambiente de login seguro e personalizado através do número de matrícula.

O projeto utiliza uma interface visual lúdica, com cores suaves e ícones que remetem ao ambiente escolar, focando na clareza da informação para o público infantil.

## Análise das Metas de Usabilidade
Para garantir que a ferramenta seja funcional e eficiente, foram aplicadas as seguintes metas:

 - **Eficácia**: O sistema cumpre seu papel central de exibir o recado correto para a data selecionada.

 - **Segurança**: A aplicação previne erros de entrada através da validação de campos obrigatórios. Caso o usuário esqueça de preencher a matrícula, senha ou data, uma mensagem de aviso em destaque (laranja) é exibida, evitando frustração.

 - **Aprendizagem** (Facilidade de Aprendizado): A interface é minimalista, contendo apenas três campos de entrada claramente identificados por placeholders. Não há necessidade de manuais; o fluxo `Preencher -> Clicar` é autoexplicativo.

 - **Memorabilidade**: Por utilizar ícones visuais (caderno e lápis) e um layout padrão de formulário, o usuário consegue lembrar como utilizar o sistema mesmo após longos períodos sem acesso.

## Análise das Metas de Experiência do Usuário (UX)
As escolhas de design e comportamento foram pautadas para criar uma experiência positiva:

 - **Agradabilidade**: O uso de tons de laranja, azul e rosa pastel no fundo (gradient), aliado à imagem de livros escolares, cria um ambiente acolhedor e menos rígido que sistemas corporativos.

 - **Satisfação**: Ao clicar no botão, o feedback visual imediato (`Carregando...`) e a mudança de cor para verde ao exibir o recado bem-sucedido geram uma sensação de conclusão de tarefa.

 - **Utilidade**: A função de formatação de data para o padrão brasileiro (DD/MM/YYYY) torna a leitura natural, respeitando o contexto cultural e facilitando a compreensão do dia da semana ou do mês.

## Tecnologias Utilizadas
O projeto foi desenvolvido utilizando as tecnologias fundamentais da web (Front-end):

 - **HTML5**: Estruturação semântica dos elementos de interface.

 - **CSS3**: Estilização avançada com flexbox, gradientes, efeitos de hover em botões e design responsivo para dispositivos móveis (max-width: 90vw).

 - **JavaScript (Vanilla)**: Lógica de manipulação de DOM, formatação de datas, simulação de banco de dados (objeto recados) e controle de fluxo assíncrono.

## Instruções de Execução
Para rodar o projeto localmente, siga os passos abaixo:

1. **Download dos Arquivos**: Certifique-se de que todos os arquivos estejam na mesma pasta:

    - `index.html`

    - `style.css`

    - `script.js`

    - `icone.png`

    - `logo-escolar.jpg` (Nota: No CSS, o arquivo é referenciado como .png, certifique-se de que a extensão no código CSS corresponda ao nome real do arquivo de imagem).

2. **Abrir o Navegador**:

    - Clique duas vezes no arquivo index.html.

    - Ou arraste o arquivo index.html para dentro de uma aba aberta no seu navegador (Chrome, Edge, Firefox).

3. **Teste de Dados**:

    - Para visualizar um recado existente, selecione uma das seguintes datas no calendário: 02/02/2026, 03/02/2026 ou 04/02/2026.

    - Insira qualquer número de matrícula e senha para testar o acesso.