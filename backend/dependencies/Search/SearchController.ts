import type {Request, Response, NextFunction} from 'express';
import type {ISearchController, ISearchService} from './types.js';
import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {CurrentUser} from '../Account/types.js';

const DEFAULT_LIMIT = 5;
const MAX_LIMIT = 50;

class SearchController implements ISearchController {
  constructor(private searchService: ISearchService) { }
  async getByCriteria(req: Request, res: Response, next: NextFunction): Promise<boolean> {
    try {
      const user: CurrentUser | undefined = req.currentUser;
      if (!user) {
        throw new ErrorHandler('Unauthorised', 401);
      }
      const search = req.query['search'] as string;
      const requestedLimit = req.query['limit'] === undefined ? DEFAULT_LIMIT : Number(req.query['limit']);
      if (!Number.isInteger(requestedLimit) || requestedLimit < 1) {
        throw new ErrorHandler('Invalid limit', 400);
      }
      const result = await this.searchService.get(search, Math.min(requestedLimit, MAX_LIMIT));
      res.json({success: true, data: result});
      return true;
    } catch (error) {
      console.error(error)
      next(error);
      return false;
    }
  }
}
export {SearchController};
