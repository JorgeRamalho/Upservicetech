# Up Service Tech

Empréstimo pessoal e consignado para pessoas físicas que querem comparar modalidades, simular parcelas e solicitar crédito online.

🌐 **Site:** [https://upservicetech.vercel.app/](https://upservicetech.vercel.app/)  
📂 **Repositório:** [github.com/JorgeRamalho/Upservicetech](https://github.com/JorgeRamalho/Upservicetech)

## Sobre

A Up Service Tech reúne, em uma única página, a comparação entre crédito pessoal e consignado, um simulador de parcelas e um formulário de solicitação. O site é para quem quer estimar a parcela e registrar o interesse sem sair do navegador. A conferência dos dados acontece na própria página, sem cadastro prévio e sem servidor.

## Funcionalidades

- Comparação entre empréstimo pessoal e consignado, em cartões e em tabela
- Simulador de parcelas de R$ 500 a R$ 70.000, com prazos de 6 a 72 meses e taxa de referência de 1,49% ao mês
- Formulário com máscara e validação de nome, idade, CPF, RG, telefone, e-mail, endereço, modalidade, tipo de conta e valor
- Escolha do seguro do empréstimo e de outros seguros: vida, residencial, auto, negócio, terceiros e eletroeletrônicos
- Consentimento para tratamento de dados, conforme a LGPD, antes do envio
- Passo a passo da contratação, benefícios, documentos exigidos e perguntas frequentes
- Menu para celular, contadores no destaque inicial e animações ao rolar a página
- Mensagem de confirmação na tela; os dados ficam apenas no navegador

## Tecnologias

- HTML, CSS e JavaScript
- Fontes DM Sans e Playfair Display

## Como executar

O repositório é um site estático. Não há `package.json` nem comando de instalação.

```bash
git clone https://github.com/JorgeRamalho/Upservicetech.git
cd Upservicetech
```

Abra o arquivo `index.html` no navegador.

Para servir a pasta em um endereço local:

```bash
python3 -m http.server 8080
```

O site abre em `http://localhost:8080`.

## Estrutura do projeto

| Pasta ou arquivo | Função |
| --- | --- |
| `index.html` | Página do site |
| `styles.css` | Estilos e layout |
| `script.js` | Simulador, validação do formulário e interações |
| `favicon.svg` | Ícone do site |
| `netlify.toml` | Configuração para publicar a pasta como site estático |

## Autor

**Jorge R. Barbosa**  
💼 LinkedIn: [jorge-ramalho-barbosa-aabb0417b](https://www.linkedin.com/in/jorge-ramalho-barbosa-aabb0417b/)  
👾 GitHub: [JorgeRamalho](https://github.com/JorgeRamalho)  
☎️ Contato: (41) 99143-4153

## Licença

Este projeto está sob a licença MIT.
