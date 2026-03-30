export interface Pet {
  id: string;
  name: string;
  breed: string;
  species: 'dog' | 'cat';
  weight: number;
  coatType: string;
  age: number;
  ownerId: string;
  photo: string;
  notes: string;
  behaviorNotes: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  address: string;
  pets: string[];
  joinedDate: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number;
  price: number;
  category: 'bath' | 'haircut' | 'nails' | 'teeth' | 'spa' | 'package';
  icon: string;
}

export interface Groomer {
  id: string;
  name: string;
  avatar: string;
  specialties: string[];
  color: string;
}

export interface Appointment {
  id: string;
  petId: string;
  clientId: string;
  groomerId: string;
  serviceIds: string[];
  date: string;
  time: string;
  duration: number;
  status: 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
  totalPrice: number;
  notes: string;
}

export const groomers: Groomer[] = [
  { id: 'g1', name: 'Sarah Mitchell', avatar: 'https://img.vibestack.site/s/woman%20groomer%20headshot%20studio/200/200', specialties: ['Large breeds', 'Show cuts'], color: '#0D9488' },
  { id: 'g2', name: 'Mike Torres', avatar: 'https://img.vibestack.site/s/man%20pet%20groomer%20headshot/200/200', specialties: ['Cats', 'Anxious pets'], color: '#D97706' },
  { id: 'g3', name: 'Emma Chen', avatar: 'https://img.vibestack.site/s/asian%20woman%20headshot%20studio/200/200', specialties: ['Poodle cuts', 'Creative grooming'], color: '#7C3AED' },
  { id: 'g4', name: 'Jake Williams', avatar: 'https://img.vibestack.site/s/young%20man%20headshot%20studio/200/200', specialties: ['Dematting', 'Double coats'], color: '#DB2777' },
];

export const services: Service[] = [
  { id: 's1', name: 'Basic Bath', description: 'Shampoo, conditioner, blow dry, and brush out', duration: 45, price: 35, category: 'bath', icon: '🛁' },
  { id: 's2', name: 'Full Groom', description: 'Bath plus full haircut and styling', duration: 90, price: 65, category: 'haircut', icon: '✂️' },
  { id: 's3', name: 'Nail Trim', description: 'Nail clipping and filing', duration: 15, price: 15, category: 'nails', icon: '💅' },
  { id: 's4', name: 'Teeth Cleaning', description: 'Dental brushing and freshening treatment', duration: 20, price: 20, category: 'teeth', icon: '🦷' },
  { id: 's5', name: 'De-shedding Treatment', description: 'Specialized shampoo and undercoat removal', duration: 60, price: 55, category: 'spa', icon: '🧴' },
  { id: 's6', name: 'Puppy First Groom', description: 'Gentle introduction to grooming for puppies under 6 months', duration: 45, price: 40, category: 'package', icon: '🐶' },
  { id: 's7', name: 'The Works Package', description: 'Full groom, nails, teeth, ear cleaning, and blueberry facial', duration: 120, price: 95, category: 'package', icon: '⭐' },
  { id: 's8', name: 'Cat Grooming', description: 'Gentle bath, brush, nail trim for feline friends', duration: 60, price: 55, category: 'bath', icon: '🐱' },
  { id: 's9', name: 'Flea Treatment Bath', description: 'Medicated flea shampoo with thorough treatment', duration: 60, price: 50, category: 'spa', icon: '🧼' },
  { id: 's10', name: 'Breed-Specific Cut', description: 'Precision cut following breed standards', duration: 90, price: 75, category: 'haircut', icon: '🏆' },
];

export const clients: Client[] = [
  { id: 'c1', name: 'Jennifer Adams', email: 'jennifer.adams@email.com', phone: '(555) 234-5678', avatar: 'https://img.vibestack.site/s/woman%20smiling%20headshot/200/200', address: '142 Oak Street, Springfield', pets: ['p1', 'p2'], joinedDate: '2024-03-15' },
  { id: 'c2', name: 'Robert Kim', email: 'robert.kim@email.com', phone: '(555) 345-6789', avatar: 'https://img.vibestack.site/s/korean%20man%20headshot%20studio/200/200', address: '88 Maple Ave, Springfield', pets: ['p3'], joinedDate: '2024-06-22' },
  { id: 'c3', name: 'Maria Garcia', email: 'maria.garcia@email.com', phone: '(555) 456-7890', avatar: 'https://img.vibestack.site/s/latina%20woman%20headshot%20studio/200/200', address: '305 Pine Road, Springfield', pets: ['p4', 'p5'], joinedDate: '2024-01-10' },
  { id: 'c4', name: 'David Thompson', email: 'david.t@email.com', phone: '(555) 567-8901', avatar: 'https://img.vibestack.site/s/man%20beard%20headshot%20studio/200/200', address: '27 Elm Court, Springfield', pets: ['p6'], joinedDate: '2024-09-05' },
  { id: 'c5', name: 'Lisa Patel', email: 'lisa.patel@email.com', phone: '(555) 678-9012', avatar: 'https://img.vibestack.site/s/indian%20woman%20headshot%20studio/200/200', address: '512 Birch Lane, Springfield', pets: ['p7', 'p8'], joinedDate: '2023-11-20' },
];

export const pets: Pet[] = [
  { id: 'p1', name: 'Bella', breed: 'Golden Retriever', species: 'dog', weight: 65, coatType: 'Long, double coat', age: 4, ownerId: 'c1', photo: 'https://img.vibestack.site/s/golden%20retriever%20portrait/400/400', notes: 'Loves water, very friendly', behaviorNotes: 'Calm during grooming, enjoys blow drying' },
  { id: 'p2', name: 'Mochi', breed: 'Shih Tzu', species: 'dog', weight: 12, coatType: 'Long, silky', age: 2, ownerId: 'c1', photo: 'https://img.vibestack.site/s/shih%20tzu%20cute%20portrait/400/400', notes: 'Allergic to certain shampoos', behaviorNotes: 'Nervous with nail trims, needs extra patience' },
  { id: 'p3', name: 'Thor', breed: 'German Shepherd', species: 'dog', weight: 85, coatType: 'Medium, double coat', age: 5, ownerId: 'c2', photo: 'https://img.vibestack.site/s/german%20shepherd%20portrait/400/400', notes: 'Working dog, very active', behaviorNotes: 'Good with all groomers, stands well' },
  { id: 'p4', name: 'Luna', breed: 'Persian Cat', species: 'cat', weight: 10, coatType: 'Long, thick', age: 3, ownerId: 'c3', photo: 'https://img.vibestack.site/s/persian%20cat%20portrait/400/400', notes: 'Indoor cat, mat-prone', behaviorNotes: 'Prefers Mike, dislikes loud dryers' },
  { id: 'p5', name: 'Max', breed: 'Labrador Retriever', species: 'dog', weight: 75, coatType: 'Short, dense', age: 6, ownerId: 'c3', photo: 'https://img.vibestack.site/s/labrador%20retriever%20portrait/400/400', notes: 'Senior dog, joint sensitivity', behaviorNotes: 'Gentle handling needed for hips' },
  { id: 'p6', name: 'Cooper', breed: 'Standard Poodle', species: 'dog', weight: 55, coatType: 'Curly, non-shedding', age: 3, ownerId: 'c4', photo: 'https://img.vibestack.site/s/standard%20poodle%20portrait/400/400', notes: 'Show dog, continental clip', behaviorNotes: 'Excellent behavior, trained for grooming' },
  { id: 'p7', name: 'Daisy', breed: 'Yorkshire Terrier', species: 'dog', weight: 7, coatType: 'Long, silky', age: 5, ownerId: 'c5', photo: 'https://img.vibestack.site/s/yorkshire%20terrier%20portrait/400/400', notes: 'Tiny but feisty', behaviorNotes: 'Nippy during ear cleaning' },
  { id: 'p8', name: 'Shadow', breed: 'Maine Coon', species: 'cat', weight: 18, coatType: 'Long, thick', age: 4, ownerId: 'c5', photo: 'https://img.vibestack.site/s/maine%20coon%20cat%20portrait/400/400', notes: 'Very large cat, gentle giant', behaviorNotes: 'Relaxed, enjoys brushing' },
];

const today = new Date();
const formatDate = (d: Date) => d.toISOString().split('T')[0];
const addDays = (d: Date, n: number) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

export const appointments: Appointment[] = [
  { id: 'a1', petId: 'p1', clientId: 'c1', groomerId: 'g1', serviceIds: ['s2', 's3'], date: formatDate(today), time: '09:00', duration: 105, status: 'confirmed', totalPrice: 80, notes: 'Use hypoallergenic shampoo' },
  { id: 'a2', petId: 'p4', clientId: 'c3', groomerId: 'g2', serviceIds: ['s8'], date: formatDate(today), time: '09:30', duration: 60, status: 'in-progress', totalPrice: 55, notes: 'Check for mats behind ears' },
  { id: 'a3', petId: 'p6', clientId: 'c4', groomerId: 'g3', serviceIds: ['s10', 's3', 's4'], date: formatDate(today), time: '10:00', duration: 125, status: 'confirmed', totalPrice: 110, notes: 'Continental clip, show prep' },
  { id: 'a4', petId: 'p3', clientId: 'c2', groomerId: 'g4', serviceIds: ['s5'], date: formatDate(today), time: '11:00', duration: 60, status: 'confirmed', totalPrice: 55, notes: 'Heavy shedding season' },
  { id: 'a5', petId: 'p7', clientId: 'c5', groomerId: 'g1', serviceIds: ['s7'], date: formatDate(today), time: '13:00', duration: 120, status: 'confirmed', totalPrice: 95, notes: '' },
  { id: 'a6', petId: 'p2', clientId: 'c1', groomerId: 'g3', serviceIds: ['s2'], date: formatDate(today), time: '14:00', duration: 90, status: 'confirmed', totalPrice: 65, notes: 'Teddy bear cut' },
  { id: 'a7', petId: 'p5', clientId: 'c3', groomerId: 'g2', serviceIds: ['s1', 's3'], date: formatDate(today), time: '15:00', duration: 60, status: 'confirmed', totalPrice: 50, notes: 'Gentle with hips' },
  { id: 'a8', petId: 'p8', clientId: 'c5', groomerId: 'g4', serviceIds: ['s8', 's4'], date: formatDate(today), time: '14:30', duration: 80, status: 'confirmed', totalPrice: 75, notes: '' },
  { id: 'a9', petId: 'p1', clientId: 'c1', groomerId: 'g1', serviceIds: ['s1'], date: formatDate(addDays(today, 1)), time: '10:00', duration: 45, status: 'confirmed', totalPrice: 35, notes: '' },
  { id: 'a10', petId: 'p6', clientId: 'c4', groomerId: 'g3', serviceIds: ['s2', 's4'], date: formatDate(addDays(today, 1)), time: '09:00', duration: 110, status: 'confirmed', totalPrice: 85, notes: '' },
  { id: 'a11', petId: 'p3', clientId: 'c2', groomerId: 'g4', serviceIds: ['s7'], date: formatDate(addDays(today, 2)), time: '11:00', duration: 120, status: 'confirmed', totalPrice: 95, notes: '' },
  { id: 'a12', petId: 'p4', clientId: 'c3', groomerId: 'g2', serviceIds: ['s8'], date: formatDate(addDays(today, -1)), time: '10:00', duration: 60, status: 'completed', totalPrice: 55, notes: '' },
  { id: 'a13', petId: 'p7', clientId: 'c5', groomerId: 'g1', serviceIds: ['s2', 's3'], date: formatDate(addDays(today, -1)), time: '14:00', duration: 105, status: 'completed', totalPrice: 80, notes: '' },
  { id: 'a14', petId: 'p2', clientId: 'c1', groomerId: 'g3', serviceIds: ['s6'], date: formatDate(addDays(today, -3)), time: '09:00', duration: 45, status: 'completed', totalPrice: 40, notes: '' },
  { id: 'a15', petId: 'p5', clientId: 'c3', groomerId: 'g2', serviceIds: ['s1'], date: formatDate(addDays(today, -2)), time: '11:00', duration: 45, status: 'cancelled', totalPrice: 35, notes: 'Client called to cancel' },
];

export function getPet(id: string) { return pets.find(p => p.id === id); }
export function getClient(id: string) { return clients.find(c => c.id === id); }
export function getGroomer(id: string) { return groomers.find(g => g.id === id); }
export function getService(id: string) { return services.find(s => s.id === id); }
export function getClientPets(clientId: string) { return pets.filter(p => p.ownerId === clientId); }
export function getPetAppointments(petId: string) { return appointments.filter(a => a.petId === petId); }
export function getClientAppointments(clientId: string) { return appointments.filter(a => a.clientId === clientId); }
export function getTodayAppointments() { return appointments.filter(a => a.date === formatDate(new Date())).sort((a, b) => a.time.localeCompare(b.time)); }
export function getGroomerAppointments(groomerId: string, date: string) { return appointments.filter(a => a.groomerId === groomerId && a.date === date); }
