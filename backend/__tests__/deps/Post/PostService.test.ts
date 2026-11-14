import {describe, vi, it, expect} from "vitest";
import {PostService} from "../../../dependencies/Post/postService.js";

type TPostVisibility = 'public' | 'friends' | 'private';
interface MockedPostRowProps {
    id: number;
    authorId: number;
    visible_for?: TPostVisibility;
}

/**
 * Mocks a post row as the service sees it (PostRow type: snake_case author column).
 */
function mockPostRow(propsToMock: MockedPostRowProps) {
    return {
        id: propsToMock.id,
        created_at: "1970-01-01 00:00",
        author_id: propsToMock.authorId,
        text: "Mocked content",
        topic: "Topic",
        visible_for: propsToMock.visible_for ?? 'public',
        full_name: "JSON Mock",
        reaction_count: 60,
        comments_count: 0,
        photo: null,
        video: null,
        file: null,
        gif: null,
        tagged_users: null,
        pinned_place: null
    };
}

describe('findById', () => {
    it('Should pass the post id first and the user id second to the repository', async () => {
        const row = mockPostRow({id: 2, authorId: 3});
        const fakePostRepository = {
            findById: vi.fn().mockResolvedValue(row)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        const result = await service.findById(3, 2);
        expect(fakePostRepository.findById).toHaveBeenCalledWith(2, 3);
        expect(result).toBe(row);
    });

    it('Should throw 404 when the post does not exist or is not visible', async () => {
        const fakePostRepository = {
            findById: vi.fn().mockResolvedValue(undefined)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.findById(3, 2)).rejects.toMatchObject({message: 'Post does not exist', code: 404});
    });
});

describe('findLatestPosts', () => {
    it('Should return posts found by the repository', async () => {
        const mockedRow = mockPostRow({id: 1, authorId: 3});
        const fakePostRepository = {
            findAll: vi.fn().mockResolvedValue([mockedRow])
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        const result = await service.findLatestPosts(3);
        expect(fakePostRepository.findAll).toHaveBeenCalledWith(3);
        expect(result).toContainEqual(expect.objectContaining({author_id: 3}));
    });

    it('Should return null when user does not have latest posts', async () => {
        const fakePostRepository = {
            findAll: vi.fn().mockResolvedValue(null)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.findLatestPosts(3)).resolves.toBe(null);
    });
});

describe('findByAuthor', () => {
    it('Should pass userId and authorId to repository and return its result', async () => {
        const mockedRows = [mockPostRow({id: 1, authorId: 5}), mockPostRow({id: 2, authorId: 5})];
        const fakePostRepository = {
            findByAuthor: vi.fn().mockResolvedValue(mockedRows)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        const result = await service.findByAuthor(3, 5);
        expect(fakePostRepository.findByAuthor).toHaveBeenCalledWith(3, 5);
        expect(result).toBe(mockedRows);
    });

    it('Should return null when author does not have posts', async () => {
        const fakePostRepository = {
            findByAuthor: vi.fn().mockResolvedValue(null)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.findByAuthor(3, 5)).resolves.toBe(null);
    });
});

describe('insertPost', () => {
    const dto = {author_id: 3, text: 'Hello world', visible_for: 'public' as const};

    it('Should throw an error when author account does not exist', async () => {
        const fakeAccountService = {
            findUserById: vi.fn().mockResolvedValue(null)
        };
        const fakePostRepository = {
            insert: vi.fn()
        };
        const service = new PostService(fakePostRepository as any, fakeAccountService as any);
        await expect(service.insertPost(dto, 3)).rejects.toMatchObject({message: 'User not exist', code: 400});
        expect(fakeAccountService.findUserById).toHaveBeenCalledWith(3);
        expect(fakePostRepository.insert).not.toHaveBeenCalled();
    });

    it('Should throw an error when insert failed (no valid id)', async () => {
        const fakeAccountService = {
            findUserById: vi.fn().mockResolvedValue({id: 3})
        };
        const fakePostRepository = {
            insert: vi.fn().mockResolvedValue(NaN),
            findById: vi.fn()
        };
        const service = new PostService(fakePostRepository as any, fakeAccountService as any);
        await expect(service.insertPost(dto, 3)).rejects.toMatchObject({message: 'Operation failed'});
        expect(fakePostRepository.findById).not.toHaveBeenCalled();
    });

    it('Should throw an error when the inserted post cannot be read back', async () => {
        const fakeAccountService = {
            findUserById: vi.fn().mockResolvedValue({id: 3})
        };
        const fakePostRepository = {
            insert: vi.fn().mockResolvedValue(15),
            findById: vi.fn().mockResolvedValue(undefined)
        };
        const service = new PostService(fakePostRepository as any, fakeAccountService as any);
        await expect(service.insertPost(dto, 3)).rejects.toMatchObject({message: 'Cannot get post'});
    });

    it('Should return the created post', async () => {
        const created = mockPostRow({id: 15, authorId: 3});
        const fakeAccountService = {
            findUserById: vi.fn().mockResolvedValue({id: 3})
        };
        const fakePostRepository = {
            insert: vi.fn().mockResolvedValue(15),
            findById: vi.fn().mockResolvedValue(created)
        };
        const service = new PostService(fakePostRepository as any, fakeAccountService as any);
        await expect(service.insertPost(dto, 3)).resolves.toBe(created);
        expect(fakePostRepository.insert).toHaveBeenCalledWith(dto, undefined);
        expect(fakePostRepository.findById).toHaveBeenCalledWith(15, 3);
    });
});

describe('updatePost', () => {
    const dto = {text: 'Updated content', visible_for: 'friends' as const};

    it('Should throw an error when post does not exist', async () => {
        const fakePostRepository = {
            findById: vi.fn().mockResolvedValue(undefined),
            update: vi.fn()
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.updatePost(3, 10, dto)).rejects.toThrow('Post does not exist');
        expect(fakePostRepository.findById).toHaveBeenCalledWith(10, 3);
        expect(fakePostRepository.update).not.toHaveBeenCalled();
    });

    it('Should throw access denied when user is not an author', async () => {
        const fakePostRepository = {
            findById: vi.fn().mockResolvedValue(mockPostRow({id: 10, authorId: 7})),
            update: vi.fn()
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.updatePost(3, 10, dto)).rejects.toMatchObject({message: 'Access denied', code: 403});
        expect(fakePostRepository.update).not.toHaveBeenCalled();
    });

    it('Should throw an error when update failed', async () => {
        const fakePostRepository = {
            findById: vi.fn().mockResolvedValue(mockPostRow({id: 10, authorId: 3})),
            update: vi.fn().mockResolvedValue(false)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.updatePost(3, 10, dto)).rejects.toThrow('Operation failed');
    });

    it('Should return true when post updated', async () => {
        const fakePostRepository = {
            findById: vi.fn().mockResolvedValue(mockPostRow({id: 10, authorId: 3})),
            update: vi.fn().mockResolvedValue(true)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.updatePost(3, 10, dto)).resolves.toBe(true);
        expect(fakePostRepository.update).toHaveBeenCalledWith(10, dto, undefined);
    });
});

describe('deletePost', () => {
    it('Should throw an error when post does not exist', async () => {
        const fakePostRepository = {
            findById: vi.fn().mockResolvedValue(undefined),
            delete: vi.fn()
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.deletePost(3, 10)).rejects.toThrow('Post does not exist');
        expect(fakePostRepository.delete).not.toHaveBeenCalled();
    });

    it('Should throw access denied when user is not an author', async () => {
        const fakePostRepository = {
            findById: vi.fn().mockResolvedValue(mockPostRow({id: 10, authorId: 7})),
            delete: vi.fn()
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.deletePost(3, 10)).rejects.toMatchObject({message: 'Access denied', code: 403});
        expect(fakePostRepository.delete).not.toHaveBeenCalled();
    });

    it('Should throw an error when delete failed', async () => {
        const fakePostRepository = {
            findById: vi.fn().mockResolvedValue(mockPostRow({id: 10, authorId: 3})),
            delete: vi.fn().mockResolvedValue(false)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.deletePost(3, 10)).rejects.toThrow('Operation failed');
    });

    it('Should return true when post deleted', async () => {
        const fakePostRepository = {
            findById: vi.fn().mockResolvedValue(mockPostRow({id: 10, authorId: 3})),
            delete: vi.fn().mockResolvedValue(true)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.deletePost(3, 10)).resolves.toBe(true);
        expect(fakePostRepository.delete).toHaveBeenCalledWith(10, undefined);
    });
});

describe('getMorePosts', () => {
    it('Should pass the user id and the cursor and return posts', async () => {
        const rows = [mockPostRow({id: 4, authorId: 3})];
        const fakePostRepository = {
            getMorePosts: vi.fn().mockResolvedValue(rows)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.getMorePosts(3, 5)).resolves.toBe(rows);
        expect(fakePostRepository.getMorePosts).toHaveBeenCalledWith(3, 5);
    });

    it('Should accept a null cursor for the first page', async () => {
        const fakePostRepository = {
            getMorePosts: vi.fn().mockResolvedValue([])
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.getMorePosts(3, null)).resolves.toEqual([]);
    });

    it('Should throw when the repository returns nothing', async () => {
        const fakePostRepository = {
            getMorePosts: vi.fn().mockResolvedValue(null)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.getMorePosts(3, 5)).rejects.toMatchObject({message: 'Failed to get new posts', code: 400});
    });
});

describe('canUserInteract', () => {
    it('Should delegate to the repository', async () => {
        const fakePostRepository = {
            canInteract: vi.fn().mockResolvedValue(true)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.canUserInteract(4, 2)).resolves.toBe(true);
        expect(fakePostRepository.canInteract).toHaveBeenCalledWith(4, 2);
    });

    it('Should return false when the user has no access', async () => {
        const fakePostRepository = {
            canInteract: vi.fn().mockResolvedValue(false)
        };
        const service = new PostService(fakePostRepository as any, {} as any);
        await expect(service.canUserInteract(4, 2)).resolves.toBe(false);
    });
});
