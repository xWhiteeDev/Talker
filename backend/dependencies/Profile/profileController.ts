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

      const profileId = req.body['profileId'] as string | undefined;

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

      const profileId = req.body['profileId'] as string | undefined;

      if (!profileId) throw new ErrorHandler('No profileId provided!', 400);
      const result = await this.profileService.getInfo(user.id, +profileId);
      res.status(200).json({success: true, data: result});
      return true;
    } catch (error) {
      next(error);
      return false;
    }

  }

  async getPosts(req: Request, res: Response, next: NextFunction): Promise<boolean> {
    try {
      const user: CurrentUser | undefined = req.currentUser;

      if (!user) throw new ErrorHandler('No user = no access', 403);

      const profileId = req.body['profileId'] as string | undefined;

      if (!profileId) throw new ErrorHandler('No profileId provided!', 400);
      const result = await this.profileService.getPosts(user.id, +profileId);
      res.status(200).json({success: true, data: result});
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

      const profileId = req.body['profileId'] as string | undefined;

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
