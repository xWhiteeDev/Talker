
import {ErrorHandler} from "../../handlers/errorHandler.js";
import type {CurrentUser} from "../Account/types.js";
import type {IPostController, IPostService, PostInsertDTO, PostPinDTO} from "./types.js";
import type {Request, Response, NextFunction} from 'express';
import type {IPinnedPostsService} from "../PinnedPosts/types.js";
export class PostController implements IPostController {
    constructor(private PostService: IPostService, private PinnedPostsService:IPinnedPostsService) { }

    async fetchPosts(req: Request, res: Response, next: NextFunction):Promise<boolean> {
        try {
            const user: CurrentUser | undefined = req.currentUser;
            if (!user) {
                throw new ErrorHandler('Unauthorized', 401)
            }
            const query = req.query;
            if (!user) {
                throw new ErrorHandler('User does not have their identifier', 400)
            }
            let cursor = query['cursor'] ? +query['cursor'] : null;
            const result = await this.PostService.getMorePosts(user.id, cursor);
            const lastPostElement = result && result[result.length - 1];
            const id = lastPostElement && lastPostElement.id;
            res.status(200).json({success: true, data: {posts: result, next_cursor: id}});
            return !!result;
        } catch (error) {
            console.error(error);
            next(error);
            return false;
        }
    }
    async getSpecifiedPost(req: Request, res: Response, next: NextFunction):Promise<boolean> {
        try {
            const user: CurrentUser | undefined = req.currentUser;
            const postId = req.params["id"] as string
            if (!user) {
                throw new ErrorHandler('User does not have their identifier', 400)
            }

            const result = await this.PostService.findById(user.id, parseInt(postId));
            if (result == null) {
               throw  new ErrorHandler('Failed to fetch posts', 404)
            }
            res.status(200).json({success: true, data: result});
            return !!result;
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
                related_user: user.id !== data.profile_id ? data.profile_id : null
            };
            const newPostPayload = await this.PostService.insertPost(payload);
            res.status(200).json({success: true, data: newPostPayload});
            return true;
        } catch (error) {
            console.error(error);
            next(error);
            return false;
        }
    }
    async pinPost(req:Request,res:Response,next:NextFunction):Promise<boolean> {
        try {
            const user: CurrentUser | undefined = req.currentUser;
            if (!user) throw new ErrorHandler('Unauthorized', 401)

            const {post_id}:PostPinDTO = req.body;
            const result = await this.PinnedPostsService.insert({post_id, user_id:user.id});
            res.status(200).json({success:result !== undefined, data:result});
            return result !== undefined
        } catch (e) {
            console.error(e);
            next(e);
            return  false
        }
    }
    async unpinPost(req:Request,res:Response,next:NextFunction):Promise<boolean> {
        try {
            const user: CurrentUser | undefined = req.currentUser;
            if (!user) throw new ErrorHandler('Unauthorized', 401)

            const {pinId} = req.params;
            const parsedId = +pinId!
            const result = await this.PinnedPostsService.delete(user.id,parsedId);
            if (result == undefined) {
                throw  new ErrorHandler('Pin not found', 404)
            }
            res.status(200).json({success:true, data:result});
            return true
        } catch (e) {
            console.error(e);
            next(e);
            return  false
        }
    }
}