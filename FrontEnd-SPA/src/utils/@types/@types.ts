export interface Challenge {
    id_challenge: number;
    id_games: number;
    id_status: number;
    id_user: number;
    date_open: Date;
    date_finish: Date;
    name: string;
    description: string;
    created_by: User;
    rules_games: string;
    status: Status;
}

export interface User {
    id: number;
    pseudo: string;
}

export interface Status {
    id_status: number;
    name: string;
}