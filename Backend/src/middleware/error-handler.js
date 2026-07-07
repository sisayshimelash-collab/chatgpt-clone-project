export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);
  
  const status = err.status || 500;
  const message = err.message || "Something went wrong, please try again later";
  
  return res.status(status).json({
    success: false,
    message: message
  });
}; 