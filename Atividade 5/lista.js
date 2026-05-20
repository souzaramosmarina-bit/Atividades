module.exports = (feedbacks) => {

  const listaHTML = feedbacks.map(feedback => `
  
    <li>
      <strong>${feedback.nome}</strong>: ${feedback.comentario}

      <form
        action="/feedbacks/remover"
        method="POST"
        style="display:inline;"
      >

        <input
          type="hidden"
          name="id"
          value="${feedback.id}"
        >

        <button type="submit">
          Remover
        </button>

      </form>

    </li>

  `).join("");

  return `
    <html>

      <head>
        <title>Lista de Feedbacks</title>
      </head>

      <body>

        <h1>Lista de Feedbacks</h1>

        <ul>
          ${listaHTML}
        </ul>

        <br>

        <a href="/">
          Voltar
        </a>

      </body>

    </html>
  `;
};