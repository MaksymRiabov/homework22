const employees = [
  {
    id: 1,
    name: 'Oliver James',
    age: 29,
    department: 'Development',
    isActive: true,
    projects: ['Website', 'Mobile App', 'API'],
    salary: 3500,
    skills: ['JavaScript', 'React', 'Node.js'],
    hobbies: ['football', 'reading'],
    worksRemotely: true,
    experience: 5,
  },
  {
    id: 2,
    name: 'Emma Wilson',
    age: 25,
    department: 'Design',
    isActive: true,
    projects: ['Mobile App', 'Brand Identity'],
    salary: 2800,
    skills: ['Figma', 'Photoshop'],
    hobbies: ['painting', 'photography', 'traveling'],
    worksRemotely: false,
    experience: 3,
  },
  {
    id: 3,
    name: 'Noah Brown',
    age: 34,
    department: 'Development',
    isActive: false,
    projects: ['API', 'CRM System', 'Website'],
    salary: 4200,
    skills: ['Python', 'SQL', 'Docker'],
    hobbies: ['gaming', 'chess'],
    worksRemotely: true,
    experience: 9,
  },
  {
    id: 4,
    name: 'Ava Taylor',
    age: 27,
    department: 'Marketing',
    isActive: true,
    projects: ['Brand Identity', 'Social Media'],
    salary: 3100,
    skills: ['SEO', 'Google Ads'],
    hobbies: ['reading', 'yoga'],
    worksRemotely: true,
    experience: 4,
  },
  {
    id: 5,
    name: 'Liam Martin',
    age: 31,
    department: 'Finance',
    isActive: true,
    projects: ['Budget Planning', 'CRM System'],
    salary: 3900,
    skills: ['Excel', 'Accounting'],
    hobbies: ['cycling', 'football'],
    worksRemotely: false,
    experience: 7,
  },
  {
    id: 6,
    name: 'Sophia White',
    age: 24,
    department: 'Design',
    isActive: false,
    projects: ['Website', 'Mobile App'],
    salary: 2500,
    skills: ['Figma', 'Illustrator'],
    hobbies: ['photography', 'drawing', 'reading'],
    worksRemotely: true,
    experience: 2,
  },
  {
    id: 7,
    name: 'Lucas Anderson',
    age: 28,
    department: 'Marketing',
    isActive: true,
    projects: ['Social Media', 'Email Campaign'],
    salary: 3300,
    skills: ['SEO', 'Analytics'],
    hobbies: ['gaming', 'traveling'],
    worksRemotely: false,
    experience: 5,
  },
  {
    id: 8,
    name: 'Mia Thompson',
    age: 32,
    department: 'Development',
    isActive: true,
    projects: ['API', 'CRM System'],
    salary: 4500,
    skills: ['JavaScript', 'TypeScript', 'React'],
    hobbies: ['yoga', 'reading', 'cycling'],
    worksRemotely: true,
    experience: 8,
  },
];

// 1. Перевірка умов (every() та some())
const olderThanTwenty = employees.every(({ age }) => age > 20);
console.log(`Всі працівники старше 20 років: ${olderThanTwenty}`);

const salaryCheck = employees.some(({ salary }) => salary > 4000);
console.log(`Є хоча б один працівник із зарплатою вище 4000: ${salaryCheck}`);

const skillsCheck = employees.every(({ skills }) => skills[0] !== undefined);
console.log(`Всі працівники мають хоча б одну навичку: ${skillsCheck}`);

const experienceCheck = employees.some(
  ({ isActive, experience }) => isActive === false && experience >= 5
);
console.log(
  `Є хоча б один неактивний працівник з досвідом більше 5 років: ${experienceCheck}`
);

// 2. Робота з масивами (flatMap(), flat(), map() та join())
const allSkills = employees.flatMap(({ skills }) => skills);
console.log(allSkills);

const allProjects = employees.flatMap(({ projects }) => projects);
console.log(allProjects);

const allHobbies = employees.flatMap(({ hobbies }) => hobbies);
console.log(allHobbies);

const filteredHobbies = allHobbies.filter(
  (hobby, index) => allHobbies.indexOf(hobby) === index
);
console.log(filteredHobbies);

const individualSkills = employees
  .map(({ name, skills }) => `${name}: ${skills}`)
  .join(', ');
console.log(individualSkills);

const flatSkills = employees.map(({ skills }) => skills).flat(1);
console.log(flatSkills);

// 3. Пошук (findIndex())
const salaryIndex = employees.findIndex(({ salary }) => salary > 3500);
console.log(salaryIndex);

const inactiveIndex = employees.findIndex(({ isActive }) => isActive === false);
console.log(inactiveIndex);

const designIndex = employees.findIndex(
  ({ department }) => department === 'Design'
);
console.log(designIndex);

const unavailableIndex = employees.findIndex(
  ({ department }) => department === 'Engineering'
);
console.log(unavailableIndex);

// 4. Сортування (toSorted())
const sortedAge = employees.toSorted((a, b) => a.age - b.age);
console.log(sortedAge);

const sortedSalary = employees.toSorted((a, b) => b.salary - a.salary);
console.log(sortedSalary);

const sortedName = employees.toSorted((a, b) => a.name.localeCompare(b.name));
console.log(sortedName);

const sortedExperience = employees.toSorted(
  (a, b) => a.experience - b.experience
);
console.log(sortedExperience);

// 5. Обчислення та групування (reduce())
const summedSalary = employees.reduce((acc, { salary }) => {
  const res = acc + salary;
  return res;
}, 0);
console.log(summedSalary);

const allActiveNames = employees.reduce((acc, { name, isActive }) => {
  if (isActive) {
    acc.push(name);
  }
  return acc;
}, []);
console.log(allActiveNames);

const allActiveSalary = employees.reduce((acc, { isActive, salary }) => {
  if (isActive) {
    acc += salary;
  }
  return acc;
}, 0);
console.log(allActiveSalary);

const remoteOrOffice = employees.reduce(
  (acc, { name, worksRemotely }) => {
    if (worksRemotely) {
      acc.remote.push(name);
    } else {
      acc.office.push(name);
    }
    return acc;
  },
  { remote: [], office: [] }
);
console.log(remoteOrOffice);

const employeesByDeps = employees.reduce((acc, { name, department }) => {
  if (!acc[department]) {
    acc[department] = [];
  }
  acc[department].push(name);
  return acc;
}, {});
console.log(employeesByDeps);

const employeesNumber = employees.reduce((acc, { department }) => {
  if (!acc[department]) {
    acc[department] = 0;
  }
  acc[department]++;
  return acc;
}, {});
console.log(employeesNumber);

// 6. Комбінування методів масивів
const sortedInactiveExp = employees.reduce(
  (acc, { isActive, experience, name }) => {
    if (!isActive && experience > 3) {
      acc.push(name);
    }
    return acc;
  },
  []
);
console.log(sortedInactiveExp); // ім'я лише одне, тому не здійснював сортування

const devEmployees = employees
  .reduce((acc, { name, department, experience }) => {
    if (department === 'Development' && experience >= 5) {
      acc.push(name);
    }
    return acc;
  }, [])
  .toSorted((a, b) => a.localeCompare(b));
console.log(devEmployees);

const devSkills = employees
  .filter(employee => employee.department === 'Development')
  .reduce((acc, { skills }) => {
    acc.push(skills);
    return acc;
  }, [])
  .flat(1);
console.log(devSkills);

const activeProjects = employees
  .filter(employee => employee.isActive === true)
  .flatMap(employee => employee.projects)
  .filter((item, index, array) => array.indexOf(item) === index);
console.log(activeProjects);
