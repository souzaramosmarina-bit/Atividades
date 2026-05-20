module.exports = () => {
  return `
    <html>
      <head>
        <title>Enviar Feedback</title>
      </head>

      <body>
        <h1>Envio de Feedback</h1>

        <form action="/feedbacks/enviar" method="POST">

          <label>Nome:</label><br>
          <input type="text" name="nome" required><br><br>

          <label>Comentário:</label><br>
          <textarea name="comentario" required></textarea><br><br>

          <button type="submit">
            Enviar Feedback
          </button>

        </form>

        <br>

        <a href="/feedbacks/lista">
          Ver Feedbacks
        </a>

      </body>
    </html>
  `;
};