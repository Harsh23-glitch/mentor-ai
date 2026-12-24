import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'
import Practice from './PracticePanel'

const API_URL =
  import.meta.env.DEV
    ? 'http://localhost:8080'
    : 'https://mentor-ai-production-314e.up.railway.app'

type Page = 'dashboard' | 'mentor' | 'learning' | 'profile' | 'interview' | 'dsa' | 'team' | 'community' | 'progress'

interface Profile {
  id: number
  userId: number
  email: string
  fullName: string
  college: string | null
  course: string | null
  year: number | null
  skills: string | null
  interests: string | null
  careerGoal: string | null
}

interface LoginResponse {
  token: string
}

interface ChatResponse {
  message: string
  career: string
  suggestedSkills: string[] | null
  nextSteps: string[] | null
  why: string
}

interface Course {
  id: number
  title: string
  description: string
  level: string
  duration: string
  icon: string
  topics: string[]
}

interface Reading {
  id: number
  title: string
  description: string
  category: string
  duration: string
  icon: string
  content: string[]
}

const courses: Course[] = [
  {
    id: 1,
    title: 'Java Backend Foundations',
    description:
      'Build strong Java fundamentals required for professional backend development.',
    level: 'Beginner',
    duration: '5 hours',
    icon: '☕',
    topics: [
      'OOP',
      'Collections',
      'Exception Handling',
      'Streams',
      'Multithreading',
    ],
  },
  {
    id: 2,
    title: 'Spring Boot & REST APIs',
    description:
      'Learn how to build production-style REST APIs using Spring Boot.',
    level: 'Intermediate',
    duration: '7 hours',
    icon: '🍃',
    topics: [
      'Spring Boot',
      'Controllers',
      'Services',
      'REST APIs',
      'Validation',
    ],
  },
  {
    id: 3,
    title: 'SQL & Database Engineering',
    description:
      'Master SQL queries and database concepts used in backend applications.',
    level: 'Intermediate',
    duration: '5 hours',
    icon: '🗄️',
    topics: [
      'SQL',
      'Joins',
      'Indexes',
      'Transactions',
      'Database Design',
    ],
  },
  {
    id: 4,
    title: 'System Design Fundamentals',
    description:
      'Understand how scalable backend systems are designed and structured.',
    level: 'Intermediate',
    duration: '6 hours',
    icon: '🏗️',
    topics: [
      'Scalability',
      'Load Balancing',
      'Caching',
      'Databases',
      'System Architecture',
    ],
  },
  {
    id: 5,
    title: 'Docker for Backend Developers',
    description:
      'Learn containers and Docker workflows used to deploy backend services.',
    level: 'Intermediate',
    duration: '4 hours',
    icon: '🐳',
    topics: [
      'Docker',
      'Images',
      'Containers',
      'Docker Compose',
      'Volumes',
    ],
  },
  {
    id: 6,
    title: 'AWS Cloud Fundamentals',
    description:
      'Learn the cloud concepts and AWS services useful for backend developers.',
    level: 'Intermediate',
    duration: '6 hours',
    icon: '☁️',
    topics: [
      'EC2',
      'S3',
      'IAM',
      'RDS',
      'Cloud Architecture',
    ],
  },
]

const readings: Reading[] = [
  {
    id: 1,
    title: 'How REST APIs Work',
    description:
      'Understand HTTP methods, status codes, request/response flow and API design.',
    category: 'Backend',
    duration: '10 min',
    icon: '📖',
    content: [
      'A REST API allows different applications to communicate using HTTP. A client sends a request and the server returns a response.',
      'GET is normally used to retrieve data, POST creates data, PUT or PATCH updates data, and DELETE removes data.',
      'HTTP status codes help the client understand what happened. For example, 200 means success, 201 means a resource was created, 400 means the request is invalid, 401 means authentication is required, and 404 means the resource was not found.',
      'A good REST API uses meaningful URLs, appropriate HTTP methods, validation, consistent response formats and proper error handling.',
      'For backend interviews, understand the complete flow: Client → Controller → Service → Repository → Database → Response.',
    ],
  },
  {
    id: 2,
    title: 'Java OOP Quick Guide',
    description:
      'Revise classes, objects, inheritance, abstraction, encapsulation and polymorphism.',
    category: 'Java',
    duration: '15 min',
    icon: '☕',
    content: [
      'Object-oriented programming organizes software around objects that contain state and behavior.',
      'Encapsulation means keeping an object’s internal state protected and exposing controlled operations through methods.',
      'Inheritance allows one class to reuse behavior from another class. In modern application design, composition is often preferred when it creates a cleaner relationship.',
      'Polymorphism allows the same interface or parent type to represent different implementations.',
      'Abstraction focuses on what an object does rather than exposing every implementation detail.',
      'For backend development, strong OOP fundamentals make service, repository, DTO and domain classes easier to design and maintain.',
    ],
  },
  {
    id: 3,
    title: 'Spring Boot Architecture',
    description:
      'Understand Controller → Service → Repository architecture used in backend applications.',
    category: 'Spring Boot',
    duration: '12 min',
    icon: '🍃',
    content: [
      'A common Spring Boot backend separates responsibilities into layers.',
      'The Controller handles HTTP requests and responses. It should remain thin and delegate business logic to the service layer.',
      'The Service contains business rules and coordinates application operations.',
      'The Repository communicates with the database through Spring Data JPA or another persistence mechanism.',
      'DTOs are useful for defining API request and response models without exposing internal entities directly.',
      'This separation makes the application easier to test, maintain and extend.',
    ],
  },
  {
    id: 4,
    title: 'SQL Joins Explained',
    description:
      'Learn INNER JOIN, LEFT JOIN, RIGHT JOIN and practical database queries.',
    category: 'SQL',
    duration: '12 min',
    icon: '🗄️',
    content: [
      'SQL joins combine rows from multiple tables using a related column.',
      'INNER JOIN returns rows where matching records exist in both tables.',
      'LEFT JOIN returns every row from the left table and matching rows from the right table when available.',
      'RIGHT JOIN does the opposite and keeps all rows from the right table.',
      'Indexes can improve query performance, but they also add storage and write overhead.',
      'For backend interviews, practice joins, GROUP BY, HAVING, subqueries, indexes and transactions.',
    ],
  },
  {
    id: 5,
    title: 'What Are Microservices?',
    description:
      'Learn why companies use microservices and when they are useful.',
    category: 'Architecture',
    duration: '10 min',
    icon: '🧩',
    content: [
      'Microservices architecture splits an application into independently deployable services around business capabilities.',
      'Each service can have its own codebase, deployment lifecycle and potentially its own database.',
      'The benefits include independent deployment, team ownership and the ability to scale individual services.',
      'The trade-off is additional distributed-system complexity such as service communication, observability, retries, failure handling and data consistency.',
      'Do not use microservices simply because they are popular. A modular monolith can be a better choice for smaller systems.',
    ],
  },
  {
    id: 6,
    title: 'Docker Basics',
    description:
      'Understand images, containers, ports and how Docker helps backend development.',
    category: 'DevOps',
    duration: '15 min',
    icon: '🐳',
    content: [
      'A Docker image is a packaged template containing an application and its dependencies.',
      'A container is a running instance of an image.',
      'Docker makes development environments more consistent because the application can run with a defined set of dependencies.',
      'Ports allow services inside containers to communicate with the host or other services.',
      'Docker Compose can be used to run multiple services together, such as a Spring Boot backend and PostgreSQL database.',
    ],
  },
]


interface DsaProblem {
  id: number
  title: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  topic: string
  approach: string
  link: string
}

interface TeamMember {
  id: number
  name: string
  role: string
  skills: string[]
  goal: string
  match: number
}

interface CommunityPost {
  id: number
  name: string
  role: string
  avatar: string
  text: string
  likes: number
  comments: number
  tag: string
}

const dsaProblems: DsaProblem[] = [
  { id: 1, title: 'Two Sum', difficulty: 'Easy', topic: 'Array / HashMap', approach: 'Store each number in a HashMap. For every value, check whether target - value has already been seen. This reduces the search from O(n²) to O(n).', link: 'https://leetcode.com/problems/two-sum/' },
  { id: 2, title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack', approach: 'Push opening brackets onto a stack and match every closing bracket with the most recent opening bracket.', link: 'https://leetcode.com/problems/valid-parentheses/' },
  { id: 3, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'Array / Greedy', approach: 'Track the minimum price seen so far and the best profit achievable at each day.', link: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
  { id: 4, title: 'Valid Anagram', difficulty: 'Easy', topic: 'HashMap / String', approach: 'Count the frequency of every character in both strings and compare the frequency maps.', link: 'https://leetcode.com/problems/valid-anagram/' },
  { id: 5, title: 'Binary Search', difficulty: 'Easy', topic: 'Binary Search', approach: 'Maintain left and right boundaries and discard half of the sorted search space after every comparison.', link: 'https://leetcode.com/problems/binary-search/' },
  { id: 6, title: 'Reverse Linked List', difficulty: 'Easy', topic: 'Linked List', approach: 'Iteratively reverse pointers using previous, current and next references.', link: 'https://leetcode.com/problems/reverse-linked-list/' },
  { id: 7, title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked List', approach: 'Use a dummy node and repeatedly attach the smaller current node from the two lists.', link: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
  { id: 8, title: 'Maximum Subarray', difficulty: 'Medium', topic: 'Dynamic Programming', approach: 'Use Kadane’s algorithm: at each position decide whether to extend the current subarray or start a new one.', link: 'https://leetcode.com/problems/maximum-subarray/' },
  { id: 9, title: 'Product of Array Except Self', difficulty: 'Medium', topic: 'Array', approach: 'Build prefix products from the left and multiply them by suffix products from the right without division.', link: 'https://leetcode.com/problems/product-of-array-except-self/' },
  { id: 10, title: '3Sum', difficulty: 'Medium', topic: 'Two Pointers', approach: 'Sort the array, fix one value and use two pointers for the remaining two values while skipping duplicates.', link: 'https://leetcode.com/problems/3sum/' },
  { id: 11, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', topic: 'Sliding Window', approach: 'Maintain a sliding window and a set/map of characters. Move the left pointer when a duplicate appears.', link: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
  { id: 12, title: 'Container With Most Water', difficulty: 'Medium', topic: 'Two Pointers', approach: 'Start at both ends and move the pointer at the shorter height because only that side limits the area.', link: 'https://leetcode.com/problems/container-with-most-water/' },
  { id: 13, title: 'Number of Islands', difficulty: 'Medium', topic: 'Graph / BFS', approach: 'Run DFS or BFS from every unvisited land cell and mark the entire connected component visited.', link: 'https://leetcode.com/problems/number-of-islands/' },
  { id: 14, title: 'Clone Graph', difficulty: 'Medium', topic: 'Graph', approach: 'Use DFS/BFS with a map from original nodes to cloned nodes to handle cycles safely.', link: 'https://leetcode.com/problems/clone-graph/' },
  { id: 15, title: 'Course Schedule', difficulty: 'Medium', topic: 'Graph / Topological Sort', approach: 'Build dependency edges and use indegrees with BFS. A cycle means not all courses can be completed.', link: 'https://leetcode.com/problems/course-schedule/' },
  { id: 16, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', topic: 'Tree / BFS', approach: 'Use a queue and process nodes level by level, recording each level before moving to the next.', link: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
  { id: 17, title: 'Lowest Common Ancestor of a Binary Tree', difficulty: 'Medium', topic: 'Tree', approach: 'Recursively search both subtrees. When both sides contain a target, the current node is the common ancestor.', link: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/' },
  { id: 18, title: 'Validate Binary Search Tree', difficulty: 'Medium', topic: 'Tree', approach: 'Carry lower and upper bounds through recursion so every node stays within the valid BST range.', link: 'https://leetcode.com/problems/validate-binary-search-tree/' },
  { id: 19, title: 'Coin Change', difficulty: 'Medium', topic: 'Dynamic Programming', approach: 'Let dp[x] be the minimum coins needed for amount x and build it from smaller amounts.', link: 'https://leetcode.com/problems/coin-change/' },
  { id: 20, title: 'Word Break', difficulty: 'Medium', topic: 'Dynamic Programming', approach: 'Use dp over prefixes and mark a position reachable when a dictionary word ends there.', link: 'https://leetcode.com/problems/word-break/' },
  { id: 21, title: 'LRU Cache', difficulty: 'Medium', topic: 'Design / HashMap', approach: 'Combine a HashMap for O(1) lookup with a doubly linked list for O(1) recency updates.', link: 'https://leetcode.com/problems/lru-cache/' },
  { id: 22, title: 'Merge Intervals', difficulty: 'Medium', topic: 'Intervals', approach: 'Sort by start time and merge the current interval whenever the next interval overlaps it.', link: 'https://leetcode.com/problems/merge-intervals/' },
  { id: 23, title: 'Kth Largest Element in an Array', difficulty: 'Medium', topic: 'Heap / Quickselect', approach: 'A min-heap of size k keeps the k largest values; the root is the kth largest.', link: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
  { id: 24, title: 'Subsets', difficulty: 'Medium', topic: 'Backtracking', approach: 'For every element, branch into two choices: include it or skip it.', link: 'https://leetcode.com/problems/subsets/' },
  { id: 25, title: 'Permutations', difficulty: 'Medium', topic: 'Backtracking', approach: 'Build the permutation one position at a time while tracking which values are already used.', link: 'https://leetcode.com/problems/permutations/' },
  { id: 26, title: 'Climbing Stairs', difficulty: 'Easy', topic: 'Dynamic Programming', approach: 'The number of ways to reach step n equals the ways to reach n-1 plus n-2.', link: 'https://leetcode.com/problems/climbing-stairs/' },
  { id: 27, title: 'Min Stack', difficulty: 'Medium', topic: 'Stack / Design', approach: 'Maintain a second stack containing the minimum value at every stack depth.', link: 'https://leetcode.com/problems/min-stack/' },
  { id: 28, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', topic: 'Binary Search', approach: 'At each step one half is sorted. Determine which half contains the target and discard the other.', link: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
  { id: 29, title: 'Trapping Rain Water', difficulty: 'Hard', topic: 'Two Pointers', approach: 'Use left/right maxima and move the side with the smaller maximum to accumulate trapped water.', link: 'https://leetcode.com/problems/trapping-rain-water/' },
  { id: 30, title: 'Merge k Sorted Lists', difficulty: 'Hard', topic: 'Heap / Linked List', approach: 'Put the head of each list into a min-heap and repeatedly extract the smallest node.', link: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
]

const teamMembers: TeamMember[] = [
  { id: 1, name: 'Aarav Sharma', role: 'Backend Developer', skills: ['Java', 'Spring Boot', 'PostgreSQL'], goal: 'Build a production-style full-stack project', match: 92 },
  { id: 2, name: 'Priya Mehta', role: 'Frontend Developer', skills: ['React', 'TypeScript', 'Tailwind'], goal: 'Looking for a backend teammate', match: 89 },
  { id: 3, name: 'Rohan Verma', role: 'Cloud & DevOps', skills: ['AWS', 'Docker', 'CI/CD'], goal: 'Build a deployable SaaS project', match: 84 },
  { id: 4, name: 'Ananya Singh', role: 'ML Engineer', skills: ['Python', 'FastAPI', 'ML'], goal: 'Create an AI-powered developer tool', match: 78 },
]

const communityPosts: CommunityPost[] = [
  { id: 1, name: 'Priya', role: 'Frontend Developer', avatar: 'P', text: 'Just completed my first 25 DSA problems this month! Should I focus next on graphs or dynamic programming?', likes: 18, comments: 7, tag: 'DSA' },
  { id: 2, name: 'Aarav', role: 'Backend Developer', avatar: 'A', text: 'Built a Spring Boot REST API with PostgreSQL today. The biggest lesson: clean service boundaries make debugging much easier.', likes: 31, comments: 9, tag: 'Project' },
  { id: 3, name: 'Rohan', role: 'DevOps Learner', avatar: 'R', text: 'Docker finally clicked for me: image = blueprint, container = running instance. Small mental models help a lot.', likes: 24, comments: 4, tag: 'Learning' },
]

const dailyQuestions = [
  { q: 'What is dependency injection in Spring?', a: 'Dependency Injection means an object receives its dependencies from the framework instead of constructing them itself. In Spring, the container manages these objects and wires them together.', tip: 'Mention constructor injection and give a small real-world example.' },
  { q: 'What is the difference between GET and POST?', a: 'GET is generally used to retrieve a resource and should be safe/idempotent. POST is commonly used to submit data or create a resource and may change server state.', tip: 'Interviewers often follow up with PUT vs PATCH.' },
  { q: 'What is an index in a database?', a: 'An index is a data structure that helps the database find rows faster without scanning the whole table. The trade-off is additional storage and slower writes.', tip: 'Explain why indexing every column is not a good idea.' },
  { q: 'What is the difference between HashMap and ConcurrentHashMap?', a: 'HashMap is not designed for concurrent modification, while ConcurrentHashMap supports safe concurrent access with fine-grained synchronization techniques.', tip: 'Be ready to discuss null keys and values.' },
  { q: 'What is the purpose of a load balancer?', a: 'A load balancer distributes incoming traffic across multiple servers, improving availability, scalability and fault tolerance.', tip: 'Mention health checks and horizontal scaling.' },
  { q: 'What is a database transaction?', a: 'A transaction groups operations into a unit that follows ACID guarantees so the database can preserve consistency even when failures occur.', tip: 'Know a practical example such as transferring money.' },
  { q: 'What is caching and when should you use it?', a: 'Caching stores frequently accessed data closer to the application so repeated requests can avoid expensive database or network work.', tip: 'Mention cache invalidation and stale data.' },
]

const dailyReadings = [
  { title: 'Spring Dependency Injection', category: 'Spring Boot', minutes: 10, summary: 'Understand IoC, dependency injection and why constructor injection is preferred.', bullets: ['IoC means the framework controls object creation.', 'Constructor injection makes dependencies explicit.', 'Dependency injection improves testability.'] },
  { title: 'REST API Design Checklist', category: 'Backend', minutes: 12, summary: 'A practical checklist for building predictable and interview-ready REST APIs.', bullets: ['Use meaningful resource URLs.', 'Choose HTTP methods and status codes carefully.', 'Validate inputs and return consistent errors.'] },
  { title: 'SQL Joins in Interviews', category: 'SQL', minutes: 9, summary: 'Refresh INNER, LEFT, RIGHT and self joins with interview-style reasoning.', bullets: ['INNER JOIN keeps matching rows.', 'LEFT JOIN keeps every row from the left table.', 'Indexes can make joins much faster.'] },
  { title: 'Java HashMap Internals', category: 'Java', minutes: 13, summary: 'Know what happens when put() and get() are called and why collisions matter.', bullets: ['Hashing maps keys toward buckets.', 'Collisions require additional handling.', 'Good hashCode/equals implementations are important.'] },
  { title: 'Docker Mental Model', category: 'DevOps', minutes: 8, summary: 'Images, containers, ports and volumes explained for backend interviews.', bullets: ['An image is a packaged template.', 'A container is a running instance.', 'Volumes persist data beyond a container lifecycle.'] },
  { title: 'Caching Fundamentals', category: 'System Design', minutes: 11, summary: 'Learn where caching fits and the trade-offs interviewers expect you to mention.', bullets: ['Cache hot data.', 'Think about TTL and invalidation.', 'Watch for stale data and cache stampedes.'] },
  { title: 'CAP Theorem in Simple Terms', category: 'System Design', minutes: 10, summary: 'Understand consistency, availability and partition tolerance without memorizing definitions.', bullets: ['Network partitions are unavoidable in distributed systems.', 'Design choices depend on product requirements.', 'Explain trade-offs rather than reciting the theorem.'] },
]

function App() {
  const [demo, setDemo] = useState(false)
  const [token, setToken] = useState<string | null>(
    localStorage.getItem('token')
  )

  const [profile, setProfile] = useState<Profile | null>(null)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [message, setMessage] = useState('')
  const [chatResponse, setChatResponse] =
    useState<ChatResponse | null>(null)

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [page, setPage] = useState<Page>('dashboard')
  const [menuOpen, setMenuOpen] = useState(false)

  const [completedCourses, setCompletedCourses] = useState<number[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem('mentor_completed_courses') || '[]'
      )
    } catch {
      return []
    }
  })

  const [completedReadings, setCompletedReadings] = useState<number[]>(() => {
    try {
      return JSON.parse(
        localStorage.getItem('mentor_completed_readings') || '[]'
      )
    } catch {
      return []
    }
  })

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [selectedReading, setSelectedReading] = useState<Reading | null>(null)

  const [interviewDate, setInterviewDate] = useState<string>(() => localStorage.getItem('codeveda_interview_date') || '')
  const [dailyMinutes, setDailyMinutes] = useState<number>(() => Number(localStorage.getItem('codeveda_daily_minutes') || 120))
  const [targetRole, setTargetRole] = useState<string>(() => localStorage.getItem('codeveda_target_role') || 'Backend Software Engineer')
  const [completedDsa, setCompletedDsa] = useState<number[]>(() => JSON.parse(localStorage.getItem('codeveda_dsa') || '[]'))
  const [likedPosts, setLikedPosts] = useState<number[]>(() => JSON.parse(localStorage.getItem('codeveda_likes') || '[]'))
  const [connectedMembers, setConnectedMembers] = useState<number[]>(() => JSON.parse(localStorage.getItem('codeveda_connections') || '[]'))
  const [questionIndex, setQuestionIndex] = useState(() => new Date().getDate() % dailyQuestions.length)
  const [readingIndex, setReadingIndex] = useState(() => new Date().getDate() % dailyReadings.length)
  const [showCareerSetup, setShowCareerSetup] = useState(false)
  const [teamSearch, setTeamSearch] = useState('')
  const [communityTag, setCommunityTag] = useState('All')
  const [postDraft, setPostDraft] = useState('')
  const [personalPosts, setPersonalPosts] = useState<CommunityPost[]>(() => JSON.parse(localStorage.getItem('codeveda_personal_posts') || '[]'))
  const [questionRevealed, setQuestionRevealed] = useState(false)


  useEffect(() => {
    if (token) {
      loadProfile(token)
    }
  }, [token])

  useEffect(() => {
    localStorage.setItem(
      'mentor_completed_courses',
      JSON.stringify(completedCourses)
    )
  }, [completedCourses])

  useEffect(() => {
    localStorage.setItem(
      'mentor_completed_readings',
      JSON.stringify(completedReadings)
    )
  }, [completedReadings])


  useEffect(() => localStorage.setItem('codeveda_interview_date', interviewDate), [interviewDate])
  useEffect(() => localStorage.setItem('codeveda_daily_minutes', String(dailyMinutes)), [dailyMinutes])
  useEffect(() => localStorage.setItem('codeveda_target_role', targetRole), [targetRole])
  useEffect(() => localStorage.setItem('codeveda_dsa', JSON.stringify(completedDsa)), [completedDsa])
  useEffect(() => localStorage.setItem('codeveda_likes', JSON.stringify(likedPosts)), [likedPosts])
  useEffect(() => localStorage.setItem('codeveda_connections', JSON.stringify(connectedMembers)), [connectedMembers])
  useEffect(() => localStorage.setItem('codeveda_personal_posts', JSON.stringify(personalPosts)), [personalPosts])

  const completedCount = courses.filter((course) => completedCourses.includes(course.id)).length
  const totalCourses = courses.length
  const progress =
    totalCourses === 0 ? 0 : Math.round((completedCount / totalCourses) * 100)
  const nextCourse = courses.find((course) => !completedCourses.includes(course.id)) || null

  const daysLeft = interviewDate
    ? Math.max(0, Math.ceil((new Date(interviewDate + 'T23:59:59').getTime() - Date.now()) / 86400000))
    : null
  const currentQuestion = dailyQuestions[questionIndex]
  const currentReading = dailyReadings[readingIndex]
  const dsaProgress = Math.round((completedDsa.length / Math.max(dsaProblems.length, 1)) * 100)
  const readiness = Math.min(99, Math.round(progress * 0.35 + dsaProgress * 0.25 + (completedReadings.length / Math.max(readings.length, 1)) * 100 * 0.15 + 55 * 0.25))
  const xp = completedCourses.length * 100 + completedReadings.length * 20 + completedDsa.length * 25 + likedPosts.length * 2
  const level = Math.floor(xp / 250) + 1

  const saveCareerSetup = () => {
    setShowCareerSetup(false)
  }

  const toggleDsa = (id: number) => setCompletedDsa((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  const toggleLike = (id: number) => setLikedPosts((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  const toggleConnection = (id: number) => setConnectedMembers((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])
  const refreshDailyQuestion = () => {
    setQuestionIndex((current) => (current + 1) % dailyQuestions.length)
    setQuestionRevealed(false)
  }

  const refreshDailyReading = () => {
    setReadingIndex((current) => (current + 1) % dailyReadings.length)
  }


  const loadProfile = async (jwt: string) => {
    try {
      setError('')

      const response = await axios.get<Profile>(
        `${API_URL}/api/student/profile`,
        {
          headers: {
            Authorization: `Bearer ${jwt}`,
          },
        }
      )

      setProfile(response.data)
    } catch (err) {
      console.error('Profile error:', err)

      localStorage.removeItem('token')
      setToken(null)
      setProfile(null)

      setError('Your session has expired. Please login again.')
    }
  }

  const login = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await axios.post<LoginResponse>(
        `${API_URL}/api/auth/login`,
        {
          email: email.trim(),
          password,
        }
      )

      const jwt = response.data.token

      if (!jwt) {
        throw new Error('JWT token was not returned by the server.')
      }

      localStorage.setItem('token', jwt)
      setToken(jwt)

      setEmail('')
      setPassword('')
    } catch (err) {
      console.error('Login error:', err)

      if (axios.isAxiosError(err)) {
        if (err.response) {
          if (err.response.status === 401) {
            setError('Invalid email or password.')
          } else if (err.response.status === 403) {
            setError('Access denied. Please check your account.')
          } else {
            setError(
              err.response.data?.message ||
                `Login failed (${err.response.status}).`
            )
          }
        } else if (err.request) {
          setError(
            'Cannot connect to the backend. Make sure Spring Boot is running on port 8080.'
          )
        } else {
          setError('Unable to send login request.')
        }
      } else {
        setError('Login failed.')
      }
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
    setProfile(null)
    setChatResponse(null)
    setMessage('')
    setError('')
    setPage('dashboard')
    setMenuOpen(false)
  }

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!message.trim() || !token) {
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await axios.post<ChatResponse>(
        `${API_URL}/api/student/chat`,
        {
          message: message.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setChatResponse(response.data)
      setMessage('')
    } catch (err) {
      console.error('Chat error:', err)

      if (axios.isAxiosError(err)) {
        if (
          err.response?.status === 401 ||
          err.response?.status === 403
        ) {
          logout()
          setError('Your session expired. Please login again.')
        } else {
          setError(
            err.response?.data?.message ||
              'Unable to get a response from Mentor AI.'
          )
        }
      } else {
        setError('Unable to get a response from Mentor AI.')
      }
    } finally {
      setLoading(false)
    }
  }

  const goTo = (destination: Page) => {
    setPage(destination)
    setMenuOpen(false)
    setSelectedCourse(null)
    setSelectedReading(null)

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const toggleCourse = (courseId: number) => {
    setCompletedCourses((previous) =>
      previous.includes(courseId)
        ? previous.filter((id) => id !== courseId)
        : [...previous, courseId]
    )
  }

  const toggleReading = (readingId: number) => {
    setCompletedReadings((previous) =>
      previous.includes(readingId)
        ? previous.filter((id) => id !== readingId)
        : [...previous, readingId]
    )
  }

  const firstName =
    profile?.fullName?.split(' ')[0] || 'Student'

  const careerGoal =
    profile?.careerGoal || 'Backend Software Engineer'

  /*
   * LOGIN
   */
  if (!token && demo) {
    return <main className="cv-demo">
      <button onClick={() => setDemo(false)}>← Back to sign in</button>
      <Practice owner="guest" />
    </main>
  }
  if (!token) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="logo">M</div>

          <h1>CodeVeda</h1>

          <p className="subtitle">
            The AI That Learns How You Learn
          </p>

          <form onSubmit={login}>
            <label htmlFor="email">Email</label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setError('')
              }}
              placeholder="Enter your email"
              autoComplete="email"
              required
            />

            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                setError('')
              }}
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />

            {error && <p className="error">{error}</p>}

            <button
              className="primary-button login-button"
              type="submit"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          <button className="cv-try" onClick={() => setDemo(true)}>Try interview practice without signing in →</button>
        </div>
      </div>
    )
  }

  /*
   * HEADER
   */
  const renderHeader = () => (
    <header className="navbar">
      <button
        className="brand"
        onClick={() => goTo('dashboard')}
        aria-label="Go to dashboard"
      >
        <div className="logo small">M</div>
        <span>CodeVeda</span>
      </button>

      <div className="header-actions">
        <button
          className="profile-pill"
          onClick={() => goTo('profile')}
        >
          <span className="profile-mini">
            {firstName.charAt(0).toUpperCase()}
          </span>

          <span>{firstName}</span>

          <span className="profile-chevron">⌄</span>
        </button>

        <button
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
        >
          ⋮
        </button>
      </div>

      {menuOpen && (
        <div className="menu-dropdown">
          <button
            className={page === 'dashboard' ? 'menu-active' : ''}
            onClick={() => goTo('dashboard')}
          >
            🏠 Dashboard
          </button>

          <button
            className={page === 'mentor' ? 'menu-active' : ''}
            onClick={() => goTo('mentor')}
          >
            🤖 AI Mentor
          </button>

          <button
            className={page === 'learning' ? 'menu-active' : ''}
            onClick={() => goTo('learning')}
          >
            📚 Learning Path
          </button>

          <button
            className={page === 'profile' ? 'menu-active' : ''}
            onClick={() => goTo('profile')}
          >
            👤 My Profile
          </button>

          <button className={page === 'interview' ? 'menu-active' : ''} onClick={() => goTo('interview')}>🎯 Interview Prep</button>
          <button className={page === 'dsa' ? 'menu-active' : ''} onClick={() => goTo('dsa')}>🧠 DSA Practice</button>
          <button className={page === 'progress' ? 'menu-active' : ''} onClick={() => goTo('progress')}>📊 Progress</button>
          <button className={page === 'team' ? 'menu-active' : ''} onClick={() => goTo('team')}>🤝 Team Finder</button>
          <button className={page === 'community' ? 'menu-active' : ''} onClick={() => goTo('community')}>🌐 Community</button>

          <div className="menu-divider" />

          <button className="menu-logout" onClick={logout}>
            🚪 Logout
          </button>
        </div>
      )}
    </header>
  )

  /*
   * DASHBOARD
   */
  const renderDashboard = () => (
    <section className="page-section codeveda-dashboard">
      <div className="dashboard-hero compact-hero">
        <div className="hero-copy">
          <div className="hero-badge">✨ CODEVEDA INTERVIEW MODE</div>
          <h1>Prepare smarter.<br /><span>Get interview ready.</span></h1>
          <p className="hero-description">{firstName}, your preparation plan adapts to your target role, time and interview date.</p>
          <div className="hero-buttons">
            <button className="primary-button" onClick={() => goTo('interview')}>Start today's plan →</button>
            <button className="secondary-button" onClick={() => setShowCareerSetup(true)}>⚙ Set interview goal</button>
          </div>
        </div>
        <div className="readiness-card">
          <div className="readiness-top"><span>INTERVIEW READINESS</span><strong>{readiness}%</strong></div>
          <div className="progress-bar"><div className="progress-fill" style={{ width: `${readiness}%` }} /></div>
          <p>{daysLeft === null ? 'Set an interview date to get a personalized countdown.' : `${daysLeft} days left for ${targetRole}.`}</p>
          <div className="readiness-stats"><span>🧠 DSA {dsaProgress}%</span><span>📚 Learning {progress}%</span></div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card"><span>⏳</span><div><small>INTERVIEW</small><strong>{daysLeft === null ? 'Not set' : `${daysLeft} days`}</strong></div></div>
        <div className="stat-card"><span>⏱️</span><div><small>DAILY TARGET</small><strong>{dailyMinutes} min</strong></div></div>
        <div className="stat-card"><span>🔥</span><div><small>STREAK</small><strong>7 days</strong></div></div>
        <div className="stat-card"><span>⭐</span><div><small>LEVEL {level}</small><strong>{xp} XP</strong></div></div>
      </div>

      <div className="dashboard-two-col">
        <div className="dashboard-panel">
          <div className="panel-heading"><div><span className="small-label">TODAY'S PLAN</span><h2>{dailyMinutes >= 120 ? '2 hour focused sprint' : 'Focused daily sprint'}</h2></div><button onClick={() => goTo('interview')}>View plan →</button></div>
          {['Java / Backend', 'DSA practice', 'Reading for Today', 'AI Interview Question'].map((item, i) => <div className="plan-row" key={item}><span className="plan-check">{i === 0 ? '✓' : '○'}</span><strong>{item}</strong><span>{[30, 40, 15, 15][i]} min</span></div>)}
        </div>
        <div className="dashboard-panel daily-question-card">
          <div className="panel-heading"><div><span className="small-label">QUESTION OF THE DAY</span><h2>🎤 {currentQuestion.q}</h2></div><button className="panel-link" onClick={refreshDailyQuestion}>Next question ↻</button></div>
          {!questionRevealed ? <button className="primary-button" onClick={() => setQuestionRevealed(true)}>Reveal strong answer</button> : <><p>{currentQuestion.a}</p><div className="tip-box">💡 <strong>Interview tip:</strong> {currentQuestion.tip}</div></>}
        </div>
      </div>

      <div className="dashboard-two-col">
        <div className="dashboard-panel reading-today-panel">
          <div className="reading-icon large">📖</div><div><div className="panel-heading"><div><span className="small-label">READING FOR TODAY</span><h2>{currentReading.title}</h2></div><button className="panel-link" onClick={refreshDailyReading}>Next reading ↻</button></div><p>{currentReading.summary}</p><div className="reading-footer"><span>{currentReading.category} · {currentReading.minutes} min</span><button onClick={() => setSelectedReading(readings[(readingIndex) % readings.length])}>Read learning guide →</button></div></div>
        </div>
        <div className="dashboard-panel community-preview">
          <div className="panel-heading"><div><span className="small-label">COMMUNITY</span><h2>Build with other developers</h2></div><button onClick={() => goTo('community')}>Open feed →</button></div>
          <p>Share progress, ask questions and find teammates who complement your skills.</p>
          <div className="mini-actions"><button onClick={() => goTo('team')}>🤝 Find teammates</button><button onClick={() => goTo('dsa')}>🧠 Practice DSA</button></div>
        </div>
      </div>

      {showCareerSetup && <div className="setup-backdrop"><div className="setup-modal"><button className="modal-close" onClick={() => setShowCareerSetup(false)}>×</button><span className="eyebrow">PERSONALIZED PREPARATION</span><h2>Set your interview goal</h2><label>Target role<input value={targetRole} onChange={(e) => setTargetRole(e.target.value)} /></label><label>Interview date<input type="date" value={interviewDate} onChange={(e) => setInterviewDate(e.target.value)} /></label><label>Daily preparation time<select value={dailyMinutes} onChange={(e) => setDailyMinutes(Number(e.target.value))}><option value={60}>1 hour</option><option value={90}>1.5 hours</option><option value={120}>2 hours</option><option value={180}>3 hours</option><option value={240}>4 hours</option></select></label><button className="primary-button" onClick={saveCareerSetup}>Save & build my plan</button></div></div>}
    </section>
  )

  const renderMentor = () => (
    <section className="page-section">
      <div className="page-title">
        <p className="eyebrow">MENTORAI</p>
        <h1>🤖 Ask MentorAI</h1>
        <p>Get personalized guidance about learning, projects, interviews and your career path.</p>
      </div>

      <div className="chat-card">
        <div className="chat-header">
          <div className="chat-identity">
            <div className="bot-avatar large">🤖</div>
            <div>
              <h2>Mentor AI</h2>
              <p>Your personal learning assistant</p>
            </div>
          </div>
          <div className="ai-status"><span /> AI Online</div>
        </div>

        <form className="chat-form" onSubmit={sendMessage}>
          <input
            type="text"
            value={message}
            onChange={(e) => { setMessage(e.target.value); setError('') }}
            placeholder="Ask: What should I learn next?"
            disabled={loading}
          />
          <button className="primary-button" type="submit" disabled={loading || !message.trim()}>
            {loading ? 'Thinking...' : 'Ask AI'}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {chatResponse && (
          <div className="ai-response">
            <div className="response-heading">
              <span>✨</span>
              <div><span className="small-label">RECOMMENDATION</span><h3>{chatResponse.career}</h3></div>
            </div>
            <p>{chatResponse.message}</p>
            {chatResponse.suggestedSkills?.length ? (
              <div className="response-section"><h4>Suggested Skills</h4><div className="skills">{chatResponse.suggestedSkills.map((skill) => <span className="skill" key={skill}>{skill}</span>)}</div></div>
            ) : null}
            {chatResponse.nextSteps?.length ? (
              <div className="response-section"><h4>Next Steps</h4><ol>{chatResponse.nextSteps.map((step) => <li key={step}>{step}</li>)}</ol></div>
            ) : null}
            {chatResponse.why && <div className="why"><h4>Why this recommendation?</h4><p>{chatResponse.why}</p></div>}
          </div>
        )}
      </div>
    </section>
  )

  const renderInterview = () => (
    <section className="page-section feature-page"><div className="page-title"><p className="eyebrow">INTERVIEW PREP</p><h1>🎯 Your interview training room</h1><p>Practice questions, follow a time-boxed plan and use MentorAI for feedback.</p></div>
      <div className="interview-banner"><div><span className="small-label">TARGET</span><h2>{targetRole}</h2><p>{daysLeft === null ? 'No interview date yet.' : `${daysLeft} days remaining`} · {dailyMinutes} minutes/day</p></div><button className="primary-button" onClick={() => goTo('mentor')}>🤖 Start AI Mock Interview</button></div>
      {profile && <Practice key={profile.userId} owner={String(profile.userId)} />}
      <div className="feature-grid three"><article className="dashboard-panel"><span className="feature-emoji">🎤</span><h2>Daily Question</h2><p>Practice one interview question every day and learn the follow-up.</p><button onClick={() => setQuestionRevealed(!questionRevealed)}>{questionRevealed ? 'Hide answer' : 'Show answer'}</button>{questionRevealed && <p className="answer-text">{currentQuestion.a}</p>}</article><article className="dashboard-panel"><span className="feature-emoji">🤖</span><h2>AI Mock Interview</h2><p>Answer aloud or type your response and use MentorAI to identify gaps.</p><button onClick={() => goTo('mentor')}>Practice with MentorAI →</button></article><article className="dashboard-panel"><span className="feature-emoji">📋</span><h2>Preparation Plan</h2><p>Focus on the highest-impact topics before your interview date.</p><button onClick={() => setShowCareerSetup(true)}>Adjust plan →</button></article></div>
    </section>
  )

  const renderDsa = () => (
    <section className="page-section feature-page"><div className="page-title"><p className="eyebrow">DSA PRACTICE</p><h1>🧠 Interview DSA</h1><p>Use CodeVeda for the approach, then solve the problem on LeetCode.</p></div>
      <div className="dsa-progress dashboard-panel"><div><span className="small-label">YOUR DSA PROGRESS</span><h2>{completedDsa.length}/{dsaProblems.length} starter problems solved</h2></div><div className="progress-number">{dsaProgress}%</div><div className="progress-bar"><div className="progress-fill" style={{width:`${dsaProgress}%`}} /></div></div>
      <div className="dsa-list">{dsaProblems.map((p) => <article className={`dsa-card ${completedDsa.includes(p.id) ? 'dsa-done' : ''}`} key={p.id}><div className="dsa-number">{p.id}</div><div className="dsa-main"><div className="dsa-title-row"><h3>{p.title}</h3><span className={`difficulty ${p.difficulty.toLowerCase()}`}>{p.difficulty}</span></div><span className="dsa-topic">{p.topic}</span><p><strong>Approach:</strong> {p.approach}</p><div className="dsa-actions"><button onClick={() => toggleDsa(p.id)}>{completedDsa.includes(p.id) ? '✓ Solved' : 'Mark solved'}</button><a href={p.link} target="_blank" rel="noreferrer">Open on LeetCode ↗</a></div></div></article>)}</div>
    </section>
  )

  const renderTeam = () => {
    const filtered = teamMembers.filter(m => `${m.name} ${m.role} ${m.skills.join(' ')}`.toLowerCase().includes(teamSearch.toLowerCase()))
    return <section className="page-section feature-page"><div className="page-title"><p className="eyebrow">DEVELOPER NETWORK</p><h1>🤝 Find your team</h1><p>Find developers with complementary skills and shared project goals.</p></div><div className="search-bar"><input value={teamSearch} onChange={(e) => setTeamSearch(e.target.value)} placeholder="Search Java, React, AWS..." /></div><div className="team-grid">{filtered.map(m => <article className="team-card dashboard-panel" key={m.id}><div className="team-avatar">{m.name.charAt(0)}</div><div><span className="match">{m.match}% match</span><h2>{m.name}</h2><p>{m.role}</p><div className="skills">{m.skills.map(s => <span className="skill" key={s}>{s}</span>)}</div><p className="team-goal">🎯 {m.goal}</p><button onClick={() => toggleConnection(m.id)} className={connectedMembers.includes(m.id) ? 'connected-button' : 'primary-button'}>{connectedMembers.includes(m.id) ? '✓ Connected' : 'Connect'}</button></div></article>)}</div></section>
  }

  const renderCommunity = () => {
    const posts = [...personalPosts, ...communityPosts].filter(p => communityTag === 'All' || p.tag === communityTag)
    const publish = () => { if (!postDraft.trim()) return; setPersonalPosts(prev => [{id: Date.now(), name: firstName, role: careerGoal, avatar: firstName.charAt(0), text: postDraft.trim(), likes: 0, comments: 0, tag: 'Learning'}, ...prev]); setPostDraft('') }
    return <section className="page-section feature-page"><div className="page-title"><p className="eyebrow">CODEVEDA COMMUNITY</p><h1>🌐 Learn together</h1><p>Share wins, ask technical questions and discover project teammates.</p></div><div className="post-composer dashboard-panel"><textarea value={postDraft} onChange={(e) => setPostDraft(e.target.value)} placeholder="Share something you learned today..." /><div><span>💡 Learning · 🚀 Project · ❓ Question</span><button className="primary-button" onClick={publish}>Post update</button></div></div><div className="feed-filters">{['All','DSA','Project','Learning'].map(t => <button key={t} className={communityTag === t ? 'active-filter' : ''} onClick={() => setCommunityTag(t)}>{t}</button>)}</div><div className="feed">{posts.map(post => <article className="feed-card dashboard-panel" key={post.id}><div className="feed-avatar">{post.avatar}</div><div className="feed-body"><div className="feed-head"><div><strong>{post.name}</strong><span>{post.role}</span></div><span className="post-tag">{post.tag}</span></div><p>{post.text}</p><div className="feed-actions"><button onClick={() => toggleLike(post.id)}>❤️ {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}</button><button>💬 {post.comments}</button><button>🔖 Save</button></div></div></article>)}</div></section>
  }

  const renderProgress = () => <section className="page-section feature-page"><div className="page-title"><p className="eyebrow">YOUR PROGRESS</p><h1>📊 Becoming interview ready</h1><p>Your activity across CodeVeda turns into one simple readiness picture.</p></div><div className="big-progress dashboard-panel"><div className="readiness-ring">{readiness}%</div><div><span className="small-label">OVERALL READINESS</span><h2>Keep your momentum</h2><p>Complete one DSA problem, one reading and one interview question today.</p></div></div><div className="skill-progress-grid">{[['Backend learning', progress],['DSA',dsaProgress],['Reading',Math.round(completedReadings.length/Math.max(readings.length,1)*100)],['Interview practice',questionRevealed ? 70 : 35],['Community',Math.min(100, personalPosts.length*25+25)]].map(([name,value]) => <div className="dashboard-panel skill-progress" key={name as string}><div><strong>{name}</strong><span>{value}%</span></div><div className="progress-bar"><div className="progress-fill" style={{width:`${value}%`}} /></div></div>)}</div></section>

  /*
   * LEARNING PATH
   */
  const renderLearning = () => (
    <section className="learning-page">
      <div className="learning-hero">
        <div>
          <p className="eyebrow">PERSONALIZED LEARNING</p>

          <h1>📚 Start Your Learning Today!</h1>

          <p>
            Build practical backend engineering skills through
            structured courses and focused reading.
          </p>
        </div>

        <div className="learning-tabs">
          <button className="active-tab">
            Backend Engineering
          </button>

          <button>Java</button>
          <button>AI & ML</button>
        </div>
      </div>

      <div className="progress-card">
        <div className="progress-top">
          <div>
            <span className="progress-label">
              YOUR PROGRESS
            </span>

            <h2>{progress}% Complete</h2>

            <p>
              {completedCount}/{totalCourses} courses completed
            </p>
          </div>

          <div className="progress-circle">
            {progress}%
          </div>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        {nextCourse ? (
          <div className="continue-learning">
            <div>
              <span>CONTINUE LEARNING</span>

              <h3>
                {nextCourse.icon} {nextCourse.title}
              </h3>

              <p>{nextCourse.description}</p>
            </div>

            <button
              onClick={() => setSelectedCourse(nextCourse)}
            >
              Continue →
            </button>
          </div>
        ) : (
          <div className="complete-message">
            <div className="complete-icon">🎉</div>

            <div>
              <strong>Roadmap complete!</strong>

              <p>
                Excellent work. You have completed all
                recommended courses.
              </p>

              <button
                onClick={() => goTo('mentor')}
                className="secondary-button"
              >
                Ask AI Mentor for your next goal →
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="section-heading">
        <div>
          <h2>Courses</h2>

          <p>
            Recommended for your Backend Software Engineer
            journey
          </p>
        </div>

        <span>{courses.length} courses</span>
      </div>

      <div className="course-grid">
        {courses.map((course) => {
          const completed = completedCourses.includes(course.id)

          return (
            <article className="course-card" key={course.id}>
              <div className="course-cover">
                <div className="course-cover-glow" />

                <div className="course-icon">
                  {course.icon}
                </div>

                <span className="course-level">
                  {course.level}
                </span>

                {completed && (
                  <span className="completed-badge">
                    ✓ Completed
                  </span>
                )}
              </div>

              <div className="course-content">
                <h3>{course.title}</h3>

                <p>{course.description}</p>

                <div className="course-meta">
                  <span>⏱ {course.duration}</span>
                  <span>
                    📚 {course.topics.length} topics
                  </span>
                </div>

                <div className="course-topics">
                  {course.topics.slice(0, 3).map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>

                <button
                  className={
                    completed
                      ? 'course-button completed'
                      : 'course-button'
                  }
                  onClick={() => setSelectedCourse(course)}
                >
                  {completed
                    ? '✓ Review Course'
                    : 'Start Learning →'}
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <div className="section-heading reading-heading">
        <div>
          <h2>📖 Reading for Today</h2>

          <p>
            Short practical reading material to strengthen your
            fundamentals
          </p>
        </div>

        <span>
          {completedReadings.length}/{readings.length} read
        </span>
      </div>

      <div className="reading-grid">
        {readings.map((reading) => {
          const completed = completedReadings.includes(reading.id)

          return (
            <article
              className="reading-card"
              key={reading.id}
            >
              <div className="reading-icon">
                {reading.icon}
              </div>

              <div className="reading-body">
                <span className="reading-category">
                  {reading.category}
                </span>

                <h3>{reading.title}</h3>

                <p>{reading.description}</p>

                <div className="reading-footer">
                  <span>⏱ {reading.duration}</span>

                  <button
                    onClick={() => setSelectedReading(reading)}
                  >
                    {completed ? '✓ Read again' : 'Read →'}
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )

  /*
   * PROFILE
   */
  const renderProfile = () => (
    <section className="page-section">
      <div className="page-title">
        <p className="eyebrow">YOUR INFORMATION</p>

        <h1>👤 My Profile</h1>

        <p>
          Information used by MentorAI to personalize your
          learning path.
        </p>
      </div>

      <div className="profile-page-card">
        <div className="profile-avatar">
          {firstName.charAt(0).toUpperCase()}
        </div>

        <h2>{profile?.fullName || 'Student'}</h2>

        <p className="profile-email">
          {profile?.email || '-'}
        </p>

        <div className="profile-details">
          <div>
            <span>College</span>
            <strong>{profile?.college || '-'}</strong>
          </div>

          <div>
            <span>Course</span>
            <strong>{profile?.course || '-'}</strong>
          </div>

          <div>
            <span>Year</span>
            <strong>{profile?.year || '-'}</strong>
          </div>

          <div>
            <span>Career Goal</span>
            <strong>{careerGoal}</strong>
          </div>
        </div>

        <h3>Skills</h3>

        <div className="skills">
          {profile?.skills ? (
            profile.skills.split(',').map((skill) => (
              <span className="skill" key={skill.trim()}>
                {skill.trim()}
              </span>
            ))
          ) : (
            <span>No skills added</span>
          )}
        </div>

        <h3>Interests</h3>

        <p className="profile-interest">
          {profile?.interests || 'Not provided'}
        </p>
      </div>
    </section>
  )

  /*
   * COURSE DETAIL
   */
  const renderCourseDetail = () => {
    if (!selectedCourse) {
      return null
    }

    const completed = completedCourses.includes(
      selectedCourse.id
    )

    return (
      <section className="page-section">
        <button
          className="back-button"
          onClick={() => setSelectedCourse(null)}
        >
          ← Back to Learning Path
        </button>

        <div className="course-detail-header">
          <div className="detail-icon">
            {selectedCourse.icon}
          </div>

          <div>
            <p className="eyebrow">COURSE</p>

            <h1>{selectedCourse.title}</h1>

            <p>{selectedCourse.description}</p>
          </div>
        </div>

        <div className="detail-info">
          <span>📊 {selectedCourse.level}</span>
          <span>⏱ {selectedCourse.duration}</span>
          <span>
            📚 {selectedCourse.topics.length} topics
          </span>
        </div>

        <div className="syllabus">
          <div className="detail-section-title">
            <div>
              <span className="small-label">
                COURSE CONTENT
              </span>

              <h2>📋 Syllabus</h2>
            </div>

            <span>
              {selectedCourse.topics.length} lessons
            </span>
          </div>

          {selectedCourse.topics.map((topic, index) => (
            <div className="syllabus-row" key={topic}>
              <div className="syllabus-number">
                {index + 1}
              </div>

              <div>
                <strong>{topic}</strong>

                <p>
                  Learn the core concepts and practice this
                  topic with practical backend examples.
                </p>
              </div>

              <span>→</span>
            </div>
          ))}
        </div>

        <div className="course-reading">
          <div className="detail-section-title">
            <div>
              <span className="small-label">
                RECOMMENDED READING
              </span>

              <h2>📖 Build Strong Fundamentals</h2>
            </div>
          </div>

          <div className="reading-highlight">
            <div className="reading-highlight-icon">
              📘
            </div>

            <div>
              <h3>
                Understand before you move to the next topic
              </h3>

              <p>
                Read the learning guides in the Learning Path
                and practice each concept before moving into
                more advanced backend architecture.
              </p>
            </div>

            <button
              className="secondary-button"
              onClick={() => goTo('learning')}
            >
              View Reading →
            </button>
          </div>
        </div>

        <button
          className={
            completed
              ? 'complete-course-button completed'
              : 'complete-course-button'
          }
          onClick={() => toggleCourse(selectedCourse.id)}
        >
          {completed
            ? '✓ Course Completed'
            : 'Mark Course as Complete'}
        </button>
      </section>
    )
  }

  /*
   * READING DETAIL
   */
  const renderReadingDetail = () => {
    if (!selectedReading) {
      return null
    }

    const completed = completedReadings.includes(
      selectedReading.id
    )

    return (
      <div className="reading-modal-backdrop">
        <article className="reading-modal">
          <button
            className="reading-close"
            onClick={() => setSelectedReading(null)}
            aria-label="Close reading"
          >
            ×
          </button>

          <div className="reading-modal-icon">
            {selectedReading.icon}
          </div>

          <span className="reading-category">
            {selectedReading.category}
          </span>

          <h2>{selectedReading.title}</h2>

          <div className="reading-modal-meta">
            ⏱ {selectedReading.duration}
          </div>

          <p className="reading-intro">
            {selectedReading.description}
          </p>

          <div className="reading-content">
            {selectedReading.content.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <button
            className={
              completed
                ? 'complete-course-button completed'
                : 'complete-course-button'
            }
            onClick={() => {
              toggleReading(selectedReading.id)
              setSelectedReading(null)
            }}
          >
            {completed
              ? '✓ Reading Completed'
              : 'Mark Reading as Complete'}
          </button>
        </article>
      </div>
    )
  }

  return (
    <div className="app">
      {renderHeader()}

      <main className="dashboard">
        {selectedCourse ? (
          renderCourseDetail()
        ) : (
          <>
            {page === 'dashboard' && renderDashboard()}
            {page === 'mentor' && renderMentor()}
            {page === 'learning' && renderLearning()}
            {page === 'profile' && renderProfile()}
            {page === 'interview' && renderInterview()}
            {page === 'dsa' && renderDsa()}
            {page === 'team' && renderTeam()}
            {page === 'community' && renderCommunity()}
            {page === 'progress' && renderProgress()}
          </>
        )}
      </main>

      {renderReadingDetail()}
    </div>
  )
}

export default App
