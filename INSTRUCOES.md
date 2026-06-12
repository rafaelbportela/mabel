# Como Personalizar o Seu Site de Dia dos Namorados 💖

Este é um presente especial para a sua namorada! O site já está pronto e com um visual profissional e romântico, mas você pode personalizá-lo para que fique a cara de vocês dois. Veja como fazer isso de forma simples:

---

## 📅 1. Ajustar a Data do Início de Namoro (Contador)

No topo do site há um relógio que conta quantos dias, horas, minutos e segundos vocês estão juntos. Para definir a data correta de vocês:

1. Abra o arquivo [script.js](file:///c:/Users/rafae/Desktop/instalar/DiadosNamorados/script.js).
2. Na linha **7**, localize a constante `ANNIVERSARY_DATE`:
   ```javascript
   const ANNIVERSARY_DATE = new Date(2024, 5, 12, 20, 0, 0);
   ```
3. Modifique os valores para a data de vocês:
   - **Primeiro valor (Ano)**: ex: `2023`
   - **Segundo valor (Mês)**: **Atenção!** No JavaScript, os meses começam do `0`. 
     - Janeiro: `0`, Fevereiro: `1`, Março: `2`, Abril: `3`, Maio: `4`, **Junho: `5`**, Julho: `6`, Agosto: `7`, Setembro: `8`, Outubro: `9`, Novembro: `10`, Dezembro: `11`.
   - **Terceiro valor (Dia)**: ex: `12`
   - **Quarto valor (Hora)**: ex: `20` (às 20h)
   - **Quinto valor (Minutos)**: ex: `0`
4. Salve o arquivo. O relógio atualizará automaticamente no navegador!

---

## ✍️ 2. Mudar a História e as Mensagens

### A Linha do Tempo ("Nossa História")
Para alterar os textos que descrevem a história de vocês:
1. Abra o arquivo [index.html](file:///c:/Users/rafae/Desktop/instalar/DiadosNamorados/index.html).
2. Vá até a seção `<section class="timeline" id="historia">` (por volta da linha 64).
3. Você verá blocos de código com a classe `timeline-item`. Altere:
   - A data no elemento `<span class="timeline-date">`
   - O título no elemento `<h3>`
   - O texto no parágrafo `<p>`
4. Você pode adicionar mais marcos importantes copiando e colando um bloco `<div class="timeline-item left">` ou `right` completo.

### O Pote dos Bilhetes de Amor
Para mudar os bilhetes de amor que aparecem quando sua namorada clica no pote:
1. Abra o arquivo [script.js](file:///c:/Users/rafae/Desktop/instalar/DiadosNamorados/script.js).
2. Edite os textos dentro da lista `LOVE_NOTES` (a partir da linha 11).
3. Você pode alterar a mensagem (`text`) e a assinatura (`author`). Sinta-se livre para adicionar novos bilhetes usando o mesmo formato.

### O Rodapé (Footer)
1. No arquivo [index.html](file:///c:/Users/rafae/Desktop/instalar/DiadosNamorados/index.html), role até o final (linha 228).
2. Substitua o texto `"Você"` e `"o Amor da Sua Vida"` pelos nomes de vocês!

---

## 📷 3. Substituir as Fotos de Exemplo pelas Fotos de Vocês

Atualmente, o site exibe ilustrações românticas lindas que eu gerei para demonstração. Para colocar as fotos reais de vocês:

1. Escolha as fotos do seu computador.
2. Salve-as na pasta `assets` (dentro da pasta do projeto `DiadosNamorados`) substituindo os arquivos com os mesmos nomes e extensões (`.png`):
   - **História (Timeline)**:
     - `assets/foto_inicio.png`
     - `assets/foto_encontro.png`
     - `assets/foto_namoro.png`
     - `assets/foto_ano_novo.png`
   - **Mural Polaroid**:
     - `assets/polaroid1.png`
     - `assets/polaroid2.png`
     - `assets/polaroid3.png`
     - `assets/polaroid4.png`
3. Se suas fotos forem em outro formato (como `.jpg`), você pode salvá-las na pasta `assets` e depois alterar a extensão correspondente no arquivo `index.html`.

---

## 🎵 4. Adicionar a Música de Vocês

O site possui um player de música vintage que imita um disco de vinil girando. Se você não colocar nenhuma música, ele tocará um piano instrumental romântico automático da internet.

Para colocar a música favorita de vocês:
1. Baixe o arquivo da música em formato **MP3**.
2. Salve o arquivo na pasta `assets` com o nome exato de `musica.mp3`.
3. Pronto! O site detectará e tocará a música local automaticamente quando ela clicar no botão de Play ou quando aceitar o pedido.
4. Você pode alterar o nome da música e do artista exibidos na tela alterando as linhas **174** e **175** do arquivo `index.html`.

---

## 🚀 Como Ver o Site no Navegador

Como o seu servidor de testes local já está rodando na porta **3500**, basta abrir o seguinte endereço no seu navegador:

👉 **[http://localhost:3500](http://localhost:3500)**

Qualquer dúvida ou ajuste que queira fazer no visual, é só me pedir! ❤️
