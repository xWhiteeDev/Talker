import type {RowDataPacket} from "mysql2";
import type {Request, Response, NextFunction} from "express";

export interface ISearchRepository {
    get(userId:number,searchText: string, limit?: number): Promise<SearchResult[]>;
}

export interface ISearchService {
    get(userId:number,searchText: string, limit?: number): Promise<SearchResult[]>;
}
export interface ISearchController {
    getByCriteria(req: Request, res: Response, next: NextFunction): Promise<boolean>;
}

export interface SearchResult {
    id: number;
    full_name: string;
    type: string;
    avatar: string;
}
export interface SearchResultRow extends SearchResult, RowDataPacket {}
