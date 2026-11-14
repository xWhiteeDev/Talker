import {ErrorHandler} from '../../handlers/errorHandler.js';
import type {ISearchRepository, SearchResult, ISearchService} from './types.js';

class SearchService implements ISearchService {
  constructor(private searchRepository: ISearchRepository) { }
  async get(searchText: string, limit = 5): Promise<SearchResult[]> {
    if (!searchText || typeof searchText !== 'string' || searchText.trim().length == 0) {
      throw new ErrorHandler('Invalid search text', 400);
    }
    return this.searchRepository.get(searchText, limit);
  }
}
export {SearchService};
