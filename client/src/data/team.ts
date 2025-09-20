export interface TeamMember {
  id: string;
  name: string;
  position: string;
  bio: string;
  image: string;
  linkedin?: string;
  email?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'rajesh-kumar',
    name: 'Dr. Rajesh Kumar',
    position: 'Chief Executive Officer',
    bio: 'With over 20 years in agricultural research, Dr. Kumar leads our vision of sustainable farming. His expertise in organic seed development has revolutionized farming practices across multiple continents.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400',
    linkedin: '#',
    email: 'rajesh@prayasseeds.com'
  },
  {
    id: 'priya-sharma',
    name: 'Dr. Priya Sharma',
    position: 'Head of Research & Development',
    bio: 'Leading our innovation team, Dr. Sharma specializes in plant genetics and organic cultivation techniques. Her research has led to the development of our most successful seed varieties.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400',
    linkedin: '#',
    email: 'priya@prayasseeds.com'
  },
  {
    id: 'amit-patel',
    name: 'Amit Patel',
    position: 'Head of Sales & Marketing',
    bio: 'Amit builds strong relationships with farmers worldwide, ensuring our products reach those who need them most. His deep understanding of market needs drives our customer-focused approach.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400',
    linkedin: '#',
    email: 'amit@prayasseeds.com'
  },
  {
    id: 'sarah-johnson',
    name: 'Sarah Johnson',
    position: 'Quality Assurance Manager',
    bio: 'Sarah ensures every seed meets our rigorous quality standards. Her expertise in organic certification and testing protocols maintains our reputation for excellence.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400',
    linkedin: '#',
    email: 'sarah@prayasseeds.com'
  },
  {
    id: 'carlos-rodriguez',
    name: 'Carlos Rodriguez',
    position: 'Field Operations Manager',
    bio: 'Carlos coordinates our global field operations, working directly with farming communities to implement sustainable practices and provide on-ground support for our seed programs.',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400',
    linkedin: '#',
    email: 'carlos@prayasseeds.com'
  },
  {
    id: 'lisa-chen',
    name: 'Lisa Chen',
    position: 'Customer Success Manager',
    bio: 'Lisa leads our customer support team, ensuring farmers receive the guidance and assistance they need for successful crop cultivation using our organic seeds.',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400',
    linkedin: '#',
    email: 'lisa@prayasseeds.com'
  }
];
