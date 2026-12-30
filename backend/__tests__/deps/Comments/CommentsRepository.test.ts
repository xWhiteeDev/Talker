import {describe, expect, it, vi} from "vitest";
import {CommentsRepository} from "../../../dependencies/Comments/CommentsRepository.js";
import type {CommentInsertDTO} from "../../../dependencies/Comments/types.js";

describe('findByPost', () => {
    it('Should pass postId to WHERE clause', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await repo.findByPost(4, 2);
        expect(fakePool.query).toHaveBeenCalledWith(expect.stringContaining('WHERE c.post_id = :postId'), {postId: 4, userId: 2});
    });

    it('Should return null when comments not found', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.findByPost(4, 2)).resolves.toBe(null);
    });

    it('Should return comments when found', async () => {
        const rows = [{id: 1, post_id: 4}];
        const fakePool = {
            query: vi.fn().mockResolvedValue([rows])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.findByPost(4, 2)).resolves.toBe(rows);
    });
});

describe('findByUserId', () => {
    it('Should pass userId and postId to WHERE clause', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await repo.findByUserId(2, 4);
        expect(fakePool.query).toHaveBeenCalledWith(expect.stringContaining('WHERE user_id=:userId AND post_id=:postId'), {userId: 2, postId: 4});
    });

    it('Should return null when comments not found', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.findByUserId(2, 4)).resolves.toBe(null);
    });

    it('Should return comments when found', async () => {
        const rows = [{id: 1, user_id: 2, post_id: 4}];
        const fakePool = {
            query: vi.fn().mockResolvedValue([rows])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.findByUserId(2, 4)).resolves.toBe(rows);
    });
});

describe('findById', () => {
    it('Should pass userId and commentId to query', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await repo.findById(2, 9);
        expect(fakePool.query).toHaveBeenCalledWith(expect.stringContaining('WHERE c.id = :commentId'), {userId: 2, commentId: 9});
    });

    it('Should return null when comment not found', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.findById(2, 9)).resolves.toBeNull();
    });

    it('Should return comment when found', async () => {
        const row = {id: 9, postId: 4, comments: []};
        const fakePool = {
            query: vi.fn().mockResolvedValue([[row]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.findById(2, 9)).resolves.toBe(row);
    });
});

describe('findByParentId', () => {
    it('Should pass parentId to WHERE clause', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await repo.findByParentId(9);
        expect(fakePool.query).toHaveBeenCalledWith(expect.stringContaining('WHERE parent_id=:parentId'), {parentId: 9});
    });

    it('Should return null when comments not found', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.findByParentId(9)).resolves.toBe(null);
    });

    it('Should return comments when found', async () => {
        const rows = [{id: 10, parent_id: 9}];
        const fakePool = {
            query: vi.fn().mockResolvedValue([rows])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.findByParentId(9)).resolves.toBe(rows);
    });
});

describe('insertDocument', () => {
    const dto: CommentInsertDTO = {
        post_id: 4,
        user_id: 2,
        parent_id: 9,
        content: 'Nice post'
    };

    it('Should build query from allowed keys', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 1}])
        };
        const repo = new CommentsRepository(fakePool as any);
        await repo.insertDocument(dto);
        expect(fakePool.execute).toHaveBeenCalledWith(
            'INSERT INTO comments (post_id,user_id,parent_id,content) VALUES(:post_id,:user_id,:parent_id,:content)',
            dto
        );
    });

    it('Should skip keys which are not allowed', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 1}])
        };
        const repo = new CommentsRepository(fakePool as any);
        await repo.insertDocument({...dto, id: 100} as any);
        const [query, params] = fakePool.execute.mock.calls[0]!;
        expect(query).toBe('INSERT INTO comments (post_id,user_id,parent_id,content) VALUES(:post_id,:user_id,:parent_id,:content)');
        expect(params).not.toHaveProperty('id');
    });

    it('Should replace empty parent_id with null', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 1}])
        };
        const repo = new CommentsRepository(fakePool as any);
        await repo.insertDocument({...dto, parent_id: undefined} as any);
        expect(fakePool.execute).toHaveBeenCalledWith(expect.any(String), expect.objectContaining({parent_id: null}));
    });

    it('Should return the id of the inserted comment', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{insertId: 15}])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.insertDocument(dto)).resolves.toBe(15);
    });

    it('Should use the provided executor instead of the pool', async () => {
        const fakePool = {
            execute: vi.fn()
        };
        const executor = {
            execute: vi.fn().mockResolvedValue([{insertId: 3}])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.insertDocument(dto, executor as any)).resolves.toBe(3);
        expect(fakePool.execute).not.toHaveBeenCalled();
    });
});

describe('updateContent', () => {
    it('Should pass commentId and new content to query', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 1}])
        };
        const repo = new CommentsRepository(fakePool as any);
        await repo.updateContent(9, 'Edited');
        expect(fakePool.execute).toHaveBeenCalledWith(expect.stringContaining('SET content=:newContent WHERE id=:commentId'), {commentId: 9, newContent: 'Edited'});
    });

    it('Should return true when comment updated', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 1}])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.updateContent(9, 'Edited')).resolves.toBe(true);
    });

    it('Should return false when comment not updated', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 0}])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.updateContent(9, 'Edited')).resolves.toBe(false);
    });
});

describe('deleteDocument', () => {
    it('Should pass commentId to WHERE clause', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 1}])
        };
        const repo = new CommentsRepository(fakePool as any);
        await repo.deleteDocument(9);
        expect(fakePool.execute).toHaveBeenCalledWith(expect.stringContaining('WHERE id=:commentId'), {commentId: 9});
    });

    it('Should return true when comment deleted', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 1}])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.deleteDocument(9)).resolves.toBe(true);
    });

    it('Should return false when comment not deleted', async () => {
        const fakePool = {
            execute: vi.fn().mockResolvedValue([{affectedRows: 0}])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.deleteDocument(9)).resolves.toBe(false);
    });
});

describe('findCommentsForPostWithUser', () => {
    it('Should count all comments of the post (not only the ones of the user) and flag the interaction of the user', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[{comments: 7, is_user_interacted: 1}]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.findCommentsForPostWithUser(4, 2)).resolves.toEqual({comments: 7, is_user_interacted: 1});
        const [query, params] = fakePool.query.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('SELECT (SELECT COUNT(*) FROM comments as comment WHERE comment.post_id=:postId');
        expect(query).toContain('NOT EXISTS(SELECT 1 FROM blocked_accounts as ba WHERE ((ba.user_id=:userId AND ba.blocked_id=comment.user_id) OR (ba.user_id=comment.user_id AND ba.blocked_id=:userId))))');
        expect(params).toEqual({postId: 4, userId: 2});
    });
    it('Should return null when the query returns no row', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.findCommentsForPostWithUser(4, 2)).resolves.toBeNull();
    });
});

describe('findNext', () => {
    it('Should page by id (c.id < cursor), newest first, and pass the cursor and the limit', async () => {
        const rows = [{id: 4}];
        const fakePool = {
            query: vi.fn().mockResolvedValue([rows])
        };
        const repo = new CommentsRepository(fakePool as any);
        await expect(repo.findNext(4, 2, 5, 3)).resolves.toBe(rows);
        const [query, params] = fakePool.query.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain('c.id < :lastViewedCommentId');
        expect(query).toContain('ORDER BY c.id DESC');
        expect(query).toContain('LIMIT :supplyCount');
        expect(params).toEqual({postId: 4, userId: 2, lastViewedCommentId: 5, supplyCount: 3});
    });
    it('Should treat a null cursor as the first page', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await repo.findNext(4, 2, null, 5);
        const [query, params] = fakePool.query.mock.calls[0] as [string, Record<string, unknown>];
        expect(query).toContain(':lastViewedCommentId IS NULL OR');
        expect(params['lastViewedCommentId']).toBeNull();
    });
    it('Should return only top level comments of the post', async () => {
        const fakePool = {
            query: vi.fn().mockResolvedValue([[]])
        };
        const repo = new CommentsRepository(fakePool as any);
        await repo.findNext(4, 2, null, 5);
        const [query] = fakePool.query.mock.calls[0] as [string];
        expect(query).toContain('c.post_id = :postId AND c.parent_id IS NULL');
    });
});
