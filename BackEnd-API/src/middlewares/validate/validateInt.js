// Middleware pour venir valider uniquement un entier pour tous les types d'id (id, userid etc..), en fonction de sont paramètre
function validatePositiveInt(paramName) {
  return function (req, _res, next) {
    const value = req.params[paramName];

    if (!/^\d+$/.test(value)) {
      const error = new Error("Not Found");
      error.statusCode = 404;
      return next(error);
    }

    next();
  };
}

export { validatePositiveInt };
