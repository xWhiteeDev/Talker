import {describe, expect, it, vi} from "vitest";
import {CommentReactionService} from "../../../dependencies/CommentReaction/CommentReactionService.js";
import type {CommentReactionInsertDTO} from "../../../dependencies/CommentReaction/types.js";

describe('findCommentReactions', () => {
    it('Should throw an error when reactions not found', async () => {
        const fakeRepo = {
            findByCommentId: vi.fn().mockResolvedValue([])
        };
        const service = new CommentReactionService(fakeRepo as any, {} as any, {} as any);
        await expect(service.findCommentReactions(9)).rejects.toThrow('Field not found');
    });

    it('Should return reactions when found', async () => {
        const rows = [{id: 7}];
        const fakeRepo = {
            findByCommentId: vi.fn().mockResolvedValue(rows)
        };
        const service = new CommentReactionService(fakeRepo as any, {} as any, {} as any);
        await expect(service.findCommentReactions(9)).resolves.toBe(rows);
        expect(fakeRepo.findByCommentId).toHaveBeenCalledWith(9);
    });
});

describe('findAllUserReactions', () => {
    it('Should throw an error when reactions not found', async () => {
        const fakeRepo = {
            findByAuthor: vi.fn().mockResolvedValue([])
        };
        const service = new CommentReactionService(fakeRepo as any, {} as any, {} as any);
        await expect(service.findAllUserReactions(2)).rejects.toThrow('Field not found');
    });

    it('Should return reactions when found', async () => {
        const rows = [{id: 7}];
        const fakeRepo = {
            findByAuthor: vi.fn().mockResolvedValue(rows)
        };
        const service = new CommentReactionService(fakeRepo as any, {} as any, {} as any);
        await expect(service.findAllUserReactions(2)).resolves.toBe(rows);
        expect(fakeRepo.findByAuthor).toHaveBeenCalledWith(2);
    });
});

describe('findUserReactionInComment', () => {
    it('Should throw an error when reaction not found', async () => {
        const fakeRepo = {
            findByAuthorInComment: vi.fn().mockResolvedValue(undefined)
        };
        const service = new CommentReactionService(fakeRepo as any, {} as any, {} as any);
        await expect(service.findUserReactionInComment(2, 9)).rejects.toThrow('Field not found');
    });

    it('Should return reaction when found', async () => {
        const row = {id: 7};
        const fakeRepo = {
            findByAuthorInComment: vi.fn().mockResolvedValue(row)
        };
        const service = new CommentReactionService(fakeRepo as any, {} as any, {} as any);
        await expect(service.findUserReactionInComment(2, 9)).resolves.toBe(row);
        expect(fakeRepo.findByAuthorInComment).toHaveBeenCalledWith(2, 9);
    });
});

describe('insertOrRemove', () => {
    const dto: CommentReactionInsertDTO = {author_id: 2, comment_id: 9, post_id: 4};

    const make = (repo: Record<string, unknown>, post: Record<string, unknown> = {}, comments: Record<string, unknown> = {}) => {
        const postService = {canUserInteract: vi.fn().mockResolvedValue(true), ...post};
        const commentsService = {isCommentChildOf: vi.fn().mockResolvedValue(true), ...comments};
        return {service: new CommentReactionService(repo as any, postService as any, commentsService as any), postService, commentsService};
    };

    it('Should throw Forbidden and touch nothing when the user cannot interact with the post', async () => {
        const fakeRepo = {findByAuthorInComment: vi.fn(), insert: vi.fn(), delete: vi.fn()};
        const {service, postService, commentsService} = make(fakeRepo, {canUserInteract: vi.fn().mockResolvedValue(false)});
        await expect(service.insertOrRemove(dto)).rejects.toMatchObject({message: 'Forbidden', code: 403});
        expect(postService.canUserInteract).toHaveBeenCalledWith(4, 2);
        expect(commentsService.isCommentChildOf).not.toHaveBeenCalled();
        expect(fakeRepo.insert).not.toHaveBeenCalled();
    });

    it('Should throw when the comment does not belong to the post', async () => {
        const fakeRepo = {findByAuthorInComment: vi.fn(), insert: vi.fn(), delete: vi.fn()};
        const {service, commentsService} = make(fakeRepo, {}, {isCommentChildOf: vi.fn().mockResolvedValue(false)});
        await expect(service.insertOrRemove(dto)).rejects.toMatchObject({message: 'Not exist', code: 400});
        expect(commentsService.isCommentChildOf).toHaveBeenCalledWith(4, 9);
        expect(fakeRepo.insert).not.toHaveBeenCalled();
    });

    it('Should insert reaction when user has not reacted yet and return the new state', async () => {
        const fakeRepo = {
            findByAuthorInComment: vi.fn().mockResolvedValue(undefined),
            delete: vi.fn(),
            insert: vi.fn().mockResolvedValue(true),
            findByCommentId: vi.fn().mockResolvedValue([{id: 1}, {id: 2}, {id: 3}])
        };
        const {service} = make(fakeRepo);
        await expect(service.insertOrRemove(dto)).resolves.toEqual({is_reacting: true, reaction_count: 3});
        expect(fakeRepo.delete).not.toHaveBeenCalled();
        expect(fakeRepo.insert).toHaveBeenCalledWith(dto, undefined);
    });

    it('Should remove reaction without inserting when it already exists', async () => {
        const fakeRepo = {
            findByAuthorInComment: vi.fn().mockResolvedValue({id: 7}),
            delete: vi.fn().mockResolvedValue(true),
            insert: vi.fn(),
            findByCommentId: vi.fn().mockResolvedValue([])
        };
        const {service} = make(fakeRepo);
        await expect(service.insertOrRemove(dto)).resolves.toEqual({is_reacting: false, reaction_count: 0});
        expect(fakeRepo.delete).toHaveBeenCalledWith(2, 9);
        expect(fakeRepo.insert).not.toHaveBeenCalled();
    });

    it('Should throw an error when insert failed', async () => {
        const fakeRepo = {
            findByAuthorInComment: vi.fn().mockResolvedValue(undefined),
            insert: vi.fn().mockResolvedValue(false),
            findByCommentId: vi.fn()
        };
        const {service} = make(fakeRepo);
        await expect(service.insertOrRemove(dto)).rejects.toThrow('Operation failed');
        expect(fakeRepo.findByCommentId).not.toHaveBeenCalled();
    });
});

describe('deleteUserReactionInComment', () => {
    it('Should throw an error when reaction not found', async () => {
        const fakeRepo = {
            findByAuthorInComment: vi.fn().mockResolvedValue(undefined),
            delete: vi.fn()
        };
        const service = new CommentReactionService(fakeRepo as any, {} as any, {} as any);
        await expect(service.deleteUserReactionInComment(2, 9)).rejects.toThrow('Field not found');
        expect(fakeRepo.delete).not.toHaveBeenCalled();
    });

    it('Should throw an error when delete failed', async () => {
        const fakeRepo = {
            findByAuthorInComment: vi.fn().mockResolvedValue({id: 7}),
            delete: vi.fn().mockResolvedValue(false)
        };
        const service = new CommentReactionService(fakeRepo as any, {} as any, {} as any);
        await expect(service.deleteUserReactionInComment(2, 9)).rejects.toThrow('Operation failed');
    });

    it('Should return true when reaction deleted', async () => {
        const fakeRepo = {
            findByAuthorInComment: vi.fn().mockResolvedValue({id: 7}),
            delete: vi.fn().mockResolvedValue(true)
        };
        const service = new CommentReactionService(fakeRepo as any, {} as any, {} as any);
        await expect(service.deleteUserReactionInComment(2, 9)).resolves.toBe(true);
        expect(fakeRepo.delete).toHaveBeenCalledWith(2, 9, undefined);
    });
});
