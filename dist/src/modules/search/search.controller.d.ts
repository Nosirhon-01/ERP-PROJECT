import { SearchService } from './search.service';
import { PaginationDto } from '../../dto/pagination.dto';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    getStudentsByRoomId(roomId: number, pagination: PaginationDto): Promise<{
        room: {
            id: number;
            name: string;
        };
        students: any[];
        total_students: number;
        skip: number;
        limit: number;
        pageCount: number;
    }>;
}
