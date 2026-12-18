export interface Description {
  header?: string;
  alinea1?: string;
  alinea2?: string;
}

export interface Features {
  header?: string;
  alinea1?: string;
  alinea2?: string;
}

export interface Project {
  id: string;
  name: string;
  thumb: string;
  description: Description[];
  images: string[];
  title: string;
  features: Features[]
  stack: string[];
  demo: string;
}
