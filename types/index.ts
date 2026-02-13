
export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  image: string;
  date: string;
  tags: string[];
  outcomes: string[];
  metrics: {
    label: string;
    value: string;
  }[];
}

export interface Stat {
  label: string;
  value: string;
  icon: string;
}
