export interface Reading {
  id: number
  title: string
  description: string
  category: string
  duration: string
  icon: string
  content: string[]
}

export const readings: Reading[] = [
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

export const dsaProblems: DsaProblem[] = [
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

export const dailyQuestions = [
  { q: 'What is dependency injection in Spring?', a: 'Dependency Injection means an object receives its dependencies from the framework instead of constructing them itself. In Spring, the container manages these objects and wires them together.', tip: 'Mention constructor injection and give a small real-world example.' },
  { q: 'What is the difference between GET and POST?', a: 'GET is generally used to retrieve a resource and should be safe/idempotent. POST is commonly used to submit data or create a resource and may change server state.', tip: 'Interviewers often follow up with PUT vs PATCH.' },
  { q: 'What is an index in a database?', a: 'An index is a data structure that helps the database find rows faster without scanning the whole table. The trade-off is additional storage and slower writes.', tip: 'Explain why indexing every column is not a good idea.' },
  { q: 'What is the difference between HashMap and ConcurrentHashMap?', a: 'HashMap is not designed for concurrent modification, while ConcurrentHashMap supports safe concurrent access with fine-grained synchronization techniques.', tip: 'Be ready to discuss null keys and values.' },
  { q: 'What is the purpose of a load balancer?', a: 'A load balancer distributes incoming traffic across multiple servers, improving availability, scalability and fault tolerance.', tip: 'Mention health checks and horizontal scaling.' },
  { q: 'What is a database transaction?', a: 'A transaction groups operations into a unit that follows ACID guarantees so the database can preserve consistency even when failures occur.', tip: 'Know a practical example such as transferring money.' },
  { q: 'What is caching and when should you use it?', a: 'Caching stores frequently accessed data closer to the application so repeated requests can avoid expensive database or network work.', tip: 'Mention cache invalidation and stale data.' },
]

