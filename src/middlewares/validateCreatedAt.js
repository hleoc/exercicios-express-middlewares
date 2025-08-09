const validateCreatedAt = (req, res, next) => {
    const { description } = req.body;
    const { createdAt } = description;
    const regex = /^\d{2}\/\d{2}\/\d{4}$/;
    if (!createdAt.match(regex)) return res.status(400).json({ "message": "O campo createdAt deve ter o formato \'dd/mm/aaaa\'" });
    next();
};

module.exports = validateCreatedAt;
