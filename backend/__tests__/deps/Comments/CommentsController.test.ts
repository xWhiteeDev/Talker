import {beforeEach, describe, expect, it, vi} from "vitest";
import {CommentsController} from "../../../dependencies/Comments/CommentsController.js";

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

beforeEach(() => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('insertComment', () => {
    const body = {post_id: 4, parent_id: null, content: 'Nice post'};

    it('Should call next with an error when currentUser is missing', async () => {
        const http = createHttpMock({currentUser: undefined, body}) as any;
        const controller = new CommentsController({} as any);
        const result = await controller.insertComment(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Invalid data', code: 400}));
        expect(result).toBe(false);
    });

    it('Should call next with an error when body is missing', async () => {
        const http = createHttpMock({currentUser: {id: 2}, body: undefined}) as any;
        const controller = new CommentsController({} as any);
        await controller.insertComment(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Invalid data'}));
    });

    it('Should pass service errors (e.g. no access to the post) to next', async () => {
        const error = Object.assign(new Error('Failed to get post'), {code: 400});
        const fakeCommentsService = {
            insertComment: vi.fn().mockRejectedValue(error)
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new CommentsController(fakeCommentsService as any);
        const result = await controller.insertComment(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(error);
        expect(http.res.json).not.toHaveBeenCalled();
        expect(result).toBe(false);
    });

    it('Should call next with an error when insert returned nothing', async () => {
        const fakeCommentsService = {
            insertComment: vi.fn().mockResolvedValue(null)
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new CommentsController(fakeCommentsService as any);
        await controller.insertComment(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Failed to insert comment'}));
    });

    it('Should map body data to insert payload and take the author from the token', async () => {
        const fakeCommentsService = {
            insertComment: vi.fn().mockResolvedValue({comment: {}, actualState: {}})
        };
        const http = createHttpMock({currentUser: {id: 2}, body: {...body, userId: 99, user_id: 99}}) as any;
        const controller = new CommentsController(fakeCommentsService as any);
        await controller.insertComment(http.req, http.res, http.next);
        expect(fakeCommentsService.insertComment).toHaveBeenCalledWith({
            post_id: 4,
            user_id: 2,
            parent_id: null,
            content: 'Nice post'
        });
    });

    it('Should return status 201 and the created comment when succeed', async () => {
        const created = {comment: {id: 1}, actualState: {comments: 3, isUserInteracted: 1}};
        const fakeCommentsService = {
            insertComment: vi.fn().mockResolvedValue(created)
        };
        const http = createHttpMock({currentUser: {id: 2}, body}) as any;
        const controller = new CommentsController(fakeCommentsService as any);
        const result = await controller.insertComment(http.req, http.res, http.next);
        expect(http.res.status).toHaveBeenCalledWith(201);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: created});
        expect(result).toBe(true);
    });
});

describe('findByPostId', () => {
    const make = (query: Record<string, unknown>, service: Record<string, unknown> = {}, user: unknown = {id: 2}) => {
        const http = createHttpMock({currentUser: user, params: {postId: '9'}, query}) as any;
        return {http, controller: new CommentsController(service as any)};
    };
    const rows = (...ids: number[]) => ids.map((id) => ({id}));

    it('Should call next with 403 when currentUser is missing', async () => {
        const {http, controller} = make({}, {}, null);
        await expect(controller.findByPostId(http.req, http.res, http.next)).resolves.toBe(false);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'User not assigned', code: 403}));
    });

    it('Should call next with 400 when postId param is missing', async () => {
        const http = createHttpMock({currentUser: {id: 2}, params: {}, query: {}}) as any;
        await new CommentsController({} as any).findByPostId(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Comment id missing', code: 400}));
    });

    it('Should request the first page (null cursor, default 5) when no params are given', async () => {
        const service = {findNextComments: vi.fn().mockResolvedValue(rows(9, 8))};
        const {http, controller} = make({}, service);
        await controller.findByPostId(http.req, http.res, http.next);
        expect(service.findNextComments).toHaveBeenCalledWith(9, 2, null, 5);
    });

    it('Should pass the cursor and supply_count to the service', async () => {
        const service = {findNextComments: vi.fn().mockResolvedValue([])};
        const {http, controller} = make({last_viewed_comment_id: '5', supply_count: '3'}, service);
        await controller.findByPostId(http.req, http.res, http.next);
        expect(service.findNextComments).toHaveBeenCalledWith(9, 2, 5, 3);
    });

    it('Should cap supply_count at 20', async () => {
        const service = {findNextComments: vi.fn().mockResolvedValue([])};
        const {http, controller} = make({supply_count: '100000'}, service);
        await controller.findByPostId(http.req, http.res, http.next);
        expect(service.findNextComments).toHaveBeenCalledWith(9, 2, null, 20);
    });

    it.each([
        ['non numeric cursor', {last_viewed_comment_id: 'abc'}],
        ['fractional cursor', {last_viewed_comment_id: '1.5'}],
        ['non numeric supply_count', {supply_count: 'x'}],
        ['zero supply_count', {supply_count: '0'}],
        ['negative supply_count', {supply_count: '-3'}],
    ])('Should respond 400 for %s', async (_name, query) => {
        const service = {findNextComments: vi.fn()};
        const {http, controller} = make(query, service);
        await expect(controller.findByPostId(http.req, http.res, http.next)).resolves.toBe(false);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Invalid pagination params', code: 400}));
        expect(service.findNextComments).not.toHaveBeenCalled();
    });

    it('Should call next with 400 when the user has no access to the post', async () => {
        const service = {findNextComments: vi.fn().mockResolvedValue(null)};
        const {http, controller} = make({}, service);
        await controller.findByPostId(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Failed to find comment', code: 400}));
    });

    it('Should return next_cursor (id of the last comment) when the page is full', async () => {
        const comments = rows(9, 8, 7, 6, 5);
        const service = {findNextComments: vi.fn().mockResolvedValue(comments)};
        const {http, controller} = make({}, service);
        await expect(controller.findByPostId(http.req, http.res, http.next)).resolves.toBe(true);
        expect(http.res.status).toHaveBeenCalledWith(200);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: {comments, next_cursor: 5}});
    });

    it('Should return next_cursor null when the page is not full (end of the list)', async () => {
        const comments = rows(4, 3);
        const service = {findNextComments: vi.fn().mockResolvedValue(comments)};
        const {http, controller} = make({last_viewed_comment_id: '5'}, service);
        await controller.findByPostId(http.req, http.res, http.next);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: {comments, next_cursor: null}});
    });

    it('Should return an empty page instead of an error when there are no more comments', async () => {
        const service = {findNextComments: vi.fn().mockResolvedValue([])};
        const {http, controller} = make({last_viewed_comment_id: '1'}, service);
        await expect(controller.findByPostId(http.req, http.res, http.next)).resolves.toBe(true);
        expect(http.next).not.toHaveBeenCalled();
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: {comments: [], next_cursor: null}});
    });

    it('Should pass service errors to next', async () => {
        const error = new Error('db down');
        const service = {findNextComments: vi.fn().mockRejectedValue(error)};
        const {http, controller} = make({}, service);
        await expect(controller.findByPostId(http.req, http.res, http.next)).resolves.toBe(false);
        expect(http.next).toHaveBeenCalledWith(error);
    });
});
