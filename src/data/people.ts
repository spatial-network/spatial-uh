export interface Person {
  name: string;
  title: string;
  department: string;
  faculty: string;
  role?: string;
  link?: string;
  /** ORCID iD (0000-0000-0000-0000), used to pull recent publications on the Research page. */
  orcid?: string;
}

export interface Tier {
  id: string;
  label: string;
  description: string;
  people: Person[];
}

export const tiers: Tier[] = [
  {
    id: 'coordination',
    label: 'Coordination team',
    description: 'Colleagues who have been more actively involved in setting up and developing the network.',
    people: [
      {
        name: 'Tuuli Toivonen',
        title: 'Professor of Geoinformatics',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        role: 'Founder',
        link: 'https://researchportal.helsinki.fi/fi/persons/tuuli-toivonen',
      },
      {
        name: 'Kamyar Hasanzadeh',
        title: 'Lecturer in Geoinformatics, Docent in Urban Informatics',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        role: 'Founder & Admin',
        link: 'https://researchportal.helsinki.fi/en/persons/kamyar-hasanzadeh',
      },
      {
        name: 'Anna Saarinen',
        title: 'Project Planner',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        role: 'Coordinator',
      },
    ],
  },
  {
    id: 'board',
    label: 'Board members',
    description: 'Colleagues who have contributed ideas, supported development, and participate actively in discussions and planning.',
    people: [
      {
        name: 'Tuuli Toivonen',
        title: 'Professor of Geoinformatics',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        orcid: '0000-0002-6625-4922',
      },
      {
        name: 'Kamyar Hasanzadeh',
        title: 'Lecturer in Geoinformatics, Docent in Urban Informatics',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        orcid: '0000-0002-0705-7662',
      },
      {
        name: 'Anu Lahtinen',
        title: 'Professor of History',
        department: 'Department of Philosophy, History and Art Studies',
        faculty: 'Faculty of Arts',
        link: 'https://researchportal.helsinki.fi/fi/persons/anu-lahtinen',
        orcid: '0000-0001-6016-2253',
      },
      {
        name: 'Jussi T. Eronen',
        title: 'Professor of Socio-ecological Systems',
        department: 'Ecosystems and Environment Research Programme',
        faculty: 'Faculty of Biological and Environmental Sciences',
        link: 'https://researchportal.helsinki.fi/en/persons/jussi-t-eronen/',
        orcid: '0000-0002-0390-8044',
      },
      {
        name: 'Laura Ruotsalainen',
        title: 'Professor of Computer Science',
        department: 'Department of Computer Science',
        faculty: 'Faculty of Science',
        link: 'https://researchportal.helsinki.fi/fi/persons/laura-ruotsalainen',
        orcid: '0000-0002-4057-4143',
      },
      {
        name: 'Saara Kekki',
        title: 'Academy Research Fellow',
        department: 'Department of Digital Humanities',
        faculty: 'Faculty of Humanities',
        link: 'https://researchportal.helsinki.fi/fi/persons/saara-kekki/',
        orcid: '0000-0003-1401-8140',
      },
      {
        name: 'Tom Jilbert',
        title: 'Professor of Environmental Geochemistry',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        link: 'https://www.helsinki.fi/en/researchgroups/environmental-geochemistry',
        orcid: '0000-0001-8165-0168',
      },
      {
        name: 'Enrico Di Minin',
        title: 'Professor of Conservation Geography',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        link: 'https://researchportal.helsinki.fi/en/persons/enrico-di-minin/',
        orcid: '0000-0002-5562-318X',
      },
    ],
  },
  {
    id: 'members',
    label: 'Members',
    description: 'The wider network of colleagues interested in spatial thinking across the university.',
    people: [
      {
        name: 'Craig Primmer',
        title: 'Professor',
        department: 'Department of Organismal and Evolutionary Biology',
        faculty: 'Faculty of Biological and Environmental Sciences',
        link: 'https://www.helsinki.fi/en/researchgroups/evolution-conservation-and-genomics',
      },
      {
        name: 'Christoph Beier',
        title: 'Professor',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
      },
      {
        name: 'Eduardo Maeda',
        title: 'Associate Professor of Remote Sensing of Environment',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        link: 'https://researchportal.helsinki.fi/en/persons/eduardo-maeda',
      },
      {
        name: 'Eljas Oksanen',
        title: 'Postdoctoral Research Fellow',
        department: 'Department of Cultures (Helsinki) / Department of Archaeology, Geography and Environmental Science (Reading)',
        faculty: 'Faculty of Arts',
        link: 'https://orcid.org/0000-0002-7468-9256',
      },
      {
        name: 'Erik Andersson',
        title: 'Professor, Head of Department of Environmental Sciences',
        department: 'Department of Environmental Sciences',
        faculty: 'Faculty of Biological and Environmental Sciences',
        link: 'https://researchportal.helsinki.fi/fi/persons/erik-andersson/',
      },
      {
        name: 'Heini Kujala',
        title: 'Professor of Conservation Biology',
        department: 'Natural History Museum of Finland',
        faculty: 'Faculty of Biological and Environmental Sciences',
        link: 'https://researchportal.helsinki.fi/fi/persons/heini-kujala',
      },
      {
        name: 'Janne Soininen',
        title: 'Professor of Spatial Environmental Research',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        link: 'https://scholar.google.fi/citations?user=tXDldfgAAAAJ&hl=fi',
      },
      {
        name: 'Jarno Vanhatalo',
        title: 'Professor of Statistics',
        department: 'Department of Mathematics and Statistics / Organismal and Evolutionary Biology Research Programme',
        faculty: 'Faculty of Science & Faculty of Biological and Environmental Sciences',
        link: 'https://www.helsinki.fi/en/researchgroups/environmental-and-ecological-statistics',
      },
      {
        name: 'Joel Jalkanen',
        title: 'Postdoctoral Researcher',
        department: 'Finnish Museum of Natural History',
        faculty: 'Faculty of Biological and Environmental Sciences',
        link: 'https://researchportal.helsinki.fi/fi/persons/joel-jalkanen/',
      },
      {
        name: 'Johanna Eklund',
        title: 'Associate Professor of Geography',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        link: 'https://researchportal.helsinki.fi/en/persons/johanna-eklund/',
      },
      {
        name: 'Kaius Sinnemäki',
        title: 'Professor of Quantitative and Comparative Linguistics',
        department: 'Department of Languages',
        faculty: 'Faculty of Arts',
        link: 'https://researchportal.helsinki.fi/en/persons/kaius-sinnem%C3%A4ki/',
      },
      {
        name: 'Mari Vaattovaara',
        title: 'Professor of Urban Geography',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        link: 'https://researchportal.helsinki.fi/fi/persons/mari-kaarina-vaattovaara/',
      },
      {
        name: 'Miska Luoto',
        title: 'Professor of Physical Geography',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        link: 'https://www.helsinki.fi/en/researchgroups/biogeoclimate-modelling-lab',
      },
      {
        name: 'Olle Järv',
        title: 'Academy Research Fellow',
        department: 'Department of Geosciences and Geography',
        faculty: 'Faculty of Science',
        link: 'https://researchportal.helsinki.fi/en/persons/olle-j%C3%A4rv',
      },
      {
        name: 'Pekka Tuominen',
        title: 'Senior Research Fellow',
        department: 'Helsinki Inequality Initiative (INEQ)',
        faculty: 'Faculty of Social Sciences',
        link: 'https://www.linkedin.com/in/ptuominen/',
      },
      {
        name: 'Saana Svärd',
        title: 'Professor of Ancient Near Eastern Studies',
        department: 'Department of Languages',
        faculty: 'Faculty of Arts',
        link: 'https://researchportal.helsinki.fi/en/persons/saana-sv%C3%A4rd',
      },
      {
        name: 'Tuomo Hiippala',
        title: 'Professor of English Language and Digital Humanities',
        department: 'Department of Languages',
        faculty: 'Faculty of Humanities',
        link: 'https://researchportal.helsinki.fi/en/persons/tuomo-hiippala',
      },
      {
        name: 'Ville-Pekka Kääriäinen',
        title: 'Postdoctoral Researcher',
        department: 'Department of History',
        faculty: 'Faculty of Humanities',
        link: 'https://researchportal.helsinki.fi/fi/persons/ville-pekka-k%C3%A4%C3%A4ri%C3%A4inen/',
      },
      {
        name: 'Yuan Zhang',
        title: 'Postdoctoral Researcher',
        department: 'Department of Forest Sciences',
        faculty: 'Faculty of Agricultural and Forestry',
        link: 'https://orcid.org/0000-0002-4050-0355',
      },
    ],
  },
];
