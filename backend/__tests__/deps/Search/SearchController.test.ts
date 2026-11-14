import {beforeEach, describe, expect, it, vi} from "vitest";
import {SearchController} from "../../../dependencies/Search/SearchController.js";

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
    vi.spyOn(console, 'error').mockImplementation(() => {});
});

describe('getByCriteria', () => {
    it('Should call next with 401 when currentUser is missing', async () => {
        const fakeService = {get: vi.fn()};
        const http = createHttpMock({currentUser: undefined, query: {search: 'Max'}}) as any;
        const controller = new SearchController(fakeService as any);
        const result = await controller.getByCriteria(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Unauthorised', code: 401}));
        expect(fakeService.get).not.toHaveBeenCalled();
        expect(result).toBe(false);
    });

    it('Should pass the search text from the query to the service', async () => {
        const fakeService = {get: vi.fn().mockResolvedValue([])};
        const http = createHttpMock({currentUser: {id: 3}, query: {search: 'Max Harris'}}) as any;
        const controller = new SearchController(fakeService as any);
        await controller.getByCriteria(http.req, http.res, http.next);
        expect(fakeService.get).toHaveBeenCalledWith('Max Harris', 5);
    });

    it('Should respond with the found results', async () => {
        const found = [{id: 1, full_name: 'Max Harris', type: 'people'}];
        const fakeService = {get: vi.fn().mockResolvedValue(found)};
        const http = createHttpMock({currentUser: {id: 3}, query: {search: 'Max'}}) as any;
        const controller = new SearchController(fakeService as any);
        const result = await controller.getByCriteria(http.req, http.res, http.next);
        expect(http.res.json).toHaveBeenCalledWith({success: true, data: found});
        expect(http.next).not.toHaveBeenCalled();
        expect(result).toBe(true);
    });

    it('Should pass service errors (invalid text, not found) to next', async () => {
        const error = Object.assign(new Error('Invalid search text'), {code: 400});
        const fakeService = {get: vi.fn().mockRejectedValue(error)};
        const http = createHttpMock({currentUser: {id: 3}, query: {}}) as any;
        const controller = new SearchController(fakeService as any);
        const result = await controller.getByCriteria(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(error);
        expect(http.res.json).not.toHaveBeenCalled();
        expect(result).toBe(false);
    });

    it('Should pass a custom limit to the service', async () => {
        const fakeService = {get: vi.fn().mockResolvedValue([])};
        const http = createHttpMock({currentUser: {id: 3}, query: {search: 'Max', limit: '20'}}) as any;
        await new SearchController(fakeService as any).getByCriteria(http.req, http.res, http.next);
        expect(fakeService.get).toHaveBeenCalledWith('Max', 20);
    });

    it('Should cap the limit at 50', async () => {
        const fakeService = {get: vi.fn().mockResolvedValue([])};
        const http = createHttpMock({currentUser: {id: 3}, query: {search: 'Max', limit: '100000'}}) as any;
        await new SearchController(fakeService as any).getByCriteria(http.req, http.res, http.next);
        expect(fakeService.get).toHaveBeenCalledWith('Max', 50);
    });

    it.each([['abc'], ['0'], ['-1'], ['2.5']])('Should respond 400 for limit=%s', async (limit) => {
        const fakeService = {get: vi.fn()};
        const http = createHttpMock({currentUser: {id: 3}, query: {search: 'Max', limit}}) as any;
        await new SearchController(fakeService as any).getByCriteria(http.req, http.res, http.next);
        expect(http.next).toHaveBeenCalledWith(expect.objectContaining({message: 'Invalid limit', code: 400}));
        expect(fakeService.get).not.toHaveBeenCalled();
    });
});
