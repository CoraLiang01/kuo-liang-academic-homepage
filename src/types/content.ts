export type PublicationStatus = 'Major Revision at Operations Research' | 'Under Review at Operations Research' | 'Working Paper';
export type PublicationLink = { type: 'SSRN' | 'PDF' | 'Code' | 'Project'; url: string };
export type Publication = { title: string; authors?: string[]; venue?: string; status: PublicationStatus; year?: number; abstract?: string; links: PublicationLink[]; featured: boolean; group: 'review' | 'working' };
export type Profile = { name: string; title: string; institution: string; jointProgram: string; bio: string; interests: string[]; email?: string; googleScholar?: string; github?: string; linkedin?: string; photo?: string; cv?: string };
export type Education = { institution: string; position: string; detail: string }[];
