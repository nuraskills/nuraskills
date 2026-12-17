export type CourseAlignedUnit = {
  section: string;
  lessons: number;
  moduleIndex: number;
  scope: string[];
  lessonGroups?: { title: string; lessons: string[] }[];
};

type SectionInput = [number, string, number, string[]];

const stylingWithCssLessonGroups = [["CSS Foundations",["How browsers apply a style sheet","Anatomy of a CSS rule","Writing selectors and declarations","Adding CSS comments","Connecting a stylesheet to an HTML document"]],["Ways to Apply Styles",["Styling an element inline","Writing an embedded style block","Linking an external stylesheet","Build a first styled component"]],["Selecting Elements",["Read a selector and its target","Target elements by tag","Reuse class selectors","Target a unique element by ID","Combine selectors in one rule","Apply a universal reset","Build a selector-based page theme"]],["Typography for Interfaces",["Set readable text colors","Choose and load font families","Establish a type scale","Control font weight","Align text to a layout","Decorate and emphasize text","Create a consistent heading system","Style a complete article excerpt"]],["Color Systems and Surfaces",["Set a component background","Use hexadecimal color values","Specify colors with RGB","Create translucent surfaces with alpha","Build a coordinated color palette"]],["Cafe Menu Build",["Lay out the menu content","Style menu headings and descriptions","Finish the menu's visual hierarchy"]],["Understanding the Box Model",["Inspect the content box","Add inner spacing with padding","Control outer spacing with margins","Define visible borders","Set element dimensions","Diagnose spacing with the box model"]],["Sizing and Containment",["Compare content-box and border-box sizing","Shape corners with radius values","Control overflowing content","Add depth with shadows","Build a balanced card component"]],["Flexible Row and Column Layouts",["Understand a flex formatting context","Choose the main axis","Distribute free space between items","Align items across the cross axis","Center content in a container","Build a responsive navigation row"]],["Login Form Build",["Style the form canvas","Create a focused form panel","Design accessible input fields","Polish the submit action"]],["Positioning and Page Flow",["Compare block and inline flow","Position elements within a containing block","Offset an element with relative positioning","Place an element with absolute positioning","Keep an element fixed to the viewport","Control stacking with z-index","Compose a layered interface"]],["Responsive Layout Foundations",["Explain viewport-based layouts","Configure the mobile viewport","Create fluid widths and max-width constraints","Use viewport-relative dimensions","Adapt layouts with media queries","Scale images within their containers"]],["Responsive Landing Page Build",["Create a compact navigation","Design the introductory hero","Compose an about section","Build a contact area","Verify viewport behavior","Add breakpoint-specific refinements"]],["CSS Skills Check",["Arrange interface elements into a clear layout","Style a media and content list","Create a polished invitation card","Build a floating status notification"]]] as unknown as { title: string; lessons: string[] }[];

const aligned: Record<string, SectionInput[]> = {
  javascript: [
    [0, 'Fundamentals', 77, ['runtime and syntax','variables and values','operators and expressions']],
    [1, 'Logic & Flow', 65, ['conditions and loops','functions and scope','arrays and objects']],
    [9, 'TypeScript Foundations', 73, ['static types','interfaces and generics','typed application boundaries']],
    [3, 'Object-Oriented Programming', 56, ['prototypes and classes','encapsulation and composition','object-oriented design']]
  ],
  typescript: [
    [1, 'TypeScript Foundations', 73, ['type annotations and inference','interfaces and unions','generics and typed APIs']]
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
    [2, 'JavaScript in Action', 27, ['DOM interaction','events and browser behavior']]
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
  ],
  'node-js': [
    [1, 'Node.js Basics', 33, ['runtime and modules','asynchronous server code','processes and configuration']],
    [2, 'Express Basics', 23, ['routing and middleware','request validation and error handling']],
    [2, 'REST APIs', 25, ['resource-oriented API design','status codes and API contracts']],
    [3, 'Databases with MongoDB', 29, ['document data modeling','queries and persistence']],
    [4, 'Auth and Security', 24, ['authentication and authorization','secure session and token handling']],
    [5, 'TypeScript and NestJS', 24, ['typed server applications','dependency injection and modular services']]
  ],
  'next-js': [
    [1, 'Next.js Essentials', 47, ['routing and layouts','server rendering and data loading','server and client component boundaries']]
  ],
  php: [
    [0, 'PHP Fundamentals', 71, ['syntax, values and expressions','functions and data structures']],
    [1, 'Logic & Flow', 68, ['conditions and iteration','errors, files and practical problem solving']],
    [5, 'Object-Oriented PHP', 91, ['classes and objects','inheritance and interfaces','composition and application design']]
  ],
  ruby: [
    [0, 'Ruby Fundamentals', 88, ['syntax and dynamic values','collections and methods']],
    [1, 'Logic & Flow', 56, ['conditions and iteration','blocks and enumerable workflows']],
    [5, 'Object-Oriented Ruby', 57, ['classes and objects','modules and composition','object-oriented design']]
  ],
  kotlin: [
    [0, 'Kotlin Fundamentals', 93, ['types and expressions','functions and null safety']],
    [1, 'Logic & Flow', 63, ['conditions and loops','collections and functional patterns']],
    [5, 'Object-Oriented Kotlin', 57, ['classes and interfaces','inheritance and data classes']]
  ],
  'swift-and-swiftui': [
    [0, 'Swift Fundamentals', 86, ['values and types','functions and collections']],
    [1, 'Logic & Flow', 56, ['control flow and optionals','collections and error handling']],
    [5, 'Object-Oriented Swift', 57, ['structures, classes and protocols','composition and value semantics']],
    [3, 'SwiftUI Foundations', 50, ['declarative views and state','navigation and data-driven interfaces']]
  ],
  dart: [
    [0, 'Dart Fundamentals', 94, ['types and expressions','functions and collections']],
    [1, 'Logic & Flow', 65, ['conditions and iteration','asynchronous programming']],
    [5, 'Object-Oriented Dart', 110, ['classes and constructors','mixins and interfaces','generics and application design']]
  ],
  flutter: [
    [1, 'Your First App', 32, ['project structure and widgets','running and inspecting an app']],
    [2, 'Making It Interactive', 34, ['events and user input','stateful interactions']],
    [2, 'Lists and Screens', 33, ['lists and navigation','screen composition']],
    [3, 'Layout That Fits', 30, ['responsive layout','constraints and adaptive composition']],
    [4, 'State Management', 27, ['local and shared state','state lifecycle and data flow']],
    [4, 'Data and the Network', 27, ['HTTP requests and serialization','loading and error states']],
    [6, 'Projects', 36, ['integrated app architecture','testing and release preparation']]
  ],
  'c-programming': [
    [0, 'C Fundamentals', 63, ['program structure and types','operators, arrays and strings']],
    [1, 'Logic & Flow', 63, ['conditions and loops','functions and pointers']],
    [5, 'C Structures and Design', 61, ['structs and memory layout','modular program design','safe resource handling']]
  ],
  c: [
    [0, 'C++ Fundamentals', 74, ['types and expressions','functions, arrays and strings']],
    [1, 'Logic & Flow', 56, ['conditions and iteration','pointers and algorithms']],
    [5, 'Object-Oriented C++', 104, ['classes and object lifetime','inheritance and polymorphism','templates and standard library']]
  ],
  'c-and-asp-net-core': [
    [0, 'C# Fundamentals', 70, ['types and expressions','methods, strings and collections']],
    [1, 'Logic & Flow', 66, ['conditions and iteration','exceptions and files']],
    [5, 'Object-Oriented C#', 70, ['classes and objects','interfaces and inheritance','encapsulation and design']]
  ],
  'r-programming': [
    [0, 'R Fundamentals', 78, ['vectors and data types','functions and data structures']],
    [1, 'Logic & Flow', 64, ['control flow and iteration','data transformation and analysis']],
    [5, 'R Programming Design', 57, ['functions and reusable analysis','object systems and package workflows']]
  ],
  'power-bi': [
    [1, 'Power BI Basics', 28, ['data import and modeling','reports and visual encoding']],
    [3, 'DAX with CALCULATE', 24, ['filter context','measures and reusable calculations']],
    [4, 'Time Intelligence', 17, ['date tables and time periods','period comparisons and trend analysis']]
  ],
  'git-and-github': [
    [1, 'Version Control with Git', 58, ['repositories and commits','branches and merges','remote collaboration and conflict resolution']]
  ],
  docker: [
    [1, 'Introduction to Docker', 40, ['images and containers','Dockerfiles and build context','volumes, networks and compose']]
  ],
  kubernetes: [
    [1, 'Introduction to Kubernetes', 45, ['cluster architecture and workloads','deployments and services','configuration and operational basics']]
  ],
};

export function getCourseAlignedUnits(pathId: string, moduleIndex: number): CourseAlignedUnit[] {
  return (aligned[pathId] || []).filter((unit) => unit[0] === moduleIndex).map((unit) => ({
    moduleIndex: unit[0], section: unit[1], lessons: unit[2], scope: unit[3],
    ...(pathId === 'html' && unit[1] === 'Styling with CSS' ? { lessonGroups: stylingWithCssLessonGroups } : {})
  }));
}

export function getCourseAlignedTotals(pathId: string) {
  return (aligned[pathId] || []).reduce((total, unit) => ({
    sections: total.sections + 1,
    lessons: total.lessons + unit[2]
  }), { sections: 0, lessons: 0 });
}

export const courseAlignedPathIds = Object.keys(aligned);
