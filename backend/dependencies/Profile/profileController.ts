import type {Request, Response, NextFunction} from 'express';
import type {IProfileController, IProfileService} from './types.js';
import type {CurrentUser} from '../Account/types.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';

class ProfileController implements IProfileController {
  constructor(private profileService: IProfileService) { }
  async getHeader(req: Request, res: Response, next: NextFunction): Promise<boolean> {
    try {
      const user: CurrentUser | undefined = req.currentUser;

      if (!user) throw new ErrorHandler('No user = no access', 403);

      const profileId = req.query['profileId'] as string | undefined;

      if (!profileId) throw new ErrorHandler('No profileId provided!', 400);

      const result = await this.profileService.getHeader(user.id, +profileId);
      res.status(200).json({success: true, data: result});
      return true;
    } catch (error) {
      next(error);
      return false;
    }
  }
  async getInfo(req: Request, res: Response, next: NextFunction): Promise<boolean> {
    try {
      const user: CurrentUser | undefined = req.currentUser;

      if (!user) throw new ErrorHandler('No user = no access', 403);

      const profileId = req.query['profileId'] as string | undefined;

      if (!profileId) throw new ErrorHandler('No profileId provided!', 400);
      const result = await this.profileService.getInfo(user.id, +profileId);
      res.status(200).json({success: true, data: result});
      return true;
    } catch (error) {
      console.log(error);
      next(error);
      return false;
    }

  }

  async getRelatedWithAuthor(req: Request, res: Response, next: NextFunction): Promise<boolean> {
    try {
      const user: CurrentUser | undefined = req.currentUser;

      if (!user) throw new ErrorHandler('No user = no access', 403);

      const profileId = req.query['profileId'] as string | undefined;
      const cursor = req.query['next_cursor'] as string | null;
      if (!profileId) throw new ErrorHandler('No provided profileId!', 400);
      const result = await this.profileService.getRelatedWithAuthor(user.id, +profileId, cursor ? +cursor : null);
      const posts = result ?? [];
      const lastPost = posts[posts.length - 1];
      const nextCursor = lastPost ? lastPost.id : null;
      res.status(200).json({success: true, data: {posts, next_cursor: nextCursor}});
      return true;
    } catch (error) {
      next(error);
      return false;
    }
  }
  async getFriends(req: Request, res: Response, next: NextFunction): Promise<boolean> {
    try {
      const user: CurrentUser | undefined = req.currentUser;

      if (!user) throw new ErrorHandler('No user = no access', 403);

      const profileId = req.query['profileId'] as string | undefined;

      if (!profileId) throw new ErrorHandler('No profileId provided!', 400);
      const result = await this.profileService.getFriends(user.id, +profileId);
      res.status(200).json({success: true, data: result});
      return true;
    } catch (error) {
      next(error);
      return false;
    }
  }
}

export {ProfileController};
