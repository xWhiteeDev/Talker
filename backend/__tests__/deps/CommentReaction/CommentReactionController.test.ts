import {describe, expect, it, vi} from "vitest";
import {CommentReactionController} from "../../../dependencies/CommentReaction/CommentReactionController.js";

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

describe('createReaction', () => {
    const body = {post_id: 4, comment_id: 9};

    it('Should call next with unauthorised when currentUser is missing', async () => {
        const http = createHttpMock({currentUser: undefined, body}) as any;
        const controller = new CommentReactionController({} as any);
        const result = await controller.createReaction(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Unauthorised', code: 401}));
        expect(result).toBe(false);
    });

    it('Should pass the author from the token and ids from the body to the service', async () => {
        const state = {is_reacting: true, reaction_count: 2};
        const fakeReactionService = {
            insertOrRemove: vi.fn().mockResolvedValue(state)
        };
        const http = createHttpMock({currentUser: {id: 2}, body: {...body, author_id: 99}}) as any;
        const controller = new CommentReactionController(fakeReactionService as any);
        const result = await controller.createReaction(http.req, http.res, http.next);
        expect(fakeReactionService.insertOrRemove).toHaveBeenCalledWith({author_id: 2, comment_id: 9, post_id: 4});
        expect(http.res.status).toHaveBeenCalledWith(201);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: state});
        expect(result).toBe(state);
    });

    it('Should call next with an error when the service returns nothing', async () => {
        const fakeReactionService = {
            insertOrRemove: vi.fn().mockResolvedValue(null)
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new CommentReactionController(fakeReactionService as any);
        await controller.createReaction(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Failed to push reaction'}));
        expect(http.res.json).not.toHaveBeenCalled();
    });

    it('Should pass service errors (e.g. access denied) to next', async () => {
        const error = Object.assign(new Error('Forbidden'), {code: 403});
        const fakeReactionService = {
            insertOrRemove: vi.fn().mockRejectedValue(error)
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new CommentReactionController(fakeReactionService as any);
        const result = await controller.createReaction(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(error);
        expect(result).toBe(false);
    });
});

describe('deleteReaction', () => {
    const body = {data: {comment_id: 9}};

    it('Should reject with unauthorised when currentUser is missing', async () => {
        const http = createHttpMock({currentUser: undefined, body}) as any;
        const controller = new CommentReactionController({} as any);
        await expect(controller.deleteReaction(http.req, http.res, http.next)).rejects.toThrow('Unauthorised');
    });

    it('Should call next with an error when delete failed', async () => {
        const fakeReactionService = {
            deleteUserReactionInComment: vi.fn().mockResolvedValue(false)
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new CommentReactionController(fakeReactionService as any);
        await controller.deleteReaction(http.req, http.res, http.next);
        expect(fakeReactionService.deleteUserReactionInComment).toHaveBeenCalledWith(2, 9);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Failed to delete reaction'}));
    });

    it('Should pass service error to next', async () => {
        const fakeReactionService = {
            deleteUserReactionInComment: vi.fn().mockRejectedValue(new Error('Field not found'))
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new CommentReactionController(fakeReactionService as any);
        const result = await controller.deleteReaction(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Field not found'}));
        expect(result).toBe(false);
    });

    it('Should return status 201 and success true when succeed', async () => {
        const fakeReactionService = {
            deleteUserReactionInComment: vi.fn().mockResolvedValue(true)
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new CommentReactionController(fakeReactionService as any);
        const result = await controller.deleteReaction(http.req, http.res, http.next);
        expect(http.res.status).toHaveBeenCalledWith(201);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: true});
        expect(result).toBe(true);
    });
});
