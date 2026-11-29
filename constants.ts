
import { WebinarConfig } from './types';

// Configuration for dates
// Note: Month is 0-indexed in JS Date (0 = Jan, 11 = Dec)
// Target: 6 Dey 1404 (Saturday) which is approx Dec 27, 2025
const WEBINAR_START = new Date(2025, 11, 27, 9, 0, 0); // Dec 27, 2025, 09:00
const WEBINAR_END = new Date(2025, 11, 29, 12, 0, 0);   // Dec 29, 2025, 12:00 (End of 3rd day)

// Certificate available immediately (enabled as requested)
const CERT_AVAILABLE = new Date(Date.now() - 1000); 

export const CONFIG: WebinarConfig = {
    startTime: WEBINAR_START,
    endTime: WEBINAR_END,
    certificateAvailableTime: CERT_AVAILABLE,
};

export const IMAGES = {
    universityLogo: "https://abrehamrahi.ir/o/public/Ldn9iB7s/",
    signature: "https://abrehamrahi.ir/o/public/w3fRo68h/",
    drMohammadi: "https://abrehamrahi.ir/o/public/zjOsNZKi/",
};

export const LINKS = {
    googleMeet: "https://meet.google.com/zxu-ovth-qee",
    gamerApp: "https://workshopgamer.netlify.app/",
    scholarIsaMohammadi: "https://scholar.google.com/citations?hl=en&user=StartHere",
    payment: "https://crc.modares.ac.ir/~regcrc", 
    poster: "https://abrehamrahi.ir/o/public/1AkYh1fA/",
    externalSurvey: "https://forms.office.com/Pages/ResponsePage.aspx?id=DQSIkWdsW0yxEjajBLZtrQAAAAAAAAAAAAN__j_n5OFUNEszTDFYSldKUlRDS1A0VzdJT0QwQUY2SS4u",
    website: "https://crc.modares.ac.ir/crc",
};
