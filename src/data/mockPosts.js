export const posts = [
  {
    no: '019',
    title: 'Best productivity hacks for creative freelancers today',
    category: 'Projects',
    author: 'Michael Smith',
    readTime: '7 min read',
    slug: 'productivity-hacks',
    imageUrl: 'https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80',
    content: `## A deep dive into creative workflows

Freelancing requires an immense amount of self-discipline. In this post, we explore the tools and techniques I used to build my latest project management app tailored specifically for creative freelancers.

### The Problem
Traditional tools felt too rigid. I needed something fluid.

### The Stack
- Next.js for the frontend
- Supabase for backend and real-time features
- TailwindCSS for styling

### Challenges
The biggest hurdle was implementing real-time collaborative features without overloading the database. We solved this using optimistic UI updates and batched syncing.`
  },
  {
    no: '022',
    title: 'How e-commerce is redefining global shopping trends',
    category: 'Career',
    author: 'Emily Johnson',
    readTime: '4 min read',
    slug: 'ecommerce-trends',
    imageUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80',
    content: `## Landing a job in the e-commerce sector

The job market in e-commerce tech is booming. Here is what nobody tells you about being a fresher applying for these roles.

### Key Skills to Highlight
1. **Performance Optimization:** E-commerce sites live and die by load times.
2. **Payment Gateway Integration:** Stripe, PayPal, etc.
3. **Accessibility:** An often overlooked but critical area.`
  },
  {
    no: '021',
    title: 'Exploring minimalist living: a beginner\'s perspective',
    category: 'Journal',
    author: 'Jacob Anderson',
    readTime: '3 min read',
    slug: 'minimalist-living',
    imageUrl: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80',
    content: `## Week 3 of decluttering my digital workspace

Today I finally understood how much mental overhead my messy desktop and unorganized code repositories were causing me. 

### What I did today:
- Deleted 40 unused GitHub repos.
- Consolidated my note-taking apps into a single markdown folder.
- Set up a clean, minimalist IDE theme.`
  },
  {
    no: '020',
    title: 'Five underrated destinations for your next holiday',
    category: 'Opinions',
    author: 'Sophia Harris',
    readTime: '3 min read',
    slug: 'underrated-destinations',
    imageUrl: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&q=80',
    content: `## Why I think "digital nomad" hotspots are overrated

After spending a month in Bali, I have some strong opinions on the realities of working remotely from popular tourist destinations. 

### The WiFi Myth
Everyone assumes you'll be working from a beach. In reality, sand ruins laptops and the glare makes screens unreadable.

### Better Alternatives
Consider mid-sized cities in Eastern Europe or South America where the infrastructure is built for locals, not just tourists passing through.`
  },
  {
    no: '017',
    title: 'How JWT authentication actually works',
    category: 'Notes',
    author: 'Ethan Miller',
    readTime: '5 min read',
    slug: 'jwt-auth-explained',
    imageUrl: 'https://images.unsplash.com/photo-1490818387583-1b5ba4596d13?auto=format&fit=crop&q=80',
    content: `## A note to my past confused self

Understanding JSON Web Tokens doesn't have to be hard. Here is the simplest explanation I can muster.

### Structure of a JWT
1. **Header:** Algorithm and token type.
2. **Payload:** The actual claims (user ID, role, etc.).
3. **Signature:** Used to verify that the sender of the JWT is who it says it is.`
  },
  {
    no: '014',
    title: 'Understanding event loops in JavaScript',
    category: 'Notes',
    author: 'Emily Johnson',
    readTime: '6 min read',
    slug: 'js-event-loop',
    imageUrl: 'https://images.unsplash.com/photo-1511295742362-92c96b124e52?auto=format&fit=crop&q=80',
    content: `## Demystifying the Call Stack

JavaScript is single-threaded, but it doesn't feel that way. Here's why.

### The Call Stack
Where synchronous code lives and executes.

### The Callback Queue
Where asynchronous callbacks wait until the call stack is clear.

### The Event Loop
The bouncer that checks if the call stack is empty and moves items from the queue to the stack.`
  },
  {
    no: '013',
    title: 'Simple strategies to improve your daily focus',
    category: 'Journal',
    author: 'Jacob Anderson',
    readTime: '2 min read',
    slug: 'simple-strategies',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80',
    content: `## 6 months of the Pomodoro technique

What I'd do differently if I started over.

I used to burn out by 2 PM. Now, by strictly working in 25-minute sprints followed by 5-minute breaks away from the screen, I maintain energy until 6 PM.`
  }
];

export function getPostsByCategory(category) {
  if (!category || category.toLowerCase() === 'all') return posts;
  return posts.filter(post => post.category.toLowerCase() === category.toLowerCase());
}

export function getPostBySlug(slug) {
  return posts.find(post => post.slug === slug);
}
