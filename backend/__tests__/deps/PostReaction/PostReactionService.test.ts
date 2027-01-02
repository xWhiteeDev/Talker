import {describe, expect, it, vi} from "vitest";
import {PostReactionService} from "../../../dependencies/PostReaction/postReactionService.js";
import type {PostReactionInsertDTO} from "../../../dependencies/PostReaction/types.js";
import {ErrorHandler} from "../../../handlers/errorHandler.js";

describe('findPostReactions', () => {
    it('Should throw an error when reactions not found', async () => {
        const fakeRepo = {
            findByPostId: vi.fn().mockResolvedValue([])
        };
        const service = new PostReactionService(fakeRepo as any, {} as any);
        await expect(service.findPostReactions(4)).resolves.toStrictEqual([]);
    });

    it('Should return reactions when found', async () => {
        const rows = [{id: 7}];
        const fakeRepo = {
            findByPostId: vi.fn().mockResolvedValue(rows)
        };
        const service = new PostReactionService(fakeRepo as any, {} as any);
        await expect(service.findPostReactions(4)).resolves.toBe(rows);
        expect(fakeRepo.findByPostId).toHaveBeenCalledWith(4);
    });
});

describe('findAllUserReactions', () => {
    it('Should throw an error when reactions not found', async () => {
        const fakeRepo = {
            findByAuthor: vi.fn().mockResolvedValue([])
        };
        const service = new PostReactionService(fakeRepo as any, {} as any);
        await expect(service.findAllUserReactions(2)).resolves.toStrictEqual([]);
    });

    it('Should return reactions when found', async () => {
        const rows = [{id: 7}];
        const fakeRepo = {
            findByAuthor: vi.fn().mockResolvedValue(rows)
        };
        const service = new PostReactionService(fakeRepo as any, {} as any);
        await expect(service.findAllUserReactions(2)).resolves.toBe(rows);
        expect(fakeRepo.findByAuthor).toHaveBeenCalledWith(2);
    });
});

describe('findUserReactionInPost', () => {
    it('Should throw an error when reaction not found', async () => {
        const fakeRepo = {
            findByAuthorInPost: vi.fn().mockResolvedValue(undefined)
        };
        const service = new PostReactionService(fakeRepo as any, {} as any);
        await expect(service.findUserReactionInPost(2, 4)).resolves.toBe(undefined)
    });

    it('Should return reaction when found', async () => {
        const row = {id: 7};
        const fakeRepo = {
            findByAuthorInPost: vi.fn().mockResolvedValue(row)
        };
        const service = new PostReactionService(fakeRepo as any, {} as any);
        await expect(service.findUserReactionInPost(2, 4)).resolves.toBe(row);
        expect(fakeRepo.findByAuthorInPost).toHaveBeenCalledWith(2, 4);
    });
});

describe('insertOrRemove', () => {
    const dto: PostReactionInsertDTO = {author_id: 3, post_id: 20};
    const foundReactionRowId = 15
    it('Should insert reaction when user has not reacted yet and return the new state', async () => {
        const fakeRepo = {
            findByAuthorInPost: vi.fn().mockResolvedValue(undefined),
            delete: vi.fn(),
            insert: vi.fn().mockResolvedValue(true),
            findByPostId: vi.fn().mockResolvedValue([{id: 1}])
        };
        const fakePostService = {
            findById:vi.fn().mockResolvedValue({post_id:6, author_id:5})
        }
        const service = new PostReactionService(fakeRepo as any, fakePostService as any);
        await expect(service.insertOrRemove(dto)).resolves.toEqual({is_reacting: true, reaction_count: 1});
        expect(fakeRepo.delete).not.toHaveBeenCalled();
        expect(fakeRepo.insert).toHaveBeenCalledWith(dto, undefined);
    });

    it('Should throw an error when user cannot like this post', async ()=>{
        const fakePostService = {
            findById:vi.fn().mockThrow(new ErrorHandler('Not found',404))
        }
        const fakePostReactionRepo = {
            insert:vi.fn()
        }
        const service = new PostReactionService(fakePostReactionRepo as any,fakePostService as any);
        await expect(service.insertOrRemove(dto)).rejects.toThrow('Not found');
        expect(fakePostReactionRepo.insert).not.toHaveBeenCalled()

    })
    it('Should remove the reaction without inserting when it already exists', async () => {
        const fakeRepo = {
            findByAuthorInPost: vi.fn().mockResolvedValue({id: foundReactionRowId}),
            delete: vi.fn().mockResolvedValue(true),
            insert: vi.fn(),
            findByPostId: vi.fn().mockResolvedValue([{id: 55}, {id:foundReactionRowId}])
        };
        const fakePostService = {
            findById:vi.fn().mockResolvedValue({post_id:dto.post_id, author_id:dto.author_id})
        }

        const service = new PostReactionService(fakeRepo as any, fakePostService as any);
        await expect(service.insertOrRemove(dto)).resolves.toEqual({is_reacting: false, reaction_count: 2});
        expect(fakeRepo.delete).toHaveBeenCalledWith(dto.author_id,dto.post_id);
        expect(fakeRepo.insert).not.toHaveBeenCalled();
    });

    it('Should look up the existing reaction by author and post', async () => {
        const postAuthorId = 1;
        const fakeRepo = {
            findByAuthorInPost: vi.fn().mockResolvedValue(undefined),
            insert: vi.fn().mockResolvedValue(true),
            findByPostId: vi.fn().mockResolvedValue([])
        };
        const fakePostService = {
            findById:vi.fn().mockResolvedValue({id:dto.post_id, author_id:postAuthorId})
        }
        const service = new PostReactionService(fakeRepo as any,fakePostService as any);
        await service.insertOrRemove(dto);
        expect(fakeRepo.findByAuthorInPost).toHaveBeenCalledWith(dto.author_id,dto.post_id);
        expect(fakeRepo.findByPostId).toHaveBeenCalledWith(dto.post_id);
    });

    it('Should throw an error when insert failed', async () => {
        const postAuthorId = 1
        const fakeRepo = {
            findByAuthorInPost: vi.fn().mockResolvedValue(undefined),
            insert: vi.fn().mockResolvedValue(false),
            findByPostId: vi.fn()
        };
        const fakePostService = {
            findById:vi.fn().mockResolvedValue({id:dto.post_id, author_id:postAuthorId})
        }
        const service = new PostReactionService(fakeRepo as any, fakePostService as any);
        await expect(service.insertOrRemove(dto)).rejects.toThrow('Operation failed');
        expect(fakeRepo.findByPostId).not.toHaveBeenCalled();
    });
});

describe('deleteUserReactionInPost', () => {
    it('Should throw an error when reaction not found', async () => {
        const fakeRepo = {
            findByAuthorInPost: vi.fn().mockResolvedValue(undefined),
            delete: vi.fn()
        };
        const service = new PostReactionService(fakeRepo as any, {} as any);
        await expect(service.deleteUserReactionInPost(2, 4)).rejects.toThrow('Field not found');
        expect(fakeRepo.delete).not.toHaveBeenCalled();
    });

    it('Should throw an error when delete failed', async () => {
        const fakeRepo = {
            findByAuthorInPost: vi.fn().mockResolvedValue({id: 7}),
            delete: vi.fn().mockResolvedValue(false)
        };
        const service = new PostReactionService(fakeRepo as any,{} as any);
        await expect(service.deleteUserReactionInPost(2, 4)).rejects.toThrow('Operation failed');
    });

    it('Should return true when reaction deleted', async () => {
        const fakeRepo = {
            findByAuthorInPost: vi.fn().mockResolvedValue({id: 7}),
            delete: vi.fn().mockResolvedValue(true)
        };
        const service = new PostReactionService(fakeRepo as any,{} as any);
        await expect(service.deleteUserReactionInPost(2, 4)).resolves.toBe(true);
        expect(fakeRepo.delete).toHaveBeenCalledWith(2, 4, undefined);
    });
});
