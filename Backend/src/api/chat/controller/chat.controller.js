import { createConversationService, getRecentConversationRows } from "../service/chat.service.js";

export async function createconversationController(req, res) {
  try {
    const { question } = req.body;

    // save to database
    const result = await createConversationService(question);

    res.status(201).json({
      success: true,
      message: result,
      // data: {
      //   question,
      // },
    });
  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function getconversationController(req, res) {
  try {
    const result = await getRecentConversationRows(100);
    res.status(200).json({
      success: true,
      message: "Get conversations working successfully",
      data: result
    });
  } catch (error) {
    throw error;
  }
}
