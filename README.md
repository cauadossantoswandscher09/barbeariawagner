# LAC Barbearia — versão corrigida

Sistema Node.js + SQLite dedicado a uma barbearia. Inclui site institucional, catálogo e gestão de serviços, agendamento, loja de produtos, carrinho, registro de vendas, controle de estoque e personalização visual.

## Requisito importante

Esta versão usa o SQLite nativo do Node.js e, por isso, requer **Node.js 22.5 ou superior** (recomendado Node.js 22 LTS atualizado). Não precisa executar `npm install` nem baixar bibliotecas externas.

Confira sua versão no terminal:

```bash
node -v
```

Se aparecer uma versão inferior a `v22.5.0`, atualize o Node.js antes de continuar.

## Como iniciar no Windows

1. Extraia a pasta `LAC_Barbearia` para um local simples, por exemplo `Área de Trabalho`.
2. Abra a pasta no VS Code.
3. No VS Code, clique em **Terminal > Novo Terminal**.
4. Confirme que o terminal está dentro da pasta que contém `server.js` e `package.json`.
5. Execute:

```bash
npm start
```

6. Mantenha o terminal aberto e acesse no navegador: **http://localhost:3000**

Também é possível dar dois cliques em `iniciar_windows.bat`.

## Se a porta 3000 já estiver ocupada

No PowerShell:

```powershell
$env:PORT=3001; npm start
```

Depois acesse `http://localhost:3001`.

## Testar se o servidor iniciou

Abra `http://localhost:3000/api/health`. Se estiver funcionando, aparecerá uma resposta JSON com `"ok":true`.

## Recursos

- Serviços de barbearia com preço e duração.
- Agendamentos salvos no banco SQLite, com prevenção de reservas duplicadas no mesmo horário.
- Loja de produtos de cuidado pessoal, carrinho, registro de vendas e baixa de estoque.
- Painel para administrar agenda, serviços, produtos e vendas.
- Personalização de nome, slogan, descrição, cor, WhatsApp, endereço e Instagram.

O banco `banco.db` é criado automaticamente na primeira inicialização e recebe dados de demonstração. Não apague esse arquivo se quiser preservar os dados cadastrados.

## Observações

- O painel administrativo de demonstração não tem autenticação. Antes de publicar na internet, implemente login e permissões.
- O checkout registra o pedido/venda localmente, mas não processa pagamento online.
- O site deve ser aberto pelo endereço `http://localhost:3000` com o servidor iniciado. Não abra o `index.html` diretamente e não use a extensão Live Server, pois ela não inicia a API nem o banco.
