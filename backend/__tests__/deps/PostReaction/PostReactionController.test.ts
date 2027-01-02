import {describe, expect, it, vi} from "vitest";
import {PostReactionController} from "../../../dependencies/PostReaction/postReactionController.js";
import {ErrorHandler} from "../../../handlers/errorHandler.js";

function createHttpMock(overrides: {}) {
    return {
        req: {...overrides},
        res: {
            status: vi.fn().mockReturnThis(),
            json: vi.fn()
        },
        next: vi.fn()
    };
}

describe('add', () => {
    const body = {author_id: 4, post_id:6};

    it('Should call next with unauthorized when currentUser is missing', async () => {
        const http = createHttpMock({currentUser: undefined, body}) as any;
        const controller = new PostReactionController({} as any, {} as any);
        const result = await controller.add(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Unauthorized', code: 401}));
        expect(result).toBe(false);
    });

    it('Should throw an error when user cannot see this post', async () => {
        const fakeReactionService = {
            insertOrRemove: vi.fn()
        };
        const fakePostService = {
            findById: vi.fn().mockThrow(new ErrorHandler('Not found', 404))
        };
        const http = createHttpMock({currentUser: {id: 4}, body}) as any;
        const controller = new PostReactionController(fakeReactionService as any, fakePostService as any);
        await controller.add(http.req, http.res, http.next);
        expect(fakePostService.findById).toThrow(expect.objectContaining({message:'Not found', code:404}))

    });

    it('Should call next with an error when insert failed', async () => {
        const fakeReactionService = {
            insertOrRemove: vi.fn().mockResolvedValue(null)
        };
        const fakePostService = {
            findById: vi.fn().mockResolvedValue({id: 4})
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new PostReactionController(fakeReactionService as any, fakePostService as any);
        await controller.add(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Failed to push reaction'}));
    });

    it('Should return status 201 and the new reaction state when succeed', async () => {
        const state = {is_reacting: true, reaction_count: 3};
        const fakeReactionService = {
            insertOrRemove: vi.fn().mockResolvedValue(state)
        };
        const fakePostService = {
            findById: vi.fn().mockResolvedValue({id: 6})
        };
        const http = createHttpMock({currentUser: {id: 4}, body}) as any;
        const controller = new PostReactionController(fakeReactionService as any, fakePostService as any);
        const result = await controller.add(http.req, http.res, http.next);
        expect(fakeReactionService.insertOrRemove).toHaveBeenCalledWith({author_id: 4, post_id: 6});
        expect(http.res.status).toHaveBeenCalledWith(201);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: state});
        expect(result).toBe(state);
    });

    it('Should take the author from the token and not from the body', async () => {
        const fakeReactionService = {
            insertOrRemove: vi.fn().mockResolvedValue({is_reacting: true, reaction_count: 1})
        };
        const fakePostService = {
            findById: vi.fn().mockResolvedValue({id: 6})
        };
        const http = createHttpMock({currentUser: {id: 4}, body: {post_id: 6, author_id: 4}}) as any;
        const controller = new PostReactionController(fakeReactionService as any, fakePostService as any);
        await controller.add(http.req, http.res, http.next);
        expect(fakeReactionService.insertOrRemove).toHaveBeenCalledWith({author_id: 4, post_id: 6});
    });

    it('Should throw error when failed to add reaction', async () => {
        const fakePostService = {
            findById: vi.fn().mockRejectedValue(new ErrorHandler('Not found', 404))
        };
        const fakePostReactionService = {
            insertOrRemove:vi.fn()
        }
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new PostReactionController(fakePostReactionService as any, fakePostService as any);
        await controller.add(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Failed to push reaction', code:400}));
    });
});

describe('deleteReaction', () => {
    const body = {data: {post_id: 4}};

    it('Should reject with unauthorised when currentUser is missing', async () => {
        const http = createHttpMock({currentUser: undefined, body}) as any;
        const controller = new PostReactionController({} as any, {} as any);
        await expect(controller.deleteReaction(http.req, http.res, http.next)).rejects.toThrow('Unauthorized');
    });

    it('Should call next with an error when delete failed', async () => {
        const fakeReactionService = {
            deleteUserReactionInPost: vi.fn().mockResolvedValue(false)
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new PostReactionController(fakeReactionService as any, {} as any);
        await controller.deleteReaction(http.req, http.res, http.next);
        expect(fakeReactionService.deleteUserReactionInPost).toHaveBeenCalledWith(2, 4);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Failed to delete reaction'}));
    });

    it('Should pass service error to next', async () => {
        const fakeReactionService = {
            deleteUserReactionInPost: vi.fn().mockRejectedValue(new Error('Field not found'))
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new PostReactionController(fakeReactionService as any, {} as any);
        const result = await controller.deleteReaction(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Field not found'}));
        expect(result).toBe(false);
    });

    it('Should return status 201 and success true when succeed', async () => {
        const fakeReactionService = {
            deleteUserReactionInPost: vi.fn().mockResolvedValue(true)
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new PostReactionController(fakeReactionService as any, {} as any);
        const result = await controller.deleteReaction(http.req, http.res, http.next);
        expect(http.res.status).toHaveBeenCalledWith(201);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: true});
        expect(result).toBe(true);
    });
});
