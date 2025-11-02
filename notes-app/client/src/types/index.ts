export interface Note {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    updatedAt?: string;
    pinned?: boolean;
}

export interface LocalNote {
    id: string;
    title: string;
    content: string;
}