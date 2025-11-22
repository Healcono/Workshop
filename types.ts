export interface Participant {
    id: string;
    name: string;
    university: string;
    registeredAt: Date;
}

export interface WebinarConfig {
    startTime: Date;
    endTime: Date;
    certificateAvailableTime: Date;
}

export interface FeedbackData {
    rating: number;
    comment: string;
}