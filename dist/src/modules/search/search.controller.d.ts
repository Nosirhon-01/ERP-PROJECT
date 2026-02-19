import { SearchService } from './search.service';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    getStudentsByRoomId(roomId: number): Promise<{
        room: {
            id: number;
            name: string;
        };
        students: any[];
        total_students: number;
    }>;
}
