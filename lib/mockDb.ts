import type { UserData } from '@/types';

const firstNames = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'William', 'Barbara', 'David', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
  'Matthew', 'Margaret', 'Anthony', 'Betty', 'Mark', 'Sandra', 'Donald', 'Ashley',
  'Steven', 'Dorothy', 'Paul', 'Kimberly', 'Andrew', 'Emily', 'Joshua', 'Donna',
  'Kenneth', 'Michelle', 'Kevin', 'Carol', 'Brian', 'Amanda', 'George', 'Melissa',
  'Edward', 'Deborah', 'Ronald', 'Stephanie', 'Timothy', 'Rebecca', 'Jason', 'Sharon',
  'Jeffrey', 'Laura', 'Ryan', 'Cynthia', 'Jacob', 'Kathleen', 'Gary', 'Amy',
  'Nicholas', 'Shirley', 'Eric', 'Angela', 'Jonathan', 'Helen', 'Stephen', 'Anna',
  'Larry', 'Brenda', 'Justin', 'Pamela', 'Scott', 'Nicole', 'Brandon', 'Emma',
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas',
  'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White',
  'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young',
  'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores',
  'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell', 'Mitchell',
  'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz', 'Parker',
  'Cruz', 'Edwards', 'Collins', 'Reyes', 'Stewart', 'Morris', 'Morales', 'Murphy',
];

const departments = [
  'Engineering', 'Marketing', 'Sales', 'Human Resources', 'Finance',
  'Operations', 'Customer Support', 'Product', 'Design', 'Legal',
  'Research', 'Quality Assurance', 'IT', 'Analytics', 'Business Development'
];

const roles: Array<'admin' | 'manager' | 'viewer' | 'user'> = ['admin', 'manager', 'viewer', 'user'];
const statuses: Array<'active' | 'inactive' | 'pending'> = ['active', 'inactive', 'pending'];

function randomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function randomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generateUser(id: number): UserData {
  const firstName = randomItem(firstNames);
  const lastName = randomItem(lastNames);
  const name = `${firstName} ${lastName}`;
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${id > 100 ? id : ''}@company.com`;
  
  const joinDate = randomDate(new Date(2020, 0, 1), new Date(2024, 11, 1));
  const lastActive = randomDate(new Date(2024, 10, 1), new Date());
  
  return {
    id: `user-${id}`,
    name,
    email,
    role: randomItem(roles),
    department: randomItem(departments),
    status: randomItem(statuses),
    joinDate: joinDate.toISOString(),
    lastActive: lastActive.toISOString(),
  };
}

// Generate and cache users
let cachedUsers: UserData[] | null = null;

export function generateUsers(count: number = 10000): UserData[] {
  if (cachedUsers && cachedUsers.length === count) {
    return cachedUsers;
  }

  console.log(`Generating ${count} users...`);
  const users: UserData[] = [];
  
  for (let i = 1; i <= count; i++) {
    users.push(generateUser(i));
  }
  
  cachedUsers = users;
  console.log(`Generated ${count} users successfully`);
  
  return users;
}

export function getUsersDatabase(): UserData[] {
  if (!cachedUsers) {
    cachedUsers = generateUsers(10000);
  }
  return cachedUsers;
}

// Clear cache if needed
export function clearUsersCache(): void {
  cachedUsers = null;
}
