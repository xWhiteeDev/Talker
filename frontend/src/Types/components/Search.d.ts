export interface SearchResult {
  id: number;
  full_name: string;
  avatar: string | null;
  type: 'people' | 'group' | 'news' | 'company' | 'politics';
}
