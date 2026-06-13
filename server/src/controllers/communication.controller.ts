import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
import * as communicationService from '../services/communication.service';

export const getAnnouncements = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const data = await communicationService.getAnnouncements();
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

export const createAnnouncement = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authorId = req.user?.id;
    if (!authorId) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const data = await communicationService.createAnnouncement(req.body, authorId);
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};

export const getMessages = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const currentUserId = req.user?.id;
    if (!currentUserId) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const data = await communicationService.getMessages(currentUserId, req.params.userId as string);
    res.json({ success: true, data });
  } catch (error) { next(error); }
};

export const createMessage = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const currentUserId = req.user?.id;
    if (!currentUserId) return res.status(401).json({ success: false, message: 'Unauthorized' });
    const data = await communicationService.createMessage(currentUserId, req.body.receiverId, req.body.content);
    res.status(201).json({ success: true, data });
  } catch (error) { next(error); }
};
