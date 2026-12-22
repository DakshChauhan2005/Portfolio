export const profile = {
  name: 'Daksh Chauhan', role: 'Full-Stack Developer', city: 'Lucknow, India',
  email: 'dakahchauhan111@gmail.com', github: 'https://github.com/DakshChauhan2005',
  linkedin: 'https://www.linkedin.com/in/dakshchauhan-/', leetcode:'https://leetcode.com/u/DakshChauhan132/',
  resume: 'assets/Daksh-Chauhan-Resume.pdf',
  availability: 'Open to full-time roles',
  portrait: 'assets/daksh-about.webp'
}

export const timeline = [
  {
    date:'Apr 2026', type:'Hackathons', title:'Kalpathon 2.0 & Vibe Design',
    detail:'I led the UI redesign discussions at Kalpathon and placed third in the web category at both events.'
  },
  {
    date:'2025', type:'Hackathon', title:'Smart India Hackathon',
    detail:'Our AI timetable generator cleared the university’s internal selection round.'
  },
  {
    date:'2023 – 2027', type:'Education', title:'B.Tech in Computer Science and Engineering',
    detail:'Babu Banarasi Das University, Lucknow. Expected graduation in 2027.'
  }
]

export const projects = [
  {
    id:'snapseek', name:'SnapSeek', repo:'SnapSeek', live:'https://snap-seek-lake.vercel.app/',
    alt:'SnapSeek chat mockup with a conversation history and an example answer about streaming replies.',
    caption:'Chat interface mockup',
    type:'Real-time AI chat', role:'Full-stack development', tools:'React, Node.js, Socket.IO, MongoDB, LangChain',
    summary:'An AI chat workspace where replies appear as they’re generated and conversations stay available across sessions.',
    features:['Live token streaming', 'Search with Tavily', 'Device-aware sessions'],
    sections:[
      ['A conversation in two parts','A question takes a moment to send. The answer can take much longer to write. I wanted the person asking to see their message land immediately and to be able to return to the conversation later.'],
      ['From the API to the screen','I built the React client and Express API around two separate events. An HTTP response confirms the message and gives the browser a chat ID. The browser joins a Socket.IO room for that conversation, where it receives the answer in pieces. Redux keeps track of the text while it arrives.'],
      ['What survives a reload','The server stores the finished reply in MongoDB. Open a completed conversation again and the messages come back in order. An interrupted reply is a harder case. The visible draft can get ahead of the saved history, so the next improvement would be to mark partial responses explicitly and offer a retry.']
    ]
  },
  {
    id:'codebase', name:'Codebase Chat', repo:'RAG-Based-Chatbot',
    alt:'Codebase Chat interface concept showing a sample answer beside the lines it cites in the README.',
    caption:'Interface concept for the API',
    type:'Code search', role:'Backend and AI engineering', tools:'Node.js, Express, LangChain, Mistral AI',
    summary:'Ask a question about a GitHub repository and follow the answer back to the files and lines it came from.',
    features:['Repository ingestion','Semantic retrieval','File and line citations'],
    sections:[
      ['Finding the right file','A new contributor might know the behavior they want to change without knowing the function name. Searching the repository for their exact question rarely finds the answer.'],
      ['Keeping the source attached','I split the API into two operations. The first indexes the repository and returns an ID. The second takes that ID and a question, retrieves related chunks and supplies them to the model. File paths and line ranges travel with the chunks.'],
      ['An answer you can check','The response pairs the generated text with a list of citations. Each citation carries a file, a starting line and an ending line. That gives a developer a concrete place to check the explanation against the code.']
    ]
  },
  {
    id:'fetch-send', name:'Fetch-n-Send', repo:'Fetch-n-Send--Agentic-Workflow',
    alt:'Example terminal session asking Fetch-n-Send to find the React Hooks documentation and email the link.',
    caption:'Sample terminal session',
    type:'Command-line agent', role:'AI and tool integration', tools:'Node.js, Mistral AI, LangChain, Tavily, Nodemailer',
    summary:'A terminal assistant that can look up a topic, discuss the results and send an email from the same conversation.',
    features:['Persistent chat loop','Web search','Email delivery tool'],
    sections:[
      ['One conversation','A research task often starts with a question and ends in somebody’s inbox. I built a small command-line prototype to see how much of that sequence could happen in one session.'],
      ['Two tools','I registered a Tavily search function and a Nodemailer mail function with a LangChain agent. The terminal keeps the conversation history so the user can refer to an earlier search in a follow-up request.'],
      ['Where to add a checkpoint','The agent can answer directly or call a tool. The two tools have very different consequences. A search returns information, while a sent message leaves the session. Before opening this prototype to other users I’d add a preview with explicit recipient and message approval.']
    ]
  },
  {
    id:'desktop', name:'Desktop Portfolio', repo:'Portfolio', live:'https://dakshchauhan2005.github.io/Portfolio/',
    alt:'MacBook mockup displaying Daksh Chauhan’s portfolio with a starry desktop, menu bar and app dock.',
    caption:'MacBook mockup',
    screenshot:{file:'desktop.webp', alt:'The Skills and Terminal windows open on the interactive web desktop.', width:1920, height:1200},
    type:'Interactive web', role:'Interface design and development', tools:'React, SCSS, Canvas, Web Audio, Vite',
    summary:'An interactive portfolio inside a browser desktop, with movable windows, a working terminal and eight animated wallpapers.',
    features:['Draggable windows','Interactive canvas scenes','Keyboard commands'],
    sections:[
      ['An invitation to explore','I turned a portfolio into a small desktop. Visitors can open projects from the dock, read skills in an editor or type a command to find my contact details.'],
      ['Keeping windows alive','I built a window manager in React that mounts each app on first use. Closing a window hides it and preserves its state, including terminal history. The wallpaper draws directly to canvas so animation frames don’t cause the desktop to render again.'],
      ['Making room on a phone','A draggable window makes sense on a monitor. On a narrow screen it can disappear beyond the edge. Below 768 pixels the desktop shows just the front window at full size and pauses the scene behind it. Try opening Skills and Terminal, then switching between the two.']
    ]
  }
]

export const skills = [
  ['Backend development','Node.js, Express, REST APIs','I build APIs around the actions people take, from submitting a message to reopening a conversation.',"snapseek"],
  ['AI & retrieval','LangChain, Mistral AI, vector search','I connect language models to source material and return references alongside their answers.',"codebase"],
  ['Frontend development','React, Redux Toolkit, SCSS','I design responsive interfaces and manage state across routes, tabs and windows.',"desktop"],
  ['Data & persistence','MongoDB, Mongoose, Pinecone','I model conversations and sessions in MongoDB and use vector indexes for document retrieval.',"snapseek"],
  ['Real-time systems','Socket.IO, streaming, event handling','I use rooms to direct updates to the right chat and track a response as it arrives.',"snapseek"],
  ['Automation','JavaScript, Tavily, Nodemailer','I connect command-line tools to search and email services through small, focused functions.',"fetch-send"]
]
