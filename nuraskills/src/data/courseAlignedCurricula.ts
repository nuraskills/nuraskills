export type CourseAlignedUnit = {
  section: string;
  lessons: number;
  moduleIndex: number;
  scope: string[];
};

type SectionInput = [number, string, number, string[]];

const aligned: Record<string, SectionInput[]> = {
  javascript: [
    [0, 'Fundamentals', 77, ['runtime and syntax','variables and values','operators and expressions']],
    [1, 'Logic & Flow', 65, ['conditions and loops','functions and scope','arrays and objects']],
    [1, 'TypeScript Foundations', 73, ['static types','interfaces and generics','typed application boundaries']],
    [3, 'Object-Oriented Programming', 56, ['prototypes and classes','encapsulation and composition','object-oriented design']]
  ],
  typescript: [
    [9, 'TypeScript Foundations', 73, ['type annotations and inference','interfaces and unions','generics and typed APIs']]
  ],
  react: [
    [0, 'React Fundamentals', 42, ['components and JSX','props and state','hooks and component lifecycle']],
    [1, 'Next.js Essentials', 47, ['routing and rendering','server and client components','data loading and deployment']]
  ],
  sql: [
    [0, 'SQL Fundamentals', 72, ['relational data and SELECT','filtering, sorting and aggregation','joins and subqueries']],
    [4, 'Beyond the Basics', 27, ['data definition and modification','constraints and transactions','query reasoning and database practice']]
  ],
  html: [
    [0, 'HTML Fundamentals', 60, ['document structure and semantic elements','forms, media and accessibility']],
    [1, 'Styling with CSS', 76, ['selectors and cascade','box model and layout','responsive styling']],
    [1, 'CSS Mastery', 43, ['flexbox and grid','transitions and animation','maintainable styling systems']],
    [2, 'Practical Frontend', 35, ['accessible page composition','responsive interface implementation']],
    [4, 'JavaScript in Action', 27, ['DOM interaction','events and browser behavior']]
  ],
  java: [
    [0, 'Java Fundamentals', 73, ['program structure and types','expressions and methods','arrays and strings']],
    [1, 'Logic & Flow', 59, ['conditions and iteration','collections and problem solving','exceptions and files']],
    [5, 'Object-Oriented Programming', 87, ['classes and objects','inheritance and interfaces','encapsulation and polymorphism']]
  ],
  go: [
    [0, 'Go Fundamentals', 109, ['program structure and types','functions, pointers and collections','packages and error handling']],
    [1, 'Logic & Flow', 68, ['conditions and iteration','algorithms and data handling','concurrency foundations']],
    [5, 'Go Types and Design', 107, ['structs and methods','interfaces and composition','goroutines and channels']]
  ],
  rust: [
    [0, 'Rust Fundamentals', 75, ['ownership and values','variables, functions and data types','collections and error handling']],
    [1, 'Logic & Flow', 66, ['control flow and pattern matching','borrowing and lifetimes','iterators and functional patterns']],
    [5, 'Rust Abstraction and Design', 61, ['structs and enums','traits and generics','safe systems design']]
  ]
};

export function getCourseAlignedUnits(pathId: string, moduleIndex: number): CourseAlignedUnit[] {
  return (aligned[pathId] || []).filter((unit) => unit[0] === moduleIndex).map((unit) => ({
    moduleIndex: unit[0], section: unit[1], lessons: unit[2], scope: unit[3]
  }));
}

export function getCourseAlignedTotals(pathId: string) {
  return (aligned[pathId] || []).reduce((total, unit) => ({
    sections: total.sections + 1,
    lessons: total.lessons + unit[2]
  }), { sections: 0, lessons: 0 });
}

export const courseAlignedPathIds = Object.keys(aligned);
