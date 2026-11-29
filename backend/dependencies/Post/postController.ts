
import {ErrorHandler} from "../../handlers/errorHandler.js";
import type {CurrentUser} from "../Account/types.js";
import type {IPostService, PostInsertDTO} from "./types.js";
import type {Request, Response, NextFunction} from 'express';
export class PostController {
    constructor(private PostService: IPostService) { }

    async fetchPosts(req: Request, res: Response, next: NextFunction) {
        try {
            const user: CurrentUser | undefined = req.currentUser;
            const query = req.query;
            if (!user) {
                next(new ErrorHandler('User does not have their identifier', 400));
                return false;
            }
            let cursor = query['cursor'] ? +query['cursor'] : null;
            const result = await this.PostService.getMorePosts(user.id, cursor);
            const lastPostElement = result && result[result.length - 1];
            const id = lastPostElement && lastPostElement.id;
            res.status(200).json({success: true, data: {posts: result, next_cursor: id}});
            return result;
        } catch (error) {
            next(error);
            console.error(error);
            return false;
        }
    }
    async getSpecifiedPost(req: Request, res: Response, next: NextFunction) {
        try {
            const user: CurrentUser | undefined = req.currentUser;
            const params = req.params;
            if (!user) {
                next(new ErrorHandler('User does not have their identifier', 400));
                return false;
            }
            if (!params['id'] || Array.isArray(params['id'])) {
                next(new ErrorHandler('ID param not provided', 400));
                return false;
            }
            const result = await this.PostService.findById(user.id, parseInt(params['id']));
            if (result == null) {
                next(new ErrorHandler('Failed to fetch posts', 404));
                return false;
            }
            res.status(200).json({success: true, data: result});
            return result;
        } catch (error) {
            console.error(error);
            next(error);
            return false;
        }
    }
    async insertNewPost(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user: CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler('User does not have their identifier', 400);
            }
            const data = req.body;
            const payload: PostInsertDTO = {
                author_id: user.id,
                text: data.text,
                topic: data.topic,
                visible_for: data.visible_for,
                related_user:data.profile_id ?? null
            };
            const newPostPayload = await this.PostService.insertPost(payload, user.id);
            res.status(200).json({success: true, data: newPostPayload});
            return true;
        } catch (error) {
            console.error(error);
            next(error);
            return false;
        }
    }
    async getMorePosts(req: Request, res: Response, next: NextFunction): Promise<boolean> {
        try {
            const user: CurrentUser | undefined = req.currentUser;
            const params = req.params;
            if (!user) {
                throw new ErrorHandler('User does not have their identifier', 400);
            }
            if (!params['id']) {
                throw new ErrorHandler('Latest post id not provided', 400);
            }
            const result = await this.PostService.getMorePosts(user.id, +params['id']);
            res.status(200).json({success: true, data: result});

            return true;
        } catch (error) {
            console.error(error);
            next(error);
            return false;
        }
    }
}