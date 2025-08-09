// Crie um middleware de validação para a chave difficulty. Ela deve:
// Ter apenas 3 classificações: “Fácil”, “Médio” ou “Difícil”;
// Retornar o status 400 e uma mensagem em formato json;
// Sugestão: { "message": "O campo difficulty deve ser \'Fácil\', \'Médio\' ou \'Difícil\'" }.

const validateDifficult = (req, res, next) => {
  const { description } = req.body;
  const { difficulty } = description;
  if (difficulty !== "Fácil" && difficulty !== "Médio" && difficulty !== "Difícil")
    return res
      .status(400)
      .json({
        message: "O campo difficulty deve ser 'Fácil', 'Médio' ou 'Difícil'",
      });
  next();
};

module.exports = validateDifficult;
