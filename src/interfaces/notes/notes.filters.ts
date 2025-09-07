import { log } from "console"
import { Note as NoteInterface} from "./note.interface";

export interface NotesFiltersInterface {
    start_date:string,
    end_date:string
    filter: string
}

export class NotesFiltersClass {

    constructor(){
    }

    
    createFilters(query:any): NotesFiltersInterface|null {
                    
        if (query.filter == 'false') {
            return null
        }

        let filters:NotesFiltersInterface = {
            start_date: "",
            end_date: "",
            filter: ''
        }
    
        switch (query.start_date) {
            case '':
                break;
            default:
                filters.start_date = ` AND n.fecha >= '${query.start_date}'`
                break;
        }
    
        switch (query.end_date) {
            case '':
                break;
            default:
                filters.end_date = `AND  n.fecha <= '${query.end_date}'`
                break;
        }
    
        return filters
    }
}