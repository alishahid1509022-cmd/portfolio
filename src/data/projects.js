/**
 * Featured projects — consumed by the Projects section.
 * `category` powers the filter tabs: 'fullstack' | 'frontend' | 'backend'.
 */

export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
]

export const projects = [
  {
    id: 'roomsync',
    name: 'RoomSync',
    description:
      'A student accommodation and roommate matching platform that helps students find verified rooms and compatible roommates.',
    category: 'fullstack',
    stack: ['react', 'node', 'express', 'mongodb', 'firebase'],
    features: ['Authentication', 'Room Listings', 'Compatibility Matching', 'Real-Time Chat'],
    github: '#',
    demo: '#',
    accent: 'primary',
  },
  {
    id: 'task-manager',
    name: 'Task Manager',
    description:
      'A productivity web application that allows users to create, organize, and track daily tasks.',
    category: 'fullstack',
    stack: ['react', 'node', 'mongodb'],
    features: ['Authentication', 'CRUD Operations', 'Task Categories', 'Progress Tracking'],
    github: '#',
    demo: '#',
    accent: 'accent',
  },
  {
    id: 'ecommerce-store',
    name: 'E-Commerce Store',
    description:
      'A full-stack e-commerce platform with shopping cart, authentication, and payment-ready architecture.',
    category: 'fullstack',
    stack: ['react', 'node', 'express', 'mongodb'],
    features: ['Shopping Cart', 'Product Search', 'User Authentication', 'Admin Dashboard'],
    github: '#',
    demo: '#',
    accent: 'primary',
  },
  {
    id: 'chat-application',
    name: 'Chat Application',
    description: 'A real-time messaging platform for instant communication.',
    category: 'fullstack',
    stack: ['react', 'node', 'socketio', 'mongodb'],
    features: ['Real-Time Messaging', 'Online Status', 'Media Sharing', 'Notifications'],
    github: '#',
    demo: '#',
    accent: 'accent',
  },
  {
    id: 'portfolio-website',
    name: 'Portfolio Website',
    description:
      'A modern animated portfolio showcasing projects, experience, and technical skills.',
    category: 'frontend',
    stack: ['react', 'tailwind'],
    features: ['Dark Mode', 'Smooth Animations', 'Responsive Design', 'Contact Form'],
    github: '#',
    demo: '#',
    accent: 'primary',
  },
]
