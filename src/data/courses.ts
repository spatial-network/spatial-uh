export interface Course {
  title: string;
  code: string;
  level: string;
  instructors: string;
  language: string;
  link: string;
  description: string;
}

export interface DepartmentCourses {
  department: string;
  intro?: string;
  courses: Course[];
}

export const departments: DepartmentCourses[] = [
  {
    department: 'Department of Geosciences and Geography',
    courses: [
      {
        title: 'Geo-Python',
        code: 'GEOG-329-1',
        level: "Bachelor's",
        instructors: 'Kamyar Hasanzadeh',
        language: 'English',
        link: 'https://geo-python-site.readthedocs.io/en/latest/',
        description: 'Intro to Python programming through geospatial examples. Covers the essentials of data analysis and scripting for GIS.',
      },
      {
        title: 'Automating GIS Processes (AutoGIS)',
        code: 'GEOG-329',
        level: "Master's",
        instructors: 'Kamyar Hasanzadeh',
        language: 'English',
        link: 'https://autogis-site.readthedocs.io/',
        description: 'A hands-on course in Python-based automation of spatial data workflows using open tools and JupyterLab.',
      },
      {
        title: 'Introduction to GIS and Cartography (CartoGIS)',
        code: 'GEOG-328',
        level: "Master's",
        instructors: 'Kamyar Hasanzadeh & colleagues',
        language: 'English',
        link: 'https://cartogis.readthedocs.io/en/latest/',
        description: 'Basics of GIS, spatial data, and map design through theory and hands-on practice.',
      },
      {
        title: 'Introduction to Remote Sensing of Environment',
        code: 'GEOG-G302',
        level: "Master's",
        instructors: 'Eduardo Maeda',
        language: 'English',
        link: 'https://studies.helsinki.fi/courses/course-unit/otm-774c1628-ccbe-4efe-8e83-7ed8b79cc158',
        description: 'Introduction to remote sensing methods for studying environmental change using optical, radar, and LiDAR data.',
      },
      {
        title: 'Advanced Remote Sensing of Environment',
        code: 'GEOG-322',
        level: "Master's",
        instructors: 'Eduardo Maeda',
        language: 'English',
        link: 'https://studies.helsinki.fi/courses/course-unit/otm-b997ff3e-160f-48f9-ba7f-f3b113817530',
        description: 'Project-based course on using advanced remote sensing methods to investigate real-world environmental problems.',
      },
    ],
  },
  {
    department: 'Department of Digital Humanities',
    courses: [
      {
        title: 'Mapping Cultures and Communities: GIS for the Humanities',
        code: 'HISM-311',
        level: "Master's",
        instructors: 'Saara Kekki',
        language: 'English',
        link: 'https://studies.helsinki.fi/courses/course-implementation/hy-opt-cur-2526-cc4e9f05-6121-4085-90ef-9be9cab90f70/HISM-311',
        description: 'A practical, project-based course on using GIS and mapping methods to explore humanities research questions with QGIS — no prior experience required.',
      },
    ],
  },
];
