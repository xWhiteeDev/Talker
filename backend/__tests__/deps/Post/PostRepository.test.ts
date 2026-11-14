import {afterAll, beforeAll, describe, expect, it, vi} from "vitest";
import {PostRepository} from "../../../dependencies/Post/postRepository.js";


type TPostVisibility = 'public' | 'friends' | 'private';
interface MockedPostRowProps {
    id: number;
    authorId: number;
    visible_for?: TPostVisibility;
}

/**
 * Mocks a post row exactly as the database returns it (snake_case, schema columns only).
 */
function mockPostRow(propsToMock: MockedPostRowProps) {
    return {
        id: propsToMock.id,
        created_at: "1970-01-01 00:00",
        author_id: propsToMock.authorId,
        text: "Mocked content",
        topic: null,
        visible_for: propsToMock.visible_for ?? 'public',
        full_name: "JSON Mock",
        user_reaction: 1,
        user_comment: null,
        user_saved: null,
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
    it('Should return post row', async () => {
        const fakePostRow = mockPostRow({id: 6, authorId: 5});
        const fakePool = {
            query: vi.fn().mockResolvedValue([[fakePostRow]])
        };

        const repo = new PostRepository(fakePool as any);
        const result = await repo.findById(6, 4);
        const [query, params] = fakePool.query.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('posts.id=:id');
        expect(query).toContain("posts.visible_for = 'friends'");
        expect(query).toContain("posts.visible_for = 'private' AND posts.author_id=:userId");
        expect(params).toEqual({id: 6, userId: 4});
        expect(result).toMatchObject({id: 6, author_id: 5});
    });
    it('Should return undefined when the post does not exist or is not visible', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new PostRepository(fakePool as any);
        await expect(repo.findById(6, 4)).resolves.toBeUndefined();
    });
    it('Should group by post id so that a missing post gives no row instead of a row full of NULLs', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new PostRepository(fakePool as any);
        await repo.findById(6, 4);
        const [query] = fakePool.query.mock.calls[0] as [string];
        expect(query).toMatch(/GROUP BY posts\.id\s+LIMIT 1/);
    });
});

describe('findByAuthor', () => {
    it('Should query the posts of the target author with visibility rules for another user', async () => {
        const fakePostRow = mockPostRow({id: 2, authorId: 6});
        const fakePool = {
            query: vi.fn().mockResolvedValue([[fakePostRow]])
        };
        const repo = new PostRepository(fakePool as any);
        const result = await repo.findByAuthor(3, 6);
        const [query, params] = fakePool.query.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('WHERE posts.author_id = :targetId');
        expect(query).toContain("posts.visible_for = 'public'");
        expect(query).toContain("posts.visible_for = 'friends'");
        expect(query).toContain("f.status = 'accepted'");
        expect(query).toContain('JOIN personal AS pers');
        expect(params).toEqual({userId: 3, targetId: 6});
        expect(result).toContainEqual(expect.objectContaining({author_id: 6}));
    });

    it('Should let the author see their own posts (any visibility) when both ids are equal', async () => {
        const fakePostRow = mockPostRow({id: 2, authorId: 3});
        const fakePool = {
            query: vi.fn().mockResolvedValue([[fakePostRow]])
        };
        const repo = new PostRepository(fakePool as any);
        const result = await repo.findByAuthor(3, 3);
        const [query, params] = fakePool.query.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('posts.author_id = :userId');
        expect(params).toEqual({userId: 3, targetId: 3});
        expect(result).toContainEqual(expect.objectContaining({author_id: 3}));
    });

    it('Should never expose private posts of another user', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new PostRepository(fakePool as any);
        await repo.findByAuthor(3, 6);
        const [query] = fakePool.query.mock.calls[0] as [string];
        expect(query).not.toContain("'private'");
    });

    it('Should use only snake_case columns that exist in the database', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new PostRepository(fakePool as any);
        await repo.findByAuthor(3, 6);
        const [query] = fakePool.query.mock.calls[0] as [string];
        expect(query).not.toMatch(/accounts\.|firstName|lastName|userId=|friendId|authorId|agg_reactions/);
    });
});

describe('insert', () => {
    it('Should pass when query is correct and provided input params are the same as in .execute', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{insertId: 42}])
        };
        const repo = new PostRepository(fakePool as any);
        const result = await repo.insert({
            author_id: 5,
            text: "Test content",
            topic: "Topic",
            visible_for: "public",
            photo: ['a.jpg', 'b.png', 'video.svg'],
            file: ['file.js'],
            gif: ['random.gif'],
            pinned_place: 'Mielec',
            tagged_users: [12, 16],
            video: ['test.mp4']
        });
        const [query, params] = fakePool.execute.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('INSERT INTO posts');
        expect(params).toEqual({
            author_id: 5, text: 'Test content', topic: 'Topic', visible_for: 'public', photo: JSON.stringify(['a.jpg', 'b.png', 'video.svg']), file: JSON.stringify(['file.js']), gif: JSON.stringify(['random.gif']), pinned_place: 'Mielec', tagged_users: JSON.stringify([12, 16]),
            video: JSON.stringify(['test.mp4'])
        });
        expect(result).toBe(42);
    });
    it('Should store null for optional parameters that were not provided', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{insertId: 7}])
        };
        const repo = new PostRepository(fakePool as any);
        const result = await repo.insert({
            author_id: 5,
            text: "Test content",
            visible_for: "public",
        });
        const [query, params] = fakePool.execute.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('INSERT INTO posts');
        expect(params).toEqual({
            author_id: 5, text: 'Test content', topic: null, visible_for: 'public',
            photo: null, video: null, file: null, gif: null, tagged_users: null, pinned_place: null
        });
        expect(result).toBe(7);
    });
    it('Should use named parameters only (no values concatenated into the SQL)', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{insertId: 1}])
        };
        const repo = new PostRepository(fakePool as any);
        await repo.insert({author_id: 5, text: "'); DROP TABLE posts; --", visible_for: "public"});
        const [query] = fakePool.execute.mock.calls[0] as [string];
        expect(query).not.toContain('DROP TABLE');
    });
});

describe('update', () => {
    it('Should pass when query is correct and provided input params are the same as in .execute', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 1}])
        };
        const repo = new PostRepository(fakePool as any);
        const result = await repo.update(4, {
            text: "Updated content",
            visible_for: "public",
            photo: ['a.jpg', 'b.png', 'video.svg'],
            file: ['file.js'],
            gif: ['random.gif'],
            pinned_place: 'Mielec',
            tagged_users: [12, 16],
            video: ['test.mp4']
        });
        const [query, params] = fakePool.execute.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('UPDATE posts');
        expect(query).toContain('WHERE id=:id');
        expect(params).toEqual({
            id: 4, text: 'Updated content', visible_for: 'public', photo: JSON.stringify(['a.jpg', 'b.png', 'video.svg']), file: JSON.stringify(['file.js']), gif: JSON.stringify(['random.gif']), pinned_place: 'Mielec', tagged_users: JSON.stringify([12, 16]),
            video: JSON.stringify(['test.mp4'])
        });
        expect(result).toBe(true);
    });
    it('Should pass when query is correct and provided input params are the same as in .execute (Optional parameters)', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 1}])
        };
        const repo = new PostRepository(fakePool as any);
        const result = await repo.update(4, {
            text: "Updated content",
            visible_for: "public"
        });
        const [query, params] = fakePool.execute.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('UPDATE posts');
        expect(query).toContain('WHERE id=:id');
        expect(params).toEqual({id: 4, text: 'Updated content', visible_for: 'public'});
        expect(result).toBe(true);
    });
    it('Should return false when DTO contains not allowed keys and params not have params', async () => {
        const fakePool = {
            execute: vi.fn()
        };
        const repo = new PostRepository(fakePool as any);
        await expect(repo.update(4, {
            author_id: 4,
        } as any)).resolves.toBe(false);
        expect(fakePool.execute).not.toHaveBeenCalled();

    });
});

describe('delete', () => {
    it('Should pass when query contains key clausules and passed args are the same', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 1}])
        };
        const repo = new PostRepository(fakePool as any);
        const result = await repo.delete(4);
        const [query, params] = fakePool.execute.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('DELETE FROM posts');
        expect(query).toContain('WHERE id=:id');
        expect(params).toMatchObject({id: 4});
        expect(result).toBe(true);
    });
});
describe('findAll', () => {
    let fakeDbRows: ReturnType<typeof mockPostRow>[] = [];
    beforeAll(() => {
        for (let i = 0; i < 4; i++) {
            const mockedRow = mockPostRow({
                id: i,
                authorId: 3
            });
            fakeDbRows.push(mockedRow);
        }
    });
    afterAll(() => {
        fakeDbRows = [];
    });
    it('Should pass when both of arguments provided correctly', async () => {

        const fakePool = {
            query: vi.fn().mockResolvedValue([fakeDbRows])
        };
        const repo = new PostRepository(fakePool as any);
        const result = await repo.findAll(3);
        const [query, params] = fakePool.query.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain(`posts.visible_for = 'friends'`);
        expect(query).toContain(`posts.visible_for = 'private' AND posts.author_id=:userId`);
        expect(params).toEqual({userId: 3});
        expect(result).toContainEqual(expect.objectContaining({author_id: 3}));
    });
});

describe('findAll (empty)', () => {
    it('Should return null when there are no posts', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new PostRepository(fakePool as any);
        await expect(repo.findAll(3)).resolves.toBeNull();
    });
});

describe('getMorePosts', () => {
    it('Should pass the user id and the cursor to the query', async () => {
        const rows = [mockPostRow({id: 4, authorId: 3})];
        const fakePool = {
            query: vi.fn().mockResolvedValue([rows])
        };
        const repo = new PostRepository(fakePool as any);
        const result = await repo.getMorePosts(3, 5);
        const [query, params] = fakePool.query.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('posts.id < :lastPostId');
        expect(query).toContain('ORDER BY posts.id DESC');
        expect(query).toContain('LIMIT 3');
        expect(params).toEqual({userId: 3, lastPostId: 5});
        expect(result).toBe(rows);
    });
    it('Should pass a null cursor for the first page', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new PostRepository(fakePool as any);
        await repo.getMorePosts(3, null);
        expect(fakePool.query.mock.calls[0]![1]).toEqual({userId: 3, lastPostId: null});
    });
    it('Should only return posts the user is allowed to see', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new PostRepository(fakePool as any);
        await repo.getMorePosts(3, null);
        const [query] = fakePool.query.mock.calls[0] as [string];
        expect(query).toContain("posts.visible_for = 'public'");
        expect(query).toContain("posts.visible_for = 'friends'");
        expect(query).toContain("posts.visible_for = 'private' AND posts.author_id=:userId");
    });
});

describe('canInteract', () => {
    it('Should return true when a row is found', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[{1: 1}]])
        };
        const repo = new PostRepository(fakePool as any);
        await expect(repo.canInteract(4, 2)).resolves.toBe(true);
        expect(fakePool.query.mock.calls[0]![1]).toEqual({postId: 4, userId: 2});
    });
    it('Should return false when no row is found', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new PostRepository(fakePool as any);
        await expect(repo.canInteract(4, 2)).resolves.toBe(false);
    });
    it('Should never allow access to private posts of other users', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new PostRepository(fakePool as any);
        await repo.canInteract(4, 2);
        const [query] = fakePool.query.mock.calls[0] as [string];
        expect(query).not.toContain("'private'");
        expect(query).toContain('p.author_id = :userId');
    });
});
