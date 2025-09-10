
export interface Requirements {
    [role: string]: {
        [dayType: string]: { // 'weekdays', 'weekends', 'holidays'
            [shiftType: string]: number; // 'D', 'N'
        }
    }
}

export interface SiteRequirements {
    name: string;
    requirements: Requirements;
}
