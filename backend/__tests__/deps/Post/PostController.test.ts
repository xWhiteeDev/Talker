import {beforeEach, describe, expect, it, vi} from "vitest";
import {PostController} from "../../../dependencies/Post/postController.js";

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

describe('fetchPosts', () => {
    it('Should call next with an error when currentUser is missing', async () => {
        const http = createHttpMock({currentUser: undefined, query: {}}) as any;
        const controller = new PostController({} as any);
        const result = await controller.fetchPosts(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'User does not have their identifier', code: 400}));
        expect(result).toBe(false);
    });

    it('Should request the first page when no cursor is given', async () => {
        const fakeService = {
            getMorePosts: vi.fn().mockResolvedValue([{id: 9}, {id: 8}])
        };
        const http = createHttpMock({currentUser: {id: 3}, query: {}}) as any;
        const controller = new PostController(fakeService as any);
        await controller.fetchPosts(http.req, http.res, http.next);
        expect(fakeService.getMorePosts).toHaveBeenCalledWith(3, null);
    });

    it('Should convert the cursor to a number', async () => {
        const fakeService = {
            getMorePosts: vi.fn().mockResolvedValue([{id: 5}])
        };
        const http = createHttpMock({currentUser: {id: 3}, query: {cursor: '12'}}) as any;
        const controller = new PostController(fakeService as any);
        await controller.fetchPosts(http.req, http.res, http.next);
        expect(fakeService.getMorePosts).toHaveBeenCalledWith(3, 12);
    });

    it('Should return posts with the id of the last post as the next cursor', async () => {
        const posts = [{id: 9}, {id: 8}, {id: 7}];
        const fakeService = {
            getMorePosts: vi.fn().mockResolvedValue(posts)
        };
        const http = createHttpMock({currentUser: {id: 3}, query: {}}) as any;
        const controller = new PostController(fakeService as any);
        const result = await controller.fetchPosts(http.req, http.res, http.next);
        expect(http.res.status).toHaveBeenCalledWith(200);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: {posts, next_cursor: 7}});
        expect(result).toBe(posts);
    });

    it('Should return an empty page with no next cursor when there are no more posts', async () => {
        const fakeService = {
            getMorePosts: vi.fn().mockResolvedValue([])
        };
        const http = createHttpMock({currentUser: {id: 3}, query: {cursor: '1'}}) as any;
        const controller = new PostController(fakeService as any);
        await controller.fetchPosts(http.req, http.res, http.next);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: {posts: [], next_cursor: undefined}});
    });

    it('Should pass service error to next', async () => {
        const error = new Error('Database down');
        const fakeService = {
            getMorePosts: vi.fn().mockRejectedValue(error)
        };
        const http = createHttpMock({currentUser: {id: 3}, query: {}}) as any;
        const controller = new PostController(fakeService as any);
        const result = await controller.fetchPosts(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(error);
        expect(result).toBe(false);
    });
});

describe('getSpecifiedPost', () => {
    it('Should call next with an error when currentUser is missing', async () => {
        const http = createHttpMock({currentUser: undefined, params: {id: '1'}}) as any;
        const controller = new PostController({} as any);
        await controller.getSpecifiedPost(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'User does not have their identifier'}));
    });

    it('Should call next with an error when id param is missing', async () => {
        const fakeService = {
            findById: vi.fn()
        };
        const http = createHttpMock({currentUser: {id: 3}, params: {}}) as any;
        const controller = new PostController(fakeService as any);
        await controller.getSpecifiedPost(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'ID param not provided', code: 400}));
        expect(fakeService.findById).not.toHaveBeenCalled();
    });

    it('Should call next with an error when id param is an array', async () => {
        const fakeService = {
            findById: vi.fn()
        };
        const http = createHttpMock({currentUser: {id: 3}, params: {id: ['1', '2']}}) as any;
        const controller = new PostController(fakeService as any);
        await controller.getSpecifiedPost(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'ID param not provided'}));
        expect(fakeService.findById).not.toHaveBeenCalled();
    });

    it('Should call next with 404 when post is not visible', async () => {
        const fakeService = {
            findById: vi.fn().mockResolvedValue(null)
        };
        const http = createHttpMock({currentUser: {id: 3}, params: {id: '10'}}) as any;
        const controller = new PostController(fakeService as any);
        await controller.getSpecifiedPost(http.req, http.res, http.next);
        expect(fakeService.findById).toHaveBeenCalledWith(3, 10);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Failed to fetch posts', code: 404}));
        expect(http.res.status).not.toHaveBeenCalled();
    });

    it('Should return status 200 with post when succeed', async () => {
        const post = {id: 10, authorId: 3};
        const fakeService = {
            findById: vi.fn().mockResolvedValue(post)
        };
        const http = createHttpMock({currentUser: {id: 3}, params: {id: '10'}}) as any;
        const controller = new PostController(fakeService as any);
        const result = await controller.getSpecifiedPost(http.req, http.res, http.next);
        expect(http.res.status).toHaveBeenCalledWith(200);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: post});
        expect(result).toBe(post);
    });

    it('Should pass service error to next', async () => {
        const fakeService = {
            findById: vi.fn().mockRejectedValue(new Error('Post does not exist'))
        };
        const http = createHttpMock({currentUser: {id: 3}, params: {id: '10'}}) as any;
        const controller = new PostController(fakeService as any);
        await controller.getSpecifiedPost(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Post does not exist'}));
    });
});

describe('insertNewPost', () => {
    const body = {text: 'Hello', topic: 'Greetings', visible_for: 'public'};

    it('Should call next with an error when currentUser is missing', async () => {
        const http = createHttpMock({currentUser: undefined, body}) as any;
        const controller = new PostController({} as any);
        const result = await controller.insertNewPost(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'User does not have their identifier', code: 400}));
        expect(result).toBe(false);
    });

    it('Should build payload from currentUser and body data', async () => {
        const fakeService = {
            insertPost: vi.fn().mockResolvedValue({id: 1})
        };
        const http = createHttpMock({currentUser: {id: 3}, body}) as any;
        const controller = new PostController(fakeService as any);
        await controller.insertNewPost(http.req, http.res, http.next);
        expect(fakeService.insertPost).toHaveBeenCalledWith({author_id: 3, text: 'Hello', topic: 'Greetings', visible_for: 'public'}, 3);
    });

    it('Should ignore an authorId or media fields sent in the body', async () => {
        const fakeService = {
            insertPost: vi.fn().mockResolvedValue({id: 1})
        };
        const http = createHttpMock({currentUser: {id: 3}, body: {...body, authorId: 99, photo: ['x.png'], pinned_place: 'x'}}) as any;
        const controller = new PostController(fakeService as any);
        await controller.insertNewPost(http.req, http.res, http.next);
        const [payload] = fakeService.insertPost.mock.calls[0]!;
        expect(payload.author_id).toBe(3);
        expect(payload).not.toHaveProperty('photo');
        expect(payload).not.toHaveProperty('pinned_place');
    });

    it('Should pass service error to next', async () => {
        const error = new Error('User not exist');
        const fakeService = {
            insertPost: vi.fn().mockRejectedValue(error)
        };
        const http = createHttpMock({currentUser: {id: 3}, body}) as any;
        const controller = new PostController(fakeService as any);
        const result = await controller.insertNewPost(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(error);
        expect(http.res.status).not.toHaveBeenCalled();
        expect(result).toBe(false);
    });

    it('Should return status 200 and the created post when succeed', async () => {
        const created = {id: 1, text: 'Hello'};
        const fakeService = {
            insertPost: vi.fn().mockResolvedValue(created)
        };
        const http = createHttpMock({currentUser: {id: 3}, body}) as any;
        const controller = new PostController(fakeService as any);
        const result = await controller.insertNewPost(http.req, http.res, http.next);
        expect(http.res.status).toHaveBeenCalledWith(200);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: created});
        expect(result).toBe(true);
    });
});

describe('getMorePosts', () => {
    it('Should call next with an error when currentUser is missing', async () => {
        const http = createHttpMock({currentUser: undefined, params: {id: '5'}}) as any;
        const controller = new PostController({} as any);
        await expect(controller.getMorePosts(http.req, http.res, http.next)).resolves.toBe(false);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({code: 400}));
    });

    it('Should call next with an error when the last post id is missing', async () => {
        const http = createHttpMock({currentUser: {id: 3}, params: {}}) as any;
        const controller = new PostController({} as any);
        await controller.getMorePosts(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Latest post id not provided'}));
    });

    it('Should return the next posts', async () => {
        const posts = [{id: 4}];
        const fakeService = {
            getMorePosts: vi.fn().mockResolvedValue(posts)
        };
        const http = createHttpMock({currentUser: {id: 3}, params: {id: '5'}}) as any;
        const controller = new PostController(fakeService as any);
        await expect(controller.getMorePosts(http.req, http.res, http.next)).resolves.toBe(true);
        expect(fakeService.getMorePosts).toHaveBeenCalledWith(3, 5);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: posts});
    });
});
