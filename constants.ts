
import { WebinarConfig } from './types';

// Configuration for dates
// Note: Month is 0-indexed in JS Date (0 = Jan, 11 = Dec)
// Target: 22 Azar (Saturday) which is approx Dec 13, 2025
const WEBINAR_START = new Date(2025, 11, 13, 9, 0, 0); // Dec 13, 2025, 09:00
const WEBINAR_END = new Date(2025, 11, 15, 12, 0, 0);   // Dec 15, 2025, 12:00 (End of 3rd day)

// Certificate available 15 mins after end
// TEMPORARILY CHANGED FOR TESTING: Set to 1 minute ago so it is active immediately
const CERT_AVAILABLE = new Date(Date.now() - 60000); 
// Original logic: const CERT_AVAILABLE = new Date(WEBINAR_END.getTime() + 15 * 60000); 

export const CONFIG: WebinarConfig = {
    startTime: WEBINAR_START,
    endTime: WEBINAR_END,
    certificateAvailableTime: CERT_AVAILABLE,
};

export const IMAGES = {
    universityLogo: "https://abrehamrahi.ir/o/public/Ldn9iB7s/",
    signature: "https://abrehamrahi.ir/o/public/w3fRo68h/",
};

export const LINKS = {
    googleMeet: "https://meet.google.com/zxu-ovth-qee",
    gamerApp: "https://workshopgamer.netlify.app/",
    scholarIsaMohammadi: "https://scholar.google.com/citations?hl=en&user=StartHere",
    payment: "https://crc.modares.ac.ir/~regcrc", 
    poster: "https://abrehamrahi.ir/o/public/qz78nNzp/",
};