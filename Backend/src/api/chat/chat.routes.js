 import express from 'express';
const chatRouter = express.Router();
import { createconversationController, getconversationController } from './controller/chat.controller.js';

chatRouter.post('/conversations', createconversationController);

chatRouter.get("/conversations", getconversationController);



chatRouter.get("/conversations", (req, res) => {
  res.send("conversations api get");
});

export default chatRouter;