

// Mock users
export const users = [
    {
      id: '1',
      name: 'Emma Wilson',
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      id: '2',
      name: 'James Rodriguez',
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      id: '3',
      name: 'Olivia Chen',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    {
      id: '4',
      name: 'Noah Kim',
      avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=150',
    }
  ];
  
  // Mock comments
  export const comments = [
    {
      id: '1',
      postId: '1',
      user: users[0],
      content: 'This is really insightful. Thanks for sharing!',
      date: '2025-03-15T09:24:00Z',
      likes: 8,
      parentId: null,
    },
    {
      id: '2',
      postId: '1',
      user: users[1],
      content: 'I agree with Emma. This post has given me a lot to think about.',
      date: '2025-03-15T10:05:00Z',
      likes: 3,
      parentId: '1',
    },
    {
      id: '3',
      postId: '1',
      user: users[2],
      content: 'Have you considered the alternative viewpoint though?',
      date: '2025-03-15T11:30:00Z',
      likes: 5,
      parentId: null,
    },
    {
      id: '4',
      postId: '1',
      user: users[3],
      content: 'Good point, Olivia. There are definitely multiple perspectives to consider here.',
      date: '2025-03-15T12:15:00Z',
      likes: 2,
      parentId: '3',
    },
    {
      id: '5',
      postId: '2',
      user: users[1],
      content: 'This technology seems promising. Looking forward to trying it out.',
      date: '2025-03-14T15:20:00Z',
      likes: 7,
      parentId: null,
    },
    {
      id: '6',
      postId: '2',
      user: users[0],
      content: 'I was able to implement it last week - it works great!',
      date: '2025-03-14T16:45:00Z',
      likes: 9,
      parentId: '5',
    },
    {
      id: '7',
      postId: '3',
      user: users[2],
      content: 'These design tips are going to be really helpful for my next project.',
      date: '2025-03-13T08:30:00Z',
      likes: 11,
      parentId: null,
    },
    {
      id: '8',
      postId: '4',
      user: users[3],
      content: 'Fascinating read! The travel insights are spot on.',
      date: '2025-03-11T14:10:00Z',
      likes: 6,
      parentId: null,
    },
    {
      id: '9',
      postId: '5',
      user: users[0],
      content: 'This recipe turned out amazing. My family loved it!',
      date: '2025-03-10T19:25:00Z',
      likes: 15,
      parentId: null,
    },
    {
      id: '10',
      postId: '6',
      user: users[1],
      content: 'The fitness routine is challenging but effective.',
      date: '2025-03-09T07:15:00Z',
      likes: 8,
      parentId: null,
    }
  ];
  
  // Mock posts
  export const posts = [
    {
      id: '1',
      title: 'The Future of Web Development',
      image: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      date: '2025-03-15T08:00:00Z',
      excerpt: 'Exploring the latest trends and technologies shaping the future of web development.',
      content: `
        <p>Web development continues to evolve at a rapid pace, with new technologies and methodologies emerging regularly. In this post, we'll explore some of the most exciting trends that are shaping the future of web development.</p>
        
        <h3>1. Web Assembly</h3>
        <p>WebAssembly (WASM) is revolutionizing what's possible in the browser. By allowing code written in languages like C, C++, and Rust to run in the browser at near-native speed, WASM is enabling more complex applications to run on the web.</p>
        
        <h3>2. AI-Enhanced Development</h3>
        <p>Artificial intelligence is increasingly being integrated into development workflows. From AI-powered code completion to automated testing and debugging, these tools are making developers more productive and efficient.</p>
        
        <h3>3. Edge Computing</h3>
        <p>As applications become more distributed, edge computing is becoming increasingly important. By processing data closer to where it's needed, developers can create faster, more responsive applications with reduced latency.</p>
        
        <h3>4. Progressive Web Applications</h3>
        <p>PWAs continue to bridge the gap between web and native applications, offering offline functionality, push notifications, and app-like interfaces while maintaining the reach and accessibility of the web.</p>
        
        <h3>5. Serverless Architecture</h3>
        <p>Serverless computing is changing how developers build and deploy applications. By abstracting away infrastructure management, developers can focus more on writing code and less on maintaining servers.</p>
        
        <p>As these technologies mature and new ones emerge, the web development landscape will continue to evolve. Staying informed and adaptable will be key for developers looking to remain at the forefront of this exciting field.</p>
      `,
      author: users[0],
      commentsCount: 4,
    },
    {
      id: '2',
      title: 'Blockchain Technology in 2025',
      image: 'https://images.pexels.com/photos/6781340/pexels-photo-6781340.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      date: '2025-03-14T10:30:00Z',
      excerpt: 'A comprehensive overview of blockchain technology advancements and applications in 2025.',
      content: `
        <p>Blockchain technology has evolved significantly since its inception with Bitcoin. In 2025, we're seeing a wide range of applications across various industries that go far beyond cryptocurrencies.</p>
        
        <h3>Enterprise Adoption</h3>
        <p>Major corporations have now integrated blockchain solutions into their core business processes. Supply chain management, in particular, has seen tremendous benefits from the transparency and traceability that blockchain provides.</p>
        
        <h3>Interoperability Solutions</h3>
        <p>One of the biggest developments has been the creation of effective bridges between different blockchain networks, allowing for seamless data and value transfer across previously siloed systems.</p>
        
        <h3>Sustainable Consensus Mechanisms</h3>
        <p>Energy-efficient consensus algorithms have largely replaced the energy-intensive proof-of-work systems, addressing one of the major criticisms of early blockchain implementations.</p>
        
        <h3>Decentralized Finance (DeFi) 2.0</h3>
        <p>The second generation of DeFi applications has introduced more sophisticated financial instruments while incorporating better security measures and regulatory compliance features.</p>
        
        <h3>Real-World Asset Tokenization</h3>
        <p>The tokenization of physical assets such as real estate, art, and commodities has created new markets and investment opportunities that were previously inaccessible to many.</p>
        
        <p>As blockchain technology continues to mature, we can expect to see further innovation and adoption across industries, potentially transforming how we think about digital trust and value exchange.</p>
      `,
      author: users[1],
      commentsCount: 2,
    },
    {
      id: '3',
      title: 'UI/UX Design Principles for 2025',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      date: '2025-03-13T09:45:00Z',
      excerpt: 'Essential design principles for creating exceptional user experiences in 2025.',
      content: `
        <p>As digital interfaces become increasingly integrated into our daily lives, the principles of good UI/UX design continue to evolve. Here are some essential design principles for creating exceptional user experiences in 2025.</p>
        
        <h3>1. Anticipatory Design</h3>
        <p>Leveraging AI and machine learning to predict user needs and preferences, anticipatory design aims to reduce the cognitive load on users by presenting the most relevant options before they even ask.</p>
        
        <h3>2. Inclusive Design</h3>
        <p>Designing for accessibility is no longer optional. Inclusive design ensures that digital products are usable by people with a wide range of abilities, situations, and resources.</p>
        
        <h3>3. Mindful Digital Experiences</h3>
        <p>As digital fatigue becomes more prevalent, designing with users' mental wellbeing in mind is crucial. This includes considerations like reducing notification anxiety and creating calm, focused interfaces.</p>
        
        <h3>4. Immersive Interfaces</h3>
        <p>With the advancement of AR and VR technologies, designing for immersive experiences requires a new set of principles that account for spatial awareness, physical comfort, and natural interaction patterns.</p>
        
        <h3>5. Data-Informed Design</h3>
        <p>While data has long informed design decisions, the sophistication of analytics tools now allows for more nuanced insights into user behavior, enabling designers to create more intuitive and effective interfaces.</p>
        
        <p>By embracing these principles, designers can create digital experiences that are not only visually appealing but also truly enhance users' lives.</p>
      `,
      author: users[2],
      commentsCount: 1,
    },
    {
      id: '4',
      title: 'Remote Work and Digital Nomadism in 2025',
      image: 'https://images.pexels.com/photos/3760069/pexels-photo-3760069.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      date: '2025-03-11T11:15:00Z',
      excerpt: 'How remote work and digital nomadism are reshaping the global workforce and economy.',
      content: `
        <p>Remote work and digital nomadism have transformed from pandemic-era necessities to established lifestyle choices. Here's how these trends are continuing to evolve in 2025.</p>
        
        <h3>The Rise of Nomad Hubs</h3>
        <p>Cities around the world are competing to attract digital nomads through special visas, coworking infrastructure, and community initiatives. These "nomad hubs" are becoming economic powerhouses in their own right.</p>
        
        <h3>Virtual Collaboration Evolution</h3>
        <p>Collaboration tools have evolved significantly, with immersive virtual workspaces and spatial audio creating a sense of presence that rivals physical offices for many types of work.</p>
        
        <h3>Remote Work Policy Standardization</h3>
        <p>As remote work has become permanent for many companies, HR policies have matured to address challenges like cross-border employment, time zone management, and equitable advancement opportunities.</p>
        
        <h3>Digital Nomad Insurance and Benefits</h3>
        <p>Specialized insurance products and benefits packages designed specifically for location-independent workers have emerged, addressing healthcare, retirement, and other needs unique to this lifestyle.</p>
        
        <h3>Environmental Considerations</h3>
        <p>The ecological impact of digital nomadism is receiving more attention, with both nomads and destinations focusing on sustainable practices and reducing the carbon footprint of frequent travel.</p>
        
        <p>As remote work continues to evolve, the boundaries between work and travel will likely blur further, creating new opportunities and challenges for workers, companies, and communities around the world.</p>
      `,
      author: users[3],
      commentsCount: 1,
    },
    {
      id: '5',
      title: 'Farm-to-Table Cooking: Spring Recipes',
      image: 'https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      date: '2025-03-10T14:00:00Z',
      excerpt: 'Delicious spring recipes featuring fresh, seasonal ingredients from local farmers.',
      content: `
        <p>Spring brings an abundance of fresh, vibrant produce to farmers' markets. Here are some delicious recipes that make the most of these seasonal ingredients.</p>
        
        <h3>Spring Pea Risotto</h3>
        <p>This creamy risotto showcases the sweetness of fresh spring peas, complemented by fragrant herbs and a touch of lemon zest. It's a perfect dish for a light dinner or as an elegant side.</p>
        
        <h3>Strawberry and Asparagus Salad</h3>
        <p>This unexpected combination pairs the sweetness of early strawberries with the grassy notes of fresh asparagus. Topped with a light balsamic dressing and crumbled goat cheese, it's a refreshing starter.</p>
        
        <h3>Herb-Roasted Spring Chicken</h3>
        <p>A simple roast chicken becomes spectacular when seasoned with fresh spring herbs like tarragon, chives, and parsley. Serve with roasted new potatoes and baby carrots for a complete meal.</p>
        
        <h3>Rhubarb and Ginger Compote</h3>
        <p>Take advantage of rhubarb season with this versatile compote. The warming ginger perfectly balances rhubarb's tartness. Serve over yogurt for breakfast or with vanilla ice cream for dessert.</p>
        
        <h3>Nettle Soup</h3>
        <p>Foraged nettles make a surprisingly delicious and nutritious soup. Their spinach-like flavor pairs beautifully with potatoes and a swirl of crème fraîche. Just remember to wear gloves when handling!</p>
        
        <p>By cooking with seasonal, locally sourced ingredients, you not only enjoy the freshest flavors but also support local farmers and reduce the environmental impact of your meals.</p>
      `,
      author: users[0],
      commentsCount: 1,
    },
    {
      id: '6',
      title: 'Functional Fitness: Building Strength for Everyday Life',
      image: 'https://images.pexels.com/photos/2294361/pexels-photo-2294361.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      date: '2025-03-09T08:30:00Z',
      excerpt: 'How functional fitness training can improve your quality of life and prevent injuries.',
      content: `
        <p>Functional fitness focuses on training your body for the activities you perform in daily life. Unlike traditional workouts that isolate specific muscles, functional fitness exercises typically involve multiple joints and muscles, mimicking common movements like lifting, bending, and reaching.</p>
        
        <h3>Core Principles of Functional Fitness</h3>
        <p>The foundation of functional fitness is building a strong core and improving balance, coordination, and mobility. These elements work together to enhance your ability to perform everyday tasks efficiently and safely.</p>
        
        <h3>Key Exercises</h3>
        <p>Functional fitness incorporates exercises like squats, lunges, deadlifts, and push-ups, often with variations to match your fitness level. These compound movements engage multiple muscle groups simultaneously.</p>
        
        <h3>Benefits for Aging Populations</h3>
        <p>As we age, maintaining functional strength becomes increasingly important. Regular functional fitness training can help older adults maintain independence and reduce the risk of falls and injuries.</p>
        
        <h3>Integration with Daily Life</h3>
        <p>One of the advantages of functional fitness is that it doesn't require a gym. Many exercises can be performed at home using bodyweight or simple equipment, making it accessible for most people.</p>
        
        <h3>Sample Routine</h3>
        <p>A basic functional fitness routine might include movements like farmer's carries (for grocery shopping), step-ups (for climbing stairs), and rotational exercises (for gardening or housework).</p>
        
        <p>By incorporating functional fitness into your regular exercise routine, you can improve your quality of life and build resilience against the physical challenges of everyday activities.</p>
      `,
      author: users[1],
      commentsCount: 1,
    }
  ];