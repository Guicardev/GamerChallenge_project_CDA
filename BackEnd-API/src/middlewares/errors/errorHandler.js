function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;

  res.status(status).json({
    status,
    error: err.name || "Error",
    message: err.message || "Game over erreur de serveur try again",
    path: req.originalUrl,
  });
}

export { errorHandler };
