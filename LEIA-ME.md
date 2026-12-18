# Delicioso Pedaço - Programa de Fidelidade (app v2.5, versão Vercel)

Pasta pronta para subir no Vercel. Os clientes ficam num banco de dados (Upstash Redis), protegido por uma senha que só você sabe.

## Conteúdo
- index.html: o app
- api/clientes.js: função que lê e grava os clientes no banco
- package.json e vercel.json: configuração

## Passo a passo
1. Crie uma conta em vercel.com (e, se quiser subir pelo site, em github.com).
2. Suba esta pasta:
   - Pelo site: crie um repositório privado no GitHub com estes arquivos, depois no Vercel toque em Add New > Project e escolha o repositório.
   - Pelo computador: instale o Node.js, abra o terminal nesta pasta e rode `npx vercel` (responda as perguntas com Enter).
3. Crie o banco: no painel do projeto, aba Storage > Create Database > Upstash (Redis). Conecte ao projeto. O Vercel cria sozinho as variáveis KV_REST_API_URL e KV_REST_API_TOKEN.
4. Crie a senha: Settings > Environment Variables > nome APP_KEY, valor uma senha longa (12 letras ou mais, só você sabe). Marque Production, Preview e Development.
5. Refaça o deploy: aba Deployments > menu do último deploy > Redeploy.
6. Abra o link do projeto no celular, digite a senha quando pedir. O navegador guarda a senha.
7. Restaure os clientes: abra o arquivo backup-2026-12-12.json, copie todo o texto, e no app vá em cadeado > Clientes > Cópia de segurança > cole > Restaurar do texto colado. Devem entrar 16 clientes.

## Cuidados
- Não divulgue o link nem a senha. O app tem dados pessoais de clientes (LGPD).
- Para trocar a senha: mude APP_KEY, faça Redeploy e, em cada aparelho, limpe os dados do site para o app pedir a nova.
- Continue copiando o backup em texto toda semana.
- O plano gratuito (Hobby) do Vercel é para uso pessoal; como o app é do seu negócio, confira se o seu caso exige um plano pago.
- O código de autorização por WhatsApp continua sendo uma barreira de balcão; quem protege os dados de verdade é a senha do app (APP_KEY).
