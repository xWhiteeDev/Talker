import {describe, expect, it, vi} from 'vitest';
import {validateOtherUser} from '../../../dependencies/Friendship/friendshipMiddleware.js';

function createHttpMock(overrides: {}) {
  return {
    req: {...overrides},
    res: {},
    next: vi.fn(),
  };
}

describe('validateOtherUser', () => {
  it('should call next with an error when other_id is not a number', async () => {
    const http = createHttpMock({body: {data: {other_id: 'abc'}}}) as any;
    await validateOtherUser()(http.req, http.res, http.next);
    expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'The other_id param is not a number!'}));
  });

  it('should call next with an error when other_id is missing', async () => {
    const http = createHttpMock({body: {data: {}}}) as any;
    await validateOtherUser()(http.req, http.res, http.next);
    expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'The other_id param is not a number!'}));
  });

  it('should call next without arguments when other_id is a number', async () => {
    const http = createHttpMock({body: {data: {other_id: 5}}}) as any;
    await validateOtherUser()(http.req, http.res, http.next);
    expect(http.next).toHaveBeenCalledWith();
  });

  it('should accept numeric string as other_id', async () => {
    const http = createHttpMock({body: {data: {other_id: '5'}}}) as any;
    await validateOtherUser()(http.req, http.res, http.next);
    expect(http.next).toHaveBeenCalledWith();
  });
});
