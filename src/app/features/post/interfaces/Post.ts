export interface Post {
    id: number;
    title: string;
    body: string;
    userId: number;
}

export interface PostRequest {
    id: number;
    title: string;
    body: string;
    userId: number;
}

export interface PostResponse {
    success: boolean;
    status: number;
    message: string;
}