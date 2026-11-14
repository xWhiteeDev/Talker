import {describe, expect, it, vi} from "vitest";
import {CommentsService} from "../../../dependencies/Comments/CommentsService.js";
import type {CommentInsertDTO} from "../../../dependencies/Comments/types.js";

const makeService = (repo: Record<string, unknown> = {}, post: Record<string, unknown> = {}) => {
    const postService = {
        canUserInteract: vi.fn().mockResolvedValue(true),
        findById: vi.fn().mockResolvedValue({id: 4}),
        ...post
    };
    return {service: new CommentsService(repo as any, postService as any), postService};
};

describe('findCommentsByPost', () => {
    it('Should return null without querying comments when the user cannot interact with the post', async () => {
        const fakeRepo = {findByPost: vi.fn()};
        const {service, postService} = makeService(fakeRepo, {canUserInteract: vi.fn().mockResolvedValue(false)});
        await expect(service.findCommentsByPost(4, 2)).resolves.toBeNull();
        expect(postService.canUserInteract).toHaveBeenCalledWith(4, 2);
        expect(fakeRepo.findByPost).not.toHaveBeenCalled();
    });

    it('Should return empty array when comments not found', async () => {
        const fakeRepo = {findByPost: vi.fn().mockResolvedValue(null)};
        const {service} = makeService(fakeRepo);
        await expect(service.findCommentsByPost(4, 2)).resolves.toEqual([]);
        expect(fakeRepo.findByPost).toHaveBeenCalledWith(4, 2);
    });

    it('Should return comments when found', async () => {
        const rows = [{id: 1}];
        const {service} = makeService({findByPost: vi.fn().mockResolvedValue(rows)});
        await expect(service.findCommentsByPost(4, 2)).resolves.toBe(rows);
    });
});

describe('findUserCommentsByPostId', () => {
    it('Should return empty array when comments not found', async () => {
        const fakeRepo = {findByPost: vi.fn().mockResolvedValue(null)};
        const {service} = makeService(fakeRepo);
        await expect(service.findUserCommentsByPostId(4, 2)).resolves.toEqual([]);
        expect(fakeRepo.findByPost).toHaveBeenCalledWith(4, 2);
    });

    it('Should return comments when found', async () => {
        const rows = [{id: 1}];
        const {service} = makeService({findByPost: vi.fn().mockResolvedValue(rows)});
        await expect(service.findUserCommentsByPostId(4, 2)).resolves.toBe(rows);
    });
});

describe('findCommentByCommentId', () => {
    it('Should return null when comment not found', async () => {
        const fakeRepo = {findById: vi.fn().mockResolvedValue(undefined)};
        const {service, postService} = makeService(fakeRepo);
        await expect(service.findCommentByCommentId(2, 9)).resolves.toBeNull();
        expect(fakeRepo.findById).toHaveBeenCalledWith(2, 9);
        expect(postService.canUserInteract).not.toHaveBeenCalled();
    });

    it('Should return null when the user cannot interact with the parent post', async () => {
        const fakeRepo = {findById: vi.fn().mockResolvedValue({id: 9, post_id: 4})};
        const {service, postService} = makeService(fakeRepo, {canUserInteract: vi.fn().mockResolvedValue(false)});
        await expect(service.findCommentByCommentId(2, 9)).resolves.toBeNull();
        expect(postService.canUserInteract).toHaveBeenCalledWith(4, 2);
    });

    it('Should return comment when found and accessible', async () => {
        const row = {id: 9, post_id: 4};
        const {service} = makeService({findById: vi.fn().mockResolvedValue(row)});
        await expect(service.findCommentByCommentId(2, 9)).resolves.toBe(row);
    });
});

describe('findCommentsByParentId', () => {
    it('Should return empty array when comments not found', async () => {
        const fakeRepo = {findByParentId: vi.fn().mockResolvedValue(null)};
        const {service} = makeService(fakeRepo);
        await expect(service.findCommentsByParentId(9)).resolves.toEqual([]);
        expect(fakeRepo.findByParentId).toHaveBeenCalledWith(9);
    });

    it('Should return comments when found', async () => {
        const rows = [{id: 10, parent_id: 9}];
        const {service} = makeService({findByParentId: vi.fn().mockResolvedValue(rows)});
        await expect(service.findCommentsByParentId(9)).resolves.toBe(rows);
    });
});

describe('findNextComments', () => {
    it('Should return null when the user cannot interact with the post', async () => {
        const fakeRepo = {findNext: vi.fn()};
        const {service} = makeService(fakeRepo, {canUserInteract: vi.fn().mockResolvedValue(false)});
        await expect(service.findNextComments(4, 2, 5)).resolves.toBeNull();
        expect(fakeRepo.findNext).not.toHaveBeenCalled();
    });

    it('Should return an empty list (not null) when there are no more comments', async () => {
        const {service} = makeService({findNext: vi.fn().mockResolvedValue([])});
        await expect(service.findNextComments(4, 2, 5)).resolves.toEqual([]);
    });

    it('Should accept a null cursor for the first page', async () => {
        const fakeRepo = {findNext: vi.fn().mockResolvedValue([{id: 9}])};
        const {service} = makeService(fakeRepo);
        await service.findNextComments(4, 2, null, 5);
        expect(fakeRepo.findNext).toHaveBeenCalledWith(4, 2, null, 5);
    });

    it('Should pass the cursor and the default supply count of 5', async () => {
        const rows = [{id: 3}];
        const fakeRepo = {findNext: vi.fn().mockResolvedValue(rows)};
        const {service} = makeService(fakeRepo);
        await expect(service.findNextComments(4, 2, 5)).resolves.toBe(rows);
        expect(fakeRepo.findNext).toHaveBeenCalledWith(4, 2, 5, 5);
    });

    it('Should pass a custom supply count', async () => {
        const fakeRepo = {findNext: vi.fn().mockResolvedValue([{id: 3}])};
        const {service} = makeService(fakeRepo);
        await service.findNextComments(4, 2, 5, 2);
        expect(fakeRepo.findNext).toHaveBeenCalledWith(4, 2, 5, 2);
    });
});

describe('findCommentsForPostWithUser', () => {
    it('Should return null when the user cannot interact with the post', async () => {
        const fakeRepo = {findCommentsForPostWithUser: vi.fn()};
        const {service} = makeService(fakeRepo, {canUserInteract: vi.fn().mockResolvedValue(false)});
        await expect(service.findCommentsForPostWithUser(4, 2)).resolves.toBeNull();
        expect(fakeRepo.findCommentsForPostWithUser).not.toHaveBeenCalled();
    });

    it('Should return the repository result', async () => {
        const info = {comments: 3, isUserInteracted: 1};
        const {service} = makeService({findCommentsForPostWithUser: vi.fn().mockResolvedValue(info)});
        await expect(service.findCommentsForPostWithUser(4, 2)).resolves.toBe(info);
    });
});

describe('insertComment', () => {
    const dto: CommentInsertDTO = {post_id: 4, user_id: 2, parent_id: null, content: 'Nice post'};
    const created = {id: 15, postId: 4};
    const state = {comments: 1, isUserInteracted: 1};

    it('Should throw when the user cannot see the post and insert nothing', async () => {
        const fakeRepo = {insertDocument: vi.fn()};
        const {service, postService} = makeService(fakeRepo, {findById: vi.fn().mockResolvedValue(null)});
        await expect(service.insertComment(dto)).rejects.toMatchObject({message: 'Failed to get post', code: 400});
        expect(postService.findById).toHaveBeenCalledWith(2, 4);
        expect(fakeRepo.insertDocument).not.toHaveBeenCalled();
    });

    it('Should throw when insert failed', async () => {
        const fakeRepo = {insertDocument: vi.fn().mockResolvedValue(undefined)};
        const {service} = makeService(fakeRepo);
        await expect(service.insertComment(dto)).rejects.toMatchObject({message: 'Failed to insert comment', code: 400});
        expect(fakeRepo.insertDocument).toHaveBeenCalledWith(dto, undefined);
    });

    it('Should return null when the created comment cannot be read back', async () => {
        const fakeRepo = {
            insertDocument: vi.fn().mockResolvedValue(15),
            findById: vi.fn().mockResolvedValue(null),
            findCommentsForPostWithUser: vi.fn().mockResolvedValue(state)
        };
        const {service} = makeService(fakeRepo);
        await expect(service.insertComment(dto)).resolves.toBeNull();
    });

    it('Should return the new comment together with the actual post state', async () => {
        const fakeRepo = {
            insertDocument: vi.fn().mockResolvedValue(15),
            findById: vi.fn().mockResolvedValue(created),
            findCommentsForPostWithUser: vi.fn().mockResolvedValue(state)
        };
        const {service} = makeService(fakeRepo);
        await expect(service.insertComment(dto)).resolves.toEqual({comment: created, actualState: state});
        expect(fakeRepo.findById).toHaveBeenCalledWith(2, 15);
        expect(fakeRepo.findCommentsForPostWithUser).toHaveBeenCalledWith(4, 2);
    });
});

describe('updateCommentContent', () => {
    it('Should return false when update failed', async () => {
        const fakeRepo = {updateContent: vi.fn().mockResolvedValue(false)};
        const {service} = makeService(fakeRepo);
        await expect(service.updateCommentContent(9, 'Edited')).resolves.toBe(false);
        expect(fakeRepo.updateContent).toHaveBeenCalledWith(9, 'Edited', undefined);
    });

    it('Should return true when comment updated', async () => {
        const {service} = makeService({updateContent: vi.fn().mockResolvedValue(true)});
        await expect(service.updateCommentContent(9, 'Edited')).resolves.toBe(true);
    });
});

describe('deleteComment', () => {
    it('Should return false when delete failed', async () => {
        const fakeRepo = {deleteDocument: vi.fn().mockResolvedValue(false)};
        const {service} = makeService(fakeRepo);
        await expect(service.deleteComment(9)).resolves.toBe(false);
        expect(fakeRepo.deleteDocument).toHaveBeenCalledWith(9, undefined);
    });

    it('Should return true when comment deleted', async () => {
        const {service} = makeService({deleteDocument: vi.fn().mockResolvedValue(true)});
        await expect(service.deleteComment(9)).resolves.toBe(true);
    });
});

describe('isCommentChildOf', () => {
    it('Should delegate to the repository', async () => {
        const fakeRepo = {isChildOf: vi.fn().mockResolvedValue(true)};
        const {service} = makeService(fakeRepo);
        await expect(service.isCommentChildOf(4, 9)).resolves.toBe(true);
        expect(fakeRepo.isChildOf).toHaveBeenCalledWith(4, 9);
    });

    it('Should return false when the comment does not belong to the post', async () => {
        const {service} = makeService({isChildOf: vi.fn().mockResolvedValue(false)});
        await expect(service.isCommentChildOf(4, 9)).resolves.toBe(false);
    });
});
