import type {ISearchRepository, SearchResult, ISearchService} from './types.js';
import {isNumberCorrect} from "../../helpers/char.js";

class SearchService implements ISearchService {
  constructor(private searchRepository: ISearchRepository) { }
  async get(userId:number,searchText: string, limit = 5): Promise<SearchResult[]> {
    const isLimitValid = isNumberCorrect(limit)
    if (!isLimitValid) return []
    return this.searchRepository.get(userId,searchText, limit);
  }
}
export {SearchService};
