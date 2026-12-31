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
  it('should call next with an error when profileId is not a number', async () => {
    const http = createHttpMock({body: {profileId: 'abc'}}) as any;
    await validateOtherUser()(http.req, http.res, http.next);
    expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'The profileId param is not a number!'}));
  });

  it('should call next with an error when profileId is missing', async () => {
    const http = createHttpMock({body: {}}) as any;
    await validateOtherUser()(http.req, http.res, http.next);
    expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'The profileId param is not a number!'}));
  });

  it('should call next without arguments when profileId is a number', async () => {
    const http = createHttpMock({body: {profileId: 5}}) as any;
    await validateOtherUser()(http.req, http.res, http.next);
    expect(http.next).toHaveBeenCalledWith();
  });

  it('should accept numeric string as profileId', async () => {
    const http = createHttpMock({body: {profileId: '5'}}) as any;
    await validateOtherUser()(http.req, http.res, http.next);
    expect(http.next).toHaveBeenCalledWith();
  });
});
