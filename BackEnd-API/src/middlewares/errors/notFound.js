function notFound(req, res, next) {
  res.status(404).json({
    status: 404,
    error: "Not Found",
    message: "Game Over, la page est introuvable try again",
    path: req.originalUrl,
  });
}

export { notFound };
