import type {
    IPinnedPostsRepository,
    IPinnedPostsService,
    PinnedPostDTO,
    PinnedPostResponse
} from "./types.js";
import {isNumberCorrect} from "../../helpers/char.js";
import type {IPostService} from "../Post/types.js";

export class PinnedPostsService implements IPinnedPostsService {
    constructor (private readonly pinnedPostsRepository:IPinnedPostsRepository, private readonly postService:IPostService) {

    }
    async delete(userId:number,pinId: number): Promise<number | undefined> {
        const isArgumentsValid = (isNumberCorrect(userId) && isNumberCorrect(pinId));
        if (!isArgumentsValid) return undefined;

        const postId = await this.isRowAlignedToUser(userId,pinId);
        if (postId == undefined) return undefined;
        await this.pinnedPostsRepository.delete(userId,pinId)
        return postId
    }

    async findById(userId: number, pinId: number): Promise<PinnedPostResponse | undefined> {
        const isArgumentsValid = (isNumberCorrect(userId) && isNumberCorrect(pinId));
        if (!isArgumentsValid) return undefined;

        const row = await this.pinnedPostsRepository.findById(userId,pinId);
        if (!row) return undefined;

        const canUserInteractWithPost = await this.postService.canUserInteract(row.post_id,userId);
        if (!canUserInteractWithPost) return;

        return row;
    }

    async findByUserId(userId: number): Promise<PinnedPostResponse | undefined> {
        const isUserIdValid = isNumberCorrect(userId);
        if (!isUserIdValid) return undefined;

        const row = await this.pinnedPostsRepository.findByUserId(userId);
        if (!row) return undefined;

        const canUserInteractWithPost = await this.postService.canUserInteract(row.post_id,userId);
        if (!canUserInteractWithPost) return undefined;
        return row;
    }

    async insert(dto: PinnedPostDTO): Promise<PinnedPostResponse | undefined> {
        const allowedColumns:(keyof PinnedPostDTO)[] = ['post_id', 'user_id'];
        let key: keyof PinnedPostDTO;
        for (key in dto ) {
            if (!allowedColumns.includes(key)) return undefined
            const value = dto[key]
            if (typeof value === 'number') {
                const isKeyValueValid = isNumberCorrect(value);
                if (!isKeyValueValid) return undefined
            }
        }
        const canUserInteractWithThatPost = await this.postService.canUserInteract(dto.post_id,dto.user_id);
        if (!canUserInteractWithThatPost) return undefined
        const insertId = await this.pinnedPostsRepository.insert(dto)
        if (insertId == undefined) return undefined
        return await this.pinnedPostsRepository.findById(dto.user_id,insertId)
    }
    async isRowAlignedToUser(userId:number, pinId:number):Promise<number | undefined> {
        const isArgumentsValid = (isNumberCorrect(userId) && isNumberCorrect(pinId));
        if (!isArgumentsValid) return undefined;
        const postId:number | undefined = await this.pinnedPostsRepository.isRowAlignedToUser(userId,pinId)
        if (!postId) return undefined
        return postId
    }

}