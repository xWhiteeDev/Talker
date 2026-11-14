import {describe, expect, it, vi} from "vitest";
import {SearchService} from "../../../dependencies/Search/SearchService.js";

describe('get', () => {
    it.each([
        ['empty text', ''],
        ['only whitespaces', '   \n\t '],
        ['undefined', undefined],
        ['a number', 123],
        ['an array', ['Max']],
        ['an object', {a: 1}],
    ])('Should throw 400 and not query the repository when text is %s', async (_name, text) => {
        const fakeRepo = {get: vi.fn()};
        const service = new SearchService(fakeRepo as any);
        await expect(service.get(text as any)).rejects.toMatchObject({message: 'Invalid search text', code: 400});
        expect(fakeRepo.get).not.toHaveBeenCalled();
    });

    it('Should return an empty list (not an error) when nothing was found', async () => {
        const fakeRepo = {get: vi.fn().mockResolvedValue([])};
        const service = new SearchService(fakeRepo as any);
        await expect(service.get('Zzz')).resolves.toEqual([]);
    });

    it('Should return the repository result with the default limit of 5', async () => {
        const found = [{id: 1, full_name: 'Max Harris', type: 'people'}];
        const fakeRepo = {get: vi.fn().mockResolvedValue(found)};
        const service = new SearchService(fakeRepo as any);
        await expect(service.get('Max')).resolves.toBe(found);
        expect(fakeRepo.get).toHaveBeenCalledWith('Max', 5);
    });

    it('Should pass a custom limit to the repository', async () => {
        const fakeRepo = {get: vi.fn().mockResolvedValue([])};
        await new SearchService(fakeRepo as any).get('Max', 20);
        expect(fakeRepo.get).toHaveBeenCalledWith('Max', 20);
    });
});
