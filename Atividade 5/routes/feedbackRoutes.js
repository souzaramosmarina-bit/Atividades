const express = require("express");
const router = express.Router();

const feedbackController = require("../controllers/feedbackController");

router.get("/", feedbackController.paginaInicial);

router.post("/feedbacks/enviar", feedbackController.enviarFeedback);

router.get("/feedbacks/lista", feedbackController.listarFeedbacks);

router.post("/feedbacks/remover", feedbackController.removerFeedback);

module.exports = router;