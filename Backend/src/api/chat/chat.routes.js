import express from 'express';
const chatRouter = express.Router();
import { createconversationController, getconversationController } from './controller/chat.controller.js';
import { validateConversationInput } from '../../middleware/validate-request.js';

chatRouter.post('/conversations', validateConversationInput, createconversationController);

chatRouter.get("/conversations", getconversationController);

export default chatRouter;