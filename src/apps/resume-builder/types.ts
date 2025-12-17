export interface Resume {
    id: string;
    title: string;
    lastModified: string;
    content: {
        personalInfo: {
            fullName: string;
            email: string;
            phone: string;
            linkedin?: string;
            website?: string;
        };
        experience: Experience[];
        education: Education[];
        skills: string[];
    };
}

export interface Experience {
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate?: string;
    current: boolean;
    description: string;
}

export interface Education {
    id: string;
    institution: string;
    degree: string;
    fieldOfStudy: string;
    startDate: string;
    endDate?: string;
}
