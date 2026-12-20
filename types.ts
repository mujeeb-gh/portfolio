export interface ProjectLinks {
  github?: string;
  live?: string;
  writeup?: string;
  doi?: string;
}

export interface ProjectSection {
  heading: string;
  paragraphs: string[];
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  context: string;
  traction?: string;
  video?: string; // YouTube id of the demo, shown as an embed
  stack: string;
  links?: ProjectLinks;
  sections?: ProjectSection[]; // present => gets a page at /projects/<id>/
}

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  platform: string;
  date: string;
  url: string;
}
