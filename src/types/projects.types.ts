export interface Paragraph {
  header: string;
  text: string;
}

export interface Project {
  id: string;
  name: string;
  thumb: string;
  paragraphs: Paragraph[];
  images: string[];
  title: string;
  link: string;
  stack: string[];
  demo: string;
}
