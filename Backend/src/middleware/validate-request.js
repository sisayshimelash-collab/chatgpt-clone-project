export const validateConversationInput = (req, res, next) => {
  const { question } = req.body;

  if (!question) {
    return res.status(400).json({
      success: false,
      message: 'Question is required'
    });
  }

  if (typeof question !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Question must be a string'
    });
  }

  if (question.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Question cannot be empty'
    });
  }

  if (question.length > 10000) {
    return res.status(400).json({
      success: false,
      message: 'Question is too long (max 10000 characters)'
    });
  }

  req.body.question = question.trim();
  next();
};
