import { Event } from "./event";

export interface Group {
    id: number | null;
    name: string;
    events: Event[];
}