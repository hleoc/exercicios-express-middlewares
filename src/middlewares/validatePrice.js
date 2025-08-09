// Crie um middleware de validação para a chave price. Ela deve:
// Ser obrigatória;
// Retornar o status 400 e uma mensagem em formato json;
// Sugestão: { "message": "O campo price é obrigatório" }.
// Ser um número maior ou igual a zero;
// Retornar o status 400 e uma mensagem em formato json;
// Sugestão: { "message": "O campo price deve ser um número maior ou igual a zero" }.

const validatePrice = (req, res, next) => {
    if(!price) return res.status(400).json({ "message": "O campo price é obrigatório" });
    if(price < 0) return res.status(400).json({ "message": "O campo price deve ser um número maior ou igual a zero" });
    next();
};

module.exports = validatePrice;