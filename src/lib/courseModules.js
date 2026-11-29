/**
 * SkillPath Course-Specific Interactive Training Modules
 *
 * Provides structured, domain-tailored curriculum content for each SkillPath course:
 * - Concept Summary & Key Takeaways
 * - Video Lesson (YouTube embed + chapters)
 * - Hands-on Code-Writing Practice (HTML/CSS/JS, SQL Sandbox, UX Code & Critique)
 * - Mini Knowledge Check (required to unlock "MARK AS COMPLETE")
 */

const COURSE_MODULES_BY_KEY = {
  'web-fundamentals': [
    {
      order_index: 1,
      title: 'Semantic HTML5 & Document Structure',
      duration: '35 mins',
      activityType: 'HTML5 Code Lab',
      content:
        'Build accessible, well-structured web pages using semantic HTML5 elements (<header>, <nav>, <main>, <section>, <footer>) instead of generic <div> containers.',
      video: {
        title: 'Semantic HTML5 & Modern Page Structure',
        duration: '11:45',
        youtubeId: 'kUMe1FH4CHE',
        instructor: 'SkillPath Web Academy',
        summary:
          'Explains the difference between generic <div> tags and semantic HTML5 landmarks, heading hierarchies (h1–h3), and accessibility benefits.',
        chapters: [
          { time: '00:00', label: 'Why Semantic HTML Matters' },
          { time: '03:20', label: 'Core Landmarks: header, nav, main, footer' },
          { time: '07:10', label: 'Heading Hierarchy & Accessibility' },
        ],
      },
      objectives: [
        'Structure a complete HTML5 document using semantic landmarks',
        'Choose tags that improve SEO and screen-reader navigation',
        'Create accessible lists and interactive buttons with proper attributes',
      ],
      takeaways: [
        'Use <header>, <main>, <section>, and <footer> to give pages clear structural meaning.',
        'Keep one <h1> per page and follow sequential heading levels (h1 → h2 → h3).',
      ],
      lab: {
        type: 'code',
        title: 'HTML5 Code Lab: Portfolio Structure',
        instructions:
          'Write and edit the HTML code below to complete all practice tasks, then click "Run & Check Output".',
        language: 'html',
        starterCode: `<header style="background:#173B68;color:#fff;padding:12px;border-radius:8px;">
  <h1 style="margin:0;font-size:18px;">My Portfolio</h1>
</header>
<main style="padding:12px;font-family:sans-serif;">
  <h2 style="color:#173B68;margin-top:0;">Core Skills</h2>
  <ul>
    <li>Semantic HTML5</li>
    <li>Responsive CSS</li>
  </ul>
  <button style="background:#3978C5;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;">
    Contact Me
  </button>
</main>`,
        solutionCode: `<header style="background:#173B68;color:#fff;padding:12px;border-radius:8px;">
  <h1 style="margin:0;font-size:18px;">My Portfolio</h1>
</header>
<main style="padding:12px;font-family:sans-serif;">
  <section>
    <h2 style="color:#173B68;margin-top:0;">Core Skills</h2>
    <ul>
      <li>Semantic HTML5</li>
      <li>Responsive CSS</li>
      <li>JavaScript DOM</li>
    </ul>
  </section>
  <button style="background:#3978C5;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;">
    Contact Me
  </button>
</main>
<footer style="padding:10px 12px;font-size:12px;color:#475569;">© 2026 My Portfolio</footer>`,
        hint: 'Wrap the Core Skills block in <section>...</section>, add a 3rd <li> inside <ul>, and add a <footer> at the bottom.',
        tasks: [
          {
            id: 'html-section',
            label: 'Add a <section> element inside <main>',
            check: (code) => /<section[\s>]/i.test(code) && /<\/section>/i.test(code),
          },
          {
            id: 'html-li3',
            label: 'Include at least 3 <li> items in the skills list',
            check: (code) => (code.match(/<li[\s>]/gi) || []).length >= 3,
          },
          {
            id: 'html-footer',
            label: 'Add a <footer> element at the bottom of the page',
            check: (code) => /<footer[\s>]/i.test(code) && /<\/footer>/i.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'Which HTML5 element best represents the primary, unique content of a web page?',
            options: ['<div class="wrapper">', '<main>', '<header>', '<aside>'],
            correctIndex: 1,
            explanation:
              'The <main> landmark identifies the dominant content of the <body>, helping screen readers jump directly to core content.',
          },
          {
            question: 'Why should you avoid skipping heading levels (e.g., jumping from <h1> directly to <h4>)?',
            options: [
              'Browsers refuse to render skipped headings',
              'It disrupts document navigation for screen-reader users and SEO',
              'CSS cannot style <h4> elements',
              '<h4> is reserved exclusively for footers',
            ],
            correctIndex: 1,
            explanation:
              'Sequential heading levels (h1 → h2 → h3) give assistive technologies and search engines a clear document outline.',
          },
        ],
      },
    },
    {
      order_index: 2,
      title: 'CSS Box Model & Flexbox Layouts',
      duration: '40 mins',
      activityType: 'CSS Flexbox Lab',
      content:
        'Master margin, border, padding, and content sizing alongside Flexbox alignment to create clean, responsive UI layouts.',
      video: {
        title: 'Mastering CSS Box Model & Flexbox in 12 Minutes',
        duration: '12:15',
        youtubeId: 'fYqMPvjySzk',
        instructor: 'SkillPath Web Academy',
        summary:
          'Learn how box-sizing: border-box keeps element dimensions predictable, and how to align items with Flexbox.',
        chapters: [
          { time: '00:00', label: 'Box Model Anatomy' },
          { time: '04:30', label: 'display: flex & Main vs Cross Axis' },
          { time: '08:45', label: 'Responsive Card Rows with gap' },
        ],
      },
      objectives: [
        'Distinguish between inner spacing (padding) and outer spacing (margin)',
        'Align items horizontally and vertically using display: flex',
        'Control spacing between flex items cleanly using gap',
      ],
      takeaways: [
        'Use padding for inner card breathing room and gap/margin for outer spacing.',
        'Add flex-wrap: wrap so multi-card rows adapt gracefully on smaller screens.',
      ],
      lab: {
        type: 'code',
        title: 'Flexbox Code Lab: 3-Card Responsive Row',
        instructions:
          'Edit the CSS & HTML below to satisfy all layout targets, then click "Run & Check Output".',
        language: 'html',
        starterCode: `<div style="display:flex;gap:12px;justify-content:space-between;padding:12px;background:#F3F6FA;border-radius:10px;font-family:sans-serif;">
  <div style="flex:1;background:#FFFFFF;border:2px solid #3978C5;padding:14px;border-radius:8px;text-align:center;">
    <strong style="color:#173B68;">Card 1</strong>
    <p style="margin:6px 0 0;font-size:12px;color:#475569;">Padding: 14px</p>
  </div>
  <div style="flex:1;background:#FFFFFF;border:2px solid #35B6A0;padding:14px;border-radius:8px;text-align:center;">
    <strong style="color:#173B68;">Card 2</strong>
    <p style="margin:6px 0 0;font-size:12px;color:#475569;">Flex: 1</p>
  </div>
</div>`,
        solutionCode: `<div style="display:flex;flex-wrap:wrap;gap:16px;justify-content:center;padding:12px;background:#F3F6FA;border-radius:10px;font-family:sans-serif;">
  <div style="flex:1;min-width:120px;background:#FFFFFF;border:2px solid #3978C5;padding:14px;border-radius:8px;text-align:center;">
    <strong style="color:#173B68;">Card 1</strong>
    <p style="margin:6px 0 0;font-size:12px;color:#475569;">Padding: 14px</p>
  </div>
  <div style="flex:1;min-width:120px;background:#FFFFFF;border:2px solid #35B6A0;padding:14px;border-radius:8px;text-align:center;">
    <strong style="color:#173B68;">Card 2</strong>
    <p style="margin:6px 0 0;font-size:12px;color:#475569;">Flex: 1</p>
  </div>
  <div style="flex:1;min-width:120px;background:#FFFFFF;border:2px solid #173B68;padding:14px;border-radius:8px;text-align:center;">
    <strong style="color:#173B68;">Card 3</strong>
    <p style="margin:6px 0 0;font-size:12px;color:#475569;">Flex Wrap</p>
  </div>
</div>`,
        hint: 'Add flex-wrap:wrap; to the outer container and duplicate one card block for Card 3.',
        tasks: [
          {
            id: 'flex-wrap',
            label: 'Add flex-wrap: wrap to the Flexbox container',
            check: (code) => /flex-wrap\s*:\s*wrap/i.test(code),
          },
          {
            id: 'flex-card3',
            label: 'Add Card 3 inside the Flexbox container',
            check: (code) => /Card\s*3/i.test(code),
          },
          {
            id: 'flex-gap',
            label: 'Keep the gap property on the container',
            check: (code) => /gap\s*:\s*\d+/i.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'Which CSS property controls spacing between flex items along the main axis?',
            options: ['justify-content', 'align-items', 'border-spacing', 'float'],
            correctIndex: 0,
            explanation: 'justify-content distributes space between and around flex items along the main axis.',
          },
        ],
      },
    },
    {
      order_index: 3,
      title: 'JavaScript DOM & Event Handling',
      duration: '45 mins',
      activityType: 'JS DOM Code Lab',
      content:
        'Connect JavaScript logic to HTML elements using querySelector, event listeners, and safe dynamic DOM updates.',
      video: {
        title: 'JavaScript DOM Manipulation & Event Listeners',
        duration: '14:10',
        youtubeId: '5fb2aPlgoys',
        instructor: 'SkillPath Web Academy',
        summary:
          'Understand how to select DOM nodes, respond to user clicks with addEventListener, and update text safely using textContent.',
        chapters: [
          { time: '00:00', label: 'Understanding the DOM' },
          { time: '05:00', label: 'Handling Click Events' },
          { time: '09:30', label: 'textContent vs innerHTML' },
        ],
      },
      objectives: [
        'Select DOM elements cleanly with getElementById or querySelector',
        'Respond to user clicks using addEventListener',
        'Update text content safely without risking XSS vulnerabilities',
      ],
      takeaways: [
        'Separate JavaScript behavior from HTML using addEventListener.',
        'Prefer textContent over innerHTML when inserting plain text.',
      ],
      lab: {
        type: 'code',
        title: 'JavaScript DOM Lab: Counter + Reset Button',
        instructions:
          'Write JavaScript below so Increment counts up and a new Reset button resets the counter back to 0.',
        language: 'html',
        starterCode: `<div style="font-family:sans-serif;padding:12px;background:#F3F6FA;border-radius:8px;">
  <p style="margin:0 0 10px;color:#173B68;">Clicks recorded: <strong id="count">0</strong></p>
  <button id="btn" style="background:#35B6A0;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-weight:bold;">
    Increment +1
  </button>
</div>
<script>
  let total = 0;
  const btn = document.getElementById('btn');
  const out = document.getElementById('count');
  btn.addEventListener('click', () => {
    total += 1;
    out.textContent = total;
  });
</script>`,
        solutionCode: `<div style="font-family:sans-serif;padding:12px;background:#F3F6FA;border-radius:8px;">
  <p style="margin:0 0 10px;color:#173B68;">Clicks recorded: <strong id="count">0</strong></p>
  <div style="display:flex;gap:8px;">
    <button id="btn" style="background:#35B6A0;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-weight:bold;">
      Increment +1
    </button>
    <button id="resetBtn" style="background:#173B68;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;font-weight:bold;">
      Reset
    </button>
  </div>
</div>
<script>
  let total = 0;
  const btn = document.getElementById('btn');
  const resetBtn = document.getElementById('resetBtn');
  const out = document.getElementById('count');
  btn.addEventListener('click', () => {
    total += 1;
    out.textContent = total;
  });
  resetBtn.addEventListener('click', () => {
    total = 0;
    out.textContent = total;
  });
</script>`,
        hint: 'Add <button id="resetBtn">Reset</button> in HTML and attach a click listener in <script> that sets total = 0.',
        tasks: [
          {
            id: 'dom-reset-btn',
            label: 'Add a Reset button with id="resetBtn"',
            check: (code) => /id=["']resetBtn["']/i.test(code),
          },
          {
            id: 'dom-listener',
            label: 'Attach at least 2 addEventListener calls (Increment & Reset)',
            check: (code) => (code.match(/addEventListener/g) || []).length >= 2,
          },
          {
            id: 'dom-reset-zero',
            label: 'Reset total = 0 inside the Reset handler',
            check: (code) => /total\s*=\s*0/.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'Which property is safest for updating plain text inside a DOM element?',
            options: ['outerHTML', 'textContent', 'document.write', 'eval'],
            correctIndex: 1,
            explanation:
              'textContent sets raw text without parsing HTML tags, preventing accidental script injection.',
          },
        ],
      },
    },
  ],

  'web-intermediate': [
    {
      order_index: 1,
      title: 'React Component Composition & Props',
      duration: '35 mins',
      activityType: 'Component Code Lab',
      content:
        'Design reusable, modular UI components by passing structured props and composing children cleanly.',
      video: {
        title: 'React Component Composition & Props Patterns',
        duration: '13:05',
        youtubeId: 'SqcY0GlETPk',
        instructor: 'SkillPath React Lab',
        summary:
          'Learn single-responsibility component design, passing data via props, and flexible wrapper composition.',
        chapters: [
          { time: '00:00', label: 'Declarative UI Thinking' },
          { time: '04:40', label: 'Passing Data via Props' },
          { time: '09:15', label: 'Wrapper Composition with children' },
        ],
      },
      objectives: [
        'Break complex interfaces into single-responsibility components',
        'Pass data and callbacks down via props',
        'Use the children pattern to keep layout wrappers decoupled',
      ],
      takeaways: [
        'Props are read-only inputs passed from parent to child components.',
        'Use children to compose flexible wrapper components like Card or Modal.',
      ],
      lab: {
        type: 'code',
        title: 'Component Card Composition Lab',
        instructions:
          'Update the card markup below to include an "Active" status badge and an action button in the footer.',
        language: 'html',
        starterCode: `<div style="font-family:sans-serif;border:1px solid #cbd5e1;border-radius:10px;padding:14px;background:#fff;">
  <div style="display:flex;justify-content:space-between;align-items:center;">
    <h3 style="margin:0;color:#173B68;">CourseCard Component</h3>
    <span style="background:#35B6A0;color:#fff;font-size:11px;padding:3px 8px;border-radius:999px;font-weight:bold;">Intermediate</span>
  </div>
  <p style="margin:8px 0 0;font-size:13px;color:#334155;">Props: title, level, and children slot.</p>
</div>`,
        solutionCode: `<div style="font-family:sans-serif;border:1px solid #cbd5e1;border-radius:10px;padding:14px;background:#fff;">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
    <h3 style="margin:0;color:#173B68;">CourseCard Component</h3>
    <div style="display:flex;gap:6px;">
      <span style="background:#3978C5;color:#fff;font-size:11px;padding:3px 8px;border-radius:999px;font-weight:bold;">Active</span>
      <span style="background:#35B6A0;color:#fff;font-size:11px;padding:3px 8px;border-radius:999px;font-weight:bold;">Intermediate</span>
    </div>
  </div>
  <p style="margin:8px 0 12px;font-size:13px;color:#334155;">Props: title, level, and children slot.</p>
  <button style="background:#173B68;color:#fff;border:none;padding:7px 14px;border-radius:6px;font-size:12px;cursor:pointer;">Open Module</button>
</div>`,
        hint: 'Add a badge labeled "Active" and a <button> element at the bottom of the card.',
        tasks: [
          {
            id: 'react-badge',
            label: 'Add a status badge labeled "Active"',
            check: (code) => /Active/i.test(code),
          },
          {
            id: 'react-btn',
            label: 'Add an action <button> inside the card',
            check: (code) => /<button[\s>]/i.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'In React, how should a parent component pass content into a generic Card wrapper?',
            options: [
              'By mutating document.body directly',
              'Using the children prop or named JSX props',
              'Using global window variables',
              'By calling setState inside render',
            ],
            correctIndex: 1,
            explanation: 'The children prop lets wrapper components render arbitrary nested JSX passed by their parent.',
          },
        ],
      },
    },
    {
      order_index: 2,
      title: 'State Management & React Hooks',
      duration: '40 mins',
      activityType: 'State & Filter Lab',
      content:
        'Manage interactive UI state, derived values, and asynchronous side effects cleanly using useState and useEffect.',
      video: {
        title: 'Mastering useState & useEffect Without Bugs',
        duration: '15:20',
        youtubeId: 'O6P86uwfdR0',
        instructor: 'SkillPath React Lab',
        summary:
          'Learn immutable state updates, how the useEffect dependency array works, and derived state.',
        chapters: [
          { time: '00:00', label: 'Immutability When Updating State' },
          { time: '06:10', label: 'useEffect Dependency Array' },
        ],
      },
      objectives: [
        'Initialize and update state immutably with useState',
        'Synchronize external API fetches with useEffect and cleanup',
        'Compute derived values during render instead of duplicating state',
      ],
      takeaways: [
        'Always return a new array/object reference when updating state.',
        'Compute filtered lists during render instead of storing redundant state.',
      ],
      lab: {
        type: 'code',
        title: 'Dynamic Course Filter Code Lab',
        instructions:
          'Add a 4th course to the courses array in the script and test the live search filter.',
        language: 'html',
        starterCode: `<div style="font-family:sans-serif;padding:12px;background:#F3F6FA;border-radius:8px;">
  <input id="search" placeholder="Search courses..." style="width:100%;box-sizing:border-box;padding:8px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:10px;" />
  <ul id="list" style="margin:0;padding-left:18px;color:#173B68;font-size:13px;"></ul>
</div>
<script>
  const courses = ['React Hooks', 'API Integration', 'State Patterns'];
  const list = document.getElementById('list');
  const input = document.getElementById('search');
  function render(q = '') {
    list.innerHTML = courses
      .filter(c => c.toLowerCase().includes(q.toLowerCase()))
      .map(c => '<li>' + c + '</li>').join('');
  }
  input.addEventListener('input', e => render(e.target.value));
  render();
</script>`,
        solutionCode: `<div style="font-family:sans-serif;padding:12px;background:#F3F6FA;border-radius:8px;">
  <input id="search" placeholder="Search courses..." style="width:100%;box-sizing:border-box;padding:8px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:10px;" />
  <ul id="list" style="margin:0;padding-left:18px;color:#173B68;font-size:13px;"></ul>
</div>
<script>
  const courses = ['React Hooks', 'API Integration', 'State Patterns', 'SPA Routing'];
  const list = document.getElementById('list');
  const input = document.getElementById('search');
  function render(q = '') {
    const filtered = courses.filter(c => c.toLowerCase().includes(q.toLowerCase()));
    list.innerHTML = filtered.length
      ? filtered.map(c => '<li>' + c + '</li>').join('')
      : '<li style="color:#64748b;">No matching courses</li>';
  }
  input.addEventListener('input', e => render(e.target.value));
  render();
</script>`,
        hint: 'Add a 4th string inside const courses = [...].',
        tasks: [
          {
            id: 'state-4items',
            label: 'Include at least 4 items in the courses array',
            check: (code) => {
              const m = code.match(/const\s+courses\s*=\s*\[([\s\S]*?)\]/);
              return m ? m[1].split(',').filter((x) => x.trim()).length >= 4 : false;
            },
          },
          {
            id: 'state-filter',
            label: 'Keep the .filter(...) logic for dynamic search',
            check: (code) => /\.filter\s*\(/.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'When does an effect inside useEffect(fn, []) run?',
            options: [
              'Every time any button is clicked',
              'Once after the component mounts',
              'Before JSX is compiled',
              'Never',
            ],
            correctIndex: 1,
            explanation: 'An empty dependency array [] tells React to run the effect only once after the initial mount.',
          },
        ],
      },
    },
    {
      order_index: 3,
      title: 'REST API Integration & Error Handling',
      duration: '45 mins',
      activityType: 'Async API Code Lab',
      content:
        'Fetch asynchronous backend data with async/await, display loading states, and handle network errors gracefully.',
      video: {
        title: 'Async/Await, Fetch API & Error Handling',
        duration: '13:45',
        youtubeId: 'cuEtnrL9-H0',
        instructor: 'SkillPath React Lab',
        summary:
          'Covers the try/catch/finally pattern for API calls, checking response.ok, and surfacing clear user feedback.',
        chapters: [
          { time: '00:00', label: 'Loading, Success, and Error Lifecycle' },
          { time: '05:15', label: 'Checking response.ok' },
        ],
      },
      objectives: [
        'Manage loading, success, and error UI states reliably',
        'Validate HTTP responses before parsing JSON',
        'Provide a Retry action when requests fail',
      ],
      takeaways: [
        'Always check response.ok before calling response.json().',
        'Handle loading, data, and error states explicitly in every async flow.',
      ],
      lab: {
        type: 'code',
        title: 'Fetch & Error State Code Lab',
        instructions:
          'Write code to add a "Simulate Error" button (#errBtn) that updates #status with an error message.',
        language: 'html',
        starterCode: `<div style="font-family:sans-serif;padding:12px;background:#F3F6FA;border-radius:8px;">
  <button id="load" style="background:#3978C5;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;">
    Load API Data
  </button>
  <div id="status" style="margin-top:10px;font-size:13px;color:#173B68;">Ready to load data.</div>
</div>
<script>
  const status = document.getElementById('status');
  document.getElementById('load').addEventListener('click', () => {
    status.textContent = 'Loading data...';
    setTimeout(() => {
      status.textContent = 'Loaded 3 course modules successfully!';
    }, 500);
  });
</script>`,
        solutionCode: `<div style="font-family:sans-serif;padding:12px;background:#F3F6FA;border-radius:8px;">
  <div style="display:flex;gap:8px;">
    <button id="load" style="background:#3978C5;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;">
      Load API Data
    </button>
    <button id="errBtn" style="background:#dc2626;color:#fff;border:none;padding:8px 14px;border-radius:6px;cursor:pointer;">
      Simulate Error
    </button>
  </div>
  <div id="status" style="margin-top:10px;font-size:13px;color:#173B68;">Ready to load data.</div>
</div>
<script>
  const status = document.getElementById('status');
  document.getElementById('load').addEventListener('click', () => {
    status.style.color = '#173B68';
    status.textContent = 'Loading data...';
    setTimeout(() => {
      status.textContent = 'Loaded 3 course modules successfully!';
    }, 500);
  });
  document.getElementById('errBtn').addEventListener('click', () => {
    status.style.color = '#dc2626';
    status.textContent = 'Error: Failed to connect to server. Please retry.';
  });
</script>`,
        hint: 'Add a button with id="errBtn" and attach an addEventListener that updates status.textContent.',
        tasks: [
          {
            id: 'api-err-btn',
            label: 'Add a button with id="errBtn"',
            check: (code) => /id=["']errBtn["']/i.test(code),
          },
          {
            id: 'api-err-msg',
            label: 'Update #status textContent when #errBtn is clicked',
            check: (code) => /errBtn[\s\S]*status\.textContent/i.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'Why should you check response.ok when using fetch()?',
            options: [
              'fetch() does not automatically reject on HTTP 404 or 500 responses',
              'response.ok converts XML to JSON',
              'fetch() only works in older browsers',
              'To speed up Wi-Fi',
            ],
            correctIndex: 0,
            explanation:
              'fetch() only rejects on network failures. HTTP 404/500 responses still resolve with response.ok === false.',
          },
        ],
      },
    },
  ],

  'web-advanced': [
    {
      order_index: 1,
      title: 'Performance Optimization & Code Splitting',
      duration: '45 mins',
      activityType: 'Performance Code Lab',
      content:
        'Reduce initial bundle size and speed up rendering with lazy loading, memoization, and dynamic imports.',
      video: {
        title: 'Web Performance Optimization & React.lazy',
        duration: '14:30',
        youtubeId: '00ngq6_k6q0',
        instructor: 'SkillPath Performance',
        summary:
          'Understand Core Web Vitals (LCP, INP, CLS) and how to split large bundles using React.lazy and Suspense.',
        chapters: [
          { time: '00:00', label: 'Core Web Vitals' },
          { time: '05:30', label: 'Route Code Splitting' },
        ],
      },
      objectives: [
        'Identify render bottlenecks and oversized JavaScript bundles',
        'Apply React.lazy and Suspense for heavy routes',
        'Use native lazy loading for off-screen images',
      ],
      takeaways: [
        'Route-level code splitting reduces initial JavaScript download size.',
        'Always include loading="lazy" and descriptive alt text on non-critical images.',
      ],
      lab: {
        type: 'code',
        title: 'Image Lazy Loading Code Lab',
        instructions:
          'Add loading="lazy" and a descriptive alt attribute to the <img> element below.',
        language: 'html',
        starterCode: `<div style="font-family:sans-serif;padding:12px;background:#F3F6FA;border-radius:8px;">
  <h3 style="margin:0 0 8px;color:#173B68;">Performance Gallery</h3>
  <img src="https://via.placeholder.com/320x120/173B68/FFFFFF?text=SkillPath+Performance" style="border-radius:8px;max-width:100%;" />
</div>`,
        solutionCode: `<div style="font-family:sans-serif;padding:12px;background:#F3F6FA;border-radius:8px;">
  <h3 style="margin:0 0 8px;color:#173B68;">Performance Gallery</h3>
  <img src="https://via.placeholder.com/320x120/173B68/FFFFFF?text=SkillPath+Performance" alt="SkillPath Performance Diagram" loading="lazy" style="border-radius:8px;max-width:100%;" />
</div>`,
        hint: 'Add loading="lazy" and alt="..." inside the <img ... /> tag.',
        tasks: [
          {
            id: 'perf-lazy',
            label: 'Add loading="lazy" to the <img> tag',
            check: (code) => /loading=["']lazy["']/i.test(code),
          },
          {
            id: 'perf-alt',
            label: 'Add a descriptive alt attribute to the <img> tag',
            check: (code) => /alt=["'][^"']+["']/i.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'What is the primary benefit of route-level code splitting with React.lazy()?',
            options: [
              'Removes the need for CSS files',
              'Shrinks the initial JavaScript payload so the first screen loads faster',
              'Replaces PostgreSQL databases',
              'Disables browser caching',
            ],
            correctIndex: 1,
            explanation:
              'Code splitting breaks large bundles into smaller chunks loaded on demand when a user visits a route.',
          },
        ],
      },
    },
    {
      order_index: 2,
      title: 'Component Architecture & API Layers',
      duration: '40 mins',
      activityType: 'Architecture Code Lab',
      content:
        'Build scalable frontend architecture by separating presentational UI, shared context, and data access layers (src/lib/api.js).',
      video: {
        title: 'Clean Architecture in Modern React Apps',
        duration: '12:50',
        youtubeId: 'T3Px88x_PsA',
        instructor: 'SkillPath Architecture',
        summary:
          'Why separating UI components from API queries makes apps easier to test and maintain.',
        chapters: [
          { time: '00:00', label: 'Separation of Concerns' },
          { time: '04:50', label: 'Centralized Service Layer' },
        ],
      },
      objectives: [
        'Separate UI components from API persistence logic',
        'Use Context API for cross-cutting state such as Auth',
        'Implement consistent fallback patterns',
      ],
      takeaways: [
        'Centralizing Supabase/REST calls in src/lib/api.js keeps UI components clean.',
      ],
      lab: {
        type: 'code',
        title: 'Architecture Layer Code Lab',
        instructions:
          'Add a 3rd layer for "Data Layer / Supabase" to the architecture list below.',
        language: 'html',
        starterCode: `<div style="font-family:sans-serif;display:grid;gap:8px;">
  <div style="padding:10px;border-left:4px solid #3978C5;background:#F3F6FA;"><strong>1. UI Layer</strong> — Pages & Components</div>
  <div style="padding:10px;border-left:4px solid #35B6A0;background:#F3F6FA;"><strong>2. API Layer</strong> — src/lib/api.js</div>
</div>`,
        solutionCode: `<div style="font-family:sans-serif;display:grid;gap:8px;">
  <div style="padding:10px;border-left:4px solid #3978C5;background:#F3F6FA;"><strong>1. UI Layer</strong> — Pages & Components</div>
  <div style="padding:10px;border-left:4px solid #35B6A0;background:#F3F6FA;"><strong>2. API Layer</strong> — src/lib/api.js</div>
  <div style="padding:10px;border-left:4px solid #173B68;background:#F3F6FA;"><strong>3. Data Layer</strong> — Supabase & LocalStorage Fallback</div>
</div>`,
        hint: 'Add a 3rd <div> block describing the Data Layer / Supabase.',
        tasks: [
          {
            id: 'arch-layer3',
            label: 'Add the 3rd layer (Data Layer / Supabase)',
            check: (code) => /Data Layer|Supabase/i.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'What is the main advantage of centralizing database queries in src/lib/api.js?',
            options: [
              'UI components stay clean and easy to test',
              'Eliminates the need for HTML',
              'Makes bundles 10x larger',
              'Disables authentication',
            ],
            correctIndex: 0,
            explanation: 'A dedicated service layer decouples backend details from presentation components.',
          },
        ],
      },
    },
    {
      order_index: 3,
      title: 'App Security & Deployment Strategies',
      duration: '45 mins',
      activityType: 'Security Code Lab',
      content:
        'Protect environment variables, enforce Row Level Security (RLS), and ship reliable production builds.',
      video: {
        title: 'Frontend Security, Env Variables & Deployment',
        duration: '11:30',
        youtubeId: 'uk9YRw6M6lQ',
        instructor: 'SkillPath DevOps',
        summary:
          'Understand which keys are safe in the browser (Anon Key) and which must stay on the server (Service Role Key).',
        chapters: [
          { time: '00:00', label: 'Anon Key vs Service Role Key' },
          { time: '05:10', label: 'Production Build Checklist' },
        ],
      },
      objectives: [
        'Distinguish public client keys from server-only secrets',
        'Understand how Row Level Security (RLS) protects Supabase tables',
        'Verify production builds with npm run build',
      ],
      takeaways: [
        'Never expose Service Role secrets in VITE_ environment variables.',
      ],
      lab: {
        type: 'code',
        title: 'Deployment Checklist Code Lab',
        instructions:
          'Complete the deployment checklist below by adding a 3rd <li> covering "Row Level Security (RLS)".',
        language: 'html',
        starterCode: `<div style="font-family:sans-serif;padding:12px;background:#173B68;color:#fff;border-radius:8px;">
  <h3 style="margin:0 0 8px;color:#35B6A0;">Production Readiness Checklist</h3>
  <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.7;">
    <li>Verify .env uses Anon Key (never Service Role)</li>
    <li>Run npm run build with zero errors</li>
  </ul>
</div>`,
        solutionCode: `<div style="font-family:sans-serif;padding:12px;background:#173B68;color:#fff;border-radius:8px;">
  <h3 style="margin:0 0 8px;color:#35B6A0;">Production Readiness Checklist</h3>
  <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.7;">
    <li>Verify .env uses Anon Key (never Service Role)</li>
    <li>Run npm run build with zero errors</li>
    <li>Enable Row Level Security (RLS) on all Supabase tables</li>
  </ul>
</div>`,
        hint: 'Add a 3rd <li> mentioning Row Level Security (RLS).',
        tasks: [
          {
            id: 'deploy-rls',
            label: 'Add a checklist item for Row Level Security (RLS)',
            check: (code) => /RLS|Row Level Security/i.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'Which Supabase key is SAFE to expose in frontend .env variables (VITE_)?',
            options: [
              'Service Role Secret Key',
              'Public Anon Key (protected by RLS)',
              'PostgreSQL Root Password',
              'Private SSH Key',
            ],
            correctIndex: 1,
            explanation: 'The Anon Key is designed for browser clients and is restricted by Row Level Security policies.',
          },
        ],
      },
    },
  ],

  'data-fundamentals': [
    {
      order_index: 1,
      title: 'Data Cleaning with SQL Queries',
      duration: '35 mins',
      activityType: 'SQL Code Sandbox',
      content:
        'Detect NULL values and negative anomalies in raw tables using SQL WHERE filters before computing summary metrics.',
      video: {
        title: 'Data Cleaning: Filtering Nulls & Outliers in SQL',
        duration: '10:50',
        youtubeId: 'bDhvFS4_l7M',
        instructor: 'SkillPath Data Lab',
        summary:
          'Why raw datasets often contain NULL or invalid negative values, and how SQL WHERE clauses clean data before analysis.',
        chapters: [
          { time: '00:00', label: 'Real-World Dirty Data Problems' },
          { time: '04:20', label: 'Writing WHERE score IS NOT NULL' },
        ],
      },
      objectives: [
        'Write SQL SELECT and WHERE clauses to exclude NULL and negative scores',
        'Filter records by track using SQL string comparisons',
      ],
      takeaways: [
        'Always filter out NULL (IS NOT NULL) and out-of-range values before aggregating.',
        'SQL WHERE clauses let you clean and slice datasets reproducibly.',
      ],
      lab: {
        type: 'sql',
        title: 'SQL Data Cleaning Sandbox',
        instructions:
          'Write a SQL query against the `learners` table to select clean records (exclude NULL and negative scores) for the `Web` track, then click "Run SQL & Check Output".',
        tableName: 'learners',
        dataset: [
          { id: 1, student: 'Alya', track: 'Web', score: 92 },
          { id: 2, student: 'Budi', track: 'Web', score: null },
          { id: 3, student: 'Citra', track: 'Data', score: 85 },
          { id: 4, student: 'Dani', track: 'UX', score: 78 },
          { id: 5, student: 'Eka', track: 'Data', score: -15 },
          { id: 6, student: 'Farah', track: 'Web', score: 88 },
        ],
        starterCode: `SELECT student, track, score
FROM learners
WHERE score IS NOT NULL;`,
        solutionCode: `SELECT student, track, score
FROM learners
WHERE score IS NOT NULL
  AND score >= 0
  AND track = 'Web'
ORDER BY score DESC;`,
        hint: "Add `AND score >= 0 AND track = 'Web'` to your WHERE clause.",
        tasks: [
          {
            id: 'sql-not-null',
            label: 'Exclude NULL scores using `score IS NOT NULL`',
            check: (sql) => /score\s+IS\s+NOT\s+NULL/i.test(sql),
          },
          {
            id: 'sql-non-negative',
            label: 'Exclude negative scores using `score >= 0` or `score > 0`',
            check: (sql) => /score\s*(>=|>)\s*0/i.test(sql),
          },
          {
            id: 'sql-track-web',
            label: "Filter to the Web track using `track = 'Web'`",
            check: (sql) => /track\s*=\s*['"]Web['"]/i.test(sql),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'Which SQL condition correctly excludes rows where `score` is missing (NULL)?',
            options: ['score != NULL', 'score IS NOT NULL', 'score == 0', 'score NOT EMPTY'],
            correctIndex: 1,
            explanation: 'In SQL, NULL cannot be compared with = or !=; you must use IS NOT NULL.',
          },
        ],
      },
    },
    {
      order_index: 2,
      title: 'Descriptive Statistics & SQL Sorting',
      duration: '40 mins',
      activityType: 'SQL Analysis Sandbox',
      content:
        'Query clean subsets, sort results with ORDER BY, and interpret Mean vs Median on skewed datasets.',
      video: {
        title: 'Mean vs Median: Choosing the Right Metric',
        duration: '09:40',
        youtubeId: 'B1HEzNTGeZ4',
        instructor: 'SkillPath Data Lab',
        summary:
          'Learn why the Median resists outliers better than the Mean across salaries, exam scores, and business metrics.',
        chapters: [
          { time: '00:00', label: 'When Can the Mean Mislead?' },
          { time: '05:00', label: 'Why Median Shines on Skewed Data' },
        ],
      },
      objectives: [
        'Write SQL queries with WHERE and ORDER BY DESC',
        'Compare Mean and Median in the query result metrics',
      ],
      takeaways: [
        'ORDER BY score DESC ranks top performers immediately.',
        'Median stays stable even when an extreme outlier skews the Mean.',
      ],
      lab: {
        type: 'sql',
        title: 'SQL Sorting & Statistics Sandbox',
        instructions:
          "Write a SQL query to retrieve `Data` track learners sorted from highest to lowest score (`ORDER BY score DESC`).",
        tableName: 'learners',
        dataset: [
          { id: 1, student: 'Hana', track: 'Data', score: 95 },
          { id: 2, student: 'Ivan', track: 'Data', score: 82 },
          { id: 3, student: 'Joko', track: 'Data', score: 79 },
          { id: 4, student: 'Kiki', track: 'Web', score: 90 },
          { id: 5, student: 'Lina', track: 'UX', score: 84 },
        ],
        starterCode: `SELECT student, track, score
FROM learners;`,
        solutionCode: `SELECT student, track, score
FROM learners
WHERE track = 'Data'
ORDER BY score DESC;`,
        hint: "Add `WHERE track = 'Data'` and `ORDER BY score DESC`.",
        tasks: [
          {
            id: 'sql-data-track',
            label: "Filter to `track = 'Data'`",
            check: (sql) => /track\s*=\s*['"]Data['"]/i.test(sql),
          },
          {
            id: 'sql-order-desc',
            label: 'Sort results with `ORDER BY score DESC`',
            check: (sql) => /ORDER\s+BY\s+score\s+DESC/i.test(sql),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'Which metric is more resistant to extreme outliers?',
            options: ['Mean', 'Median', 'Sum', 'Range'],
            correctIndex: 1,
            explanation: 'Median depends only on the middle position of sorted values, making it robust against outliers.',
          },
        ],
      },
    },
    {
      order_index: 3,
      title: 'Top Performers & Data Storytelling',
      duration: '35 mins',
      activityType: 'SQL Reporting Sandbox',
      content:
        'Filter high-performing cohorts with SQL thresholds and translate query outputs into clear stakeholder insights.',
      video: {
        title: 'Data Storytelling & Choosing the Right Chart',
        duration: '11:15',
        youtubeId: '8EMW7io4rSI',
        instructor: 'SkillPath Data Lab',
        summary:
          'Choose appropriate chart types and write concise, actionable insights from query results.',
        chapters: [
          { time: '00:00', label: 'Choosing the Right Chart Type' },
          { time: '06:00', label: 'Avoiding Misleading Axes' },
        ],
      },
      objectives: [
        'Filter top-performing learners using numeric thresholds (`score >= 85`)',
        'Translate SQL result sets into clear takeaways',
      ],
      takeaways: [
        'Combine threshold filtering (`score >= 85`) with sorting (`ORDER BY score DESC`) for executive reporting.',
      ],
      lab: {
        type: 'sql',
        title: 'SQL Cohort Reporting Sandbox',
        instructions:
          'Write a SQL query to find all learners scoring 85 or higher (`score >= 85`), sorted highest first.',
        tableName: 'learners',
        dataset: [
          { id: 1, student: 'Alya', track: 'Web', score: 92 },
          { id: 2, student: 'Citra', track: 'Data', score: 85 },
          { id: 3, student: 'Dani', track: 'UX', score: 78 },
          { id: 4, student: 'Farah', track: 'Web', score: 88 },
          { id: 5, student: 'Nadia', track: 'UX', score: 91 },
        ],
        starterCode: `SELECT student, track, score
FROM learners
WHERE score >= 80;`,
        solutionCode: `SELECT student, track, score
FROM learners
WHERE score >= 85
ORDER BY score DESC;`,
        hint: 'Change the threshold to `score >= 85` and add `ORDER BY score DESC`.',
        tasks: [
          {
            id: 'sql-threshold-85',
            label: 'Filter learners with `score >= 85`',
            check: (sql) => /score\s*>=\s*85/i.test(sql),
          },
          {
            id: 'sql-sort-top',
            label: 'Sort results with `ORDER BY score DESC`',
            check: (sql) => /ORDER\s+BY\s+score\s+DESC/i.test(sql),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'Which chart type is most effective for comparing average scores across categories?',
            options: ['Bar Chart', '3D Scatter Plot', 'Word Cloud', 'Random Radar Chart'],
            correctIndex: 0,
            explanation: 'Bar charts make it easy for human eyes to compare lengths accurately across categories.',
          },
        ],
      },
    },
  ],

  'uxui-basics': [
    {
      order_index: 1,
      title: 'Visual Hierarchy & Typography Code',
      duration: '35 mins',
      activityType: 'UX Code & Critique Lab',
      content:
        'Guide user attention through font size contrast, weight, and consistent spacing in UI components.',
      video: {
        title: 'Visual Hierarchy Principles in UI Design',
        duration: '10:25',
        youtubeId: 'qZWDQI6aN50',
        instructor: 'SkillPath Design Studio',
        summary:
          'How heading scale, font weight, and whitespace help users scan a screen in seconds.',
        chapters: [
          { time: '00:00', label: 'Why Users Scan Instead of Reading' },
          { time: '04:45', label: 'Typography Scale & Whitespace' },
        ],
      },
      objectives: [
        'Refactor flat, low-hierarchy markup into clear visual tiers',
        'Use font-size, font-weight, and padding to highlight primary actions',
      ],
      takeaways: [
        'Separate Title (large/bold), Metadata (muted), and Primary CTA (high-contrast button).',
      ],
      lab: {
        type: 'code',
        title: 'UX Code Lab: Fix Card Visual Hierarchy',
        instructions:
          'Refactor the flat card below by using an <h3> title with font-weight:bold and styling the action as a primary <button>.',
        language: 'html',
        starterCode: `<div style="padding:8px;border:1px solid #cbd5e1;font-family:sans-serif;color:#64748b;font-size:12px;">
  <div>UX/UI Design Basics</div>
  <div>Beginner • 4 Weeks • RM 280</div>
  <div>Enroll Now</div>
</div>`,
        solutionCode: `<div style="padding:16px;border:1px solid #cbd5e1;border-radius:12px;font-family:sans-serif;background:#fff;">
  <h3 style="margin:0 0 6px;font-size:18px;font-weight:bold;color:#173B68;">UX/UI Design Basics</h3>
  <p style="margin:0 0 14px;font-size:12px;color:#475569;">Beginner • 4 Weeks • RM 280</p>
  <button style="background:#3978C5;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-weight:bold;cursor:pointer;">
    Enroll Now
  </button>
</div>`,
        hint: 'Replace the title <div> with <h3 style="font-weight:bold;..."> and replace the last <div> with a styled <button>.',
        tasks: [
          {
            id: 'ux-h3',
            label: 'Use an <h3> heading for the course title',
            check: (code) => /<h3[\s>]/i.test(code),
          },
          {
            id: 'ux-cta-btn',
            label: 'Convert "Enroll Now" into an interactive <button>',
            check: (code) => /<button[\s>][\s\S]*Enroll Now[\s\S]*<\/button>/i.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'What helps users immediately recognize the most important information on a card?',
            options: [
              'Making every line of text 11px',
              'Clear visual hierarchy using size, font weight, and whitespace',
              'Removing all spacing between elements',
              'Using 6 different font families',
            ],
            correctIndex: 1,
            explanation: 'Consistent visual hierarchy guides the eye naturally to the title and primary action.',
          },
        ],
      },
    },
    {
      order_index: 2,
      title: 'Color Accessibility & WCAG AA Contrast',
      duration: '35 mins',
      activityType: 'Accessibility Code Lab',
      content:
        'Ensure text and buttons remain readable for all users by writing accessible foreground/background color pairs (WCAG AA 4.5:1).',
      video: {
        title: 'Accessible UI Design & WCAG Contrast Checks',
        duration: '09:55',
        youtubeId: 'aqM6rV5IBlg',
        instructor: 'SkillPath Design Studio',
        summary:
          'Test foreground and background color pairs against WCAG 2.1 AA standards so interfaces stay inclusive.',
        chapters: [
          { time: '00:00', label: 'What is a 4.5:1 Contrast Ratio?' },
          { time: '05:10', label: 'Fixing Low-Contrast Text' },
        ],
      },
      objectives: [
        'Understand the WCAG AA contrast ratio standard (4.5:1)',
        'Replace failing low-contrast gray text with accessible navy/slate colors',
      ],
      takeaways: [
        'Light gray (#94A3B8 or #CBD5E1) on white fails WCAG AA. Use dark navy (#173B68) or slate (#334155).',
      ],
      lab: {
        type: 'code',
        title: 'Accessibility Code Lab: Fix Low-Contrast Banner',
        instructions:
          'Fix the failing contrast below by changing the text color from #CBD5E1 to #173B68 (or #FFFFFF on a #173B68 background).',
        language: 'html',
        starterCode: `<div style="background:#FFFFFF;color:#CBD5E1;padding:16px;border:1px solid #e2e8f0;border-radius:10px;font-family:sans-serif;">
  <h3 style="margin:0 0 6px;">Accessibility Notice</h3>
  <p style="margin:0;font-size:13px;">This text is too faint to pass WCAG AA contrast.</p>
</div>`,
        solutionCode: `<div style="background:#FFFFFF;color:#173B68;padding:16px;border:1px solid #e2e8f0;border-radius:10px;font-family:sans-serif;">
  <h3 style="margin:0 0 6px;">Accessibility Notice</h3>
  <p style="margin:0;font-size:13px;color:#334155;">This text now passes WCAG AA contrast cleanly!</p>
</div>`,
        hint: 'Replace color:#CBD5E1 with color:#173B68.',
        tasks: [
          {
            id: 'ux-fix-fg',
            label: 'Remove the failing #CBD5E1 text color and apply #173B68',
            check: (code) => !/#CBD5E1/i.test(code) && /#173B68/i.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'What is the minimum WCAG AA contrast ratio for normal body text?',
            options: ['1.5 : 1', '2.5 : 1', '4.5 : 1', '10 : 1'],
            correctIndex: 2,
            explanation: 'WCAG 2.1 AA requires at least a 4.5:1 contrast ratio for normal-sized text.',
          },
        ],
      },
    },
    {
      order_index: 3,
      title: '4-State UI Design (Empty & Error States)',
      duration: '40 mins',
      activityType: 'UI State Code Lab',
      content:
        'Design resilient interfaces by coding clear Empty and Error states with actionable recovery buttons.',
      video: {
        title: 'Designing All 4 UI States for Real Users',
        duration: '11:20',
        youtubeId: '9W5vX0b8x9s',
        instructor: 'SkillPath Design Studio',
        summary:
          'Why professional designers craft not only the Ideal populated screen, but also Loading, Empty, and Error states.',
        chapters: [
          { time: '00:00', label: 'The Four Required States' },
          { time: '06:15', label: 'Actionable Empty States' },
        ],
      },
      objectives: [
        'Build an Empty State with a clear explanation and primary CTA',
        'Provide recoverable Error States with a Retry button',
      ],
      takeaways: [
        'Never show a blank white screen when data is empty—guide the user to their next action.',
      ],
      lab: {
        type: 'code',
        title: 'UI State Code Lab: Actionable Empty State',
        instructions:
          'Upgrade the blank empty state below by adding a clear heading and a primary "Browse Courses" <button>.',
        language: 'html',
        starterCode: `<div style="padding:24px;text-align:center;background:#F3F6FA;border-radius:10px;font-family:sans-serif;color:#475569;">
  <p style="margin:0;">No courses yet.</p>
</div>`,
        solutionCode: `<div style="padding:24px;text-align:center;background:#F3F6FA;border-radius:10px;font-family:sans-serif;color:#173B68;">
  <h3 style="margin:0 0 6px;">No Enrolled Courses Yet</h3>
  <p style="margin:0 0 14px;font-size:13px;color:#475569;">Take a Skill Assessment or explore our catalog to start learning.</p>
  <button style="background:#3978C5;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-weight:bold;cursor:pointer;">
    Browse Courses
  </button>
</div>`,
        hint: 'Add an <h3> heading and a <button>Browse Courses</button> inside the empty state container.',
        tasks: [
          {
            id: 'ux-empty-h3',
            label: 'Add an <h3> heading explaining the empty state',
            check: (code) => /<h3[\s>]/i.test(code),
          },
          {
            id: 'ux-empty-cta',
            label: 'Add a primary CTA <button> to help the user get started',
            check: (code) => /<button[\s>]/i.test(code),
          },
        ],
      },
      quiz: {
        questions: [
          {
            question: 'What should a well-designed Empty State screen include?',
            options: [
              'A blank white screen',
              'A clear explanation and a primary call-to-action to get started',
              'A raw JSON stack trace',
              'A permanent spinner',
            ],
            correctIndex: 1,
            explanation: 'An effective empty state explains why there is no data yet and guides the next step.',
          },
        ],
      },
    },
  ],
};

function resolveModuleKey(course) {
  const id = (course?.id || '').toLowerCase();
  const title = (course?.title || '').toLowerCase();
  const category = (course?.category || course?.category_id || '').toLowerCase();

  if (id === 'course-001' || (title.includes('web') && title.includes('fundamental'))) {
    return 'web-fundamentals';
  }
  if (id === 'course-002' || (title.includes('web') && title.includes('intermediate'))) {
    return 'web-intermediate';
  }
  if (id === 'course-003' || (title.includes('web') && title.includes('advanced'))) {
    return 'web-advanced';
  }
  if (id === 'course-004' || title.includes('data') || category.includes('data')) {
    return 'data-fundamentals';
  }
  if (id === 'course-005' || title.includes('ux') || title.includes('ui') || category.includes('ux')) {
    return 'uxui-basics';
  }
  if (category.includes('web') || title.includes('web')) {
    return 'web-fundamentals';
  }
  return 'web-fundamentals';
}

/**
 * Returns enriched interactive lesson objects for a given course.
 * Preserves existing lesson IDs from Supabase/mockData so completion RPCs
 * and localStorage progress continue to work seamlessly.
 */
export function getInteractiveLessonsForCourse(course, existingLessons = []) {
  const key = resolveModuleKey(course);
  const templateLessons = COURSE_MODULES_BY_KEY[key] || COURSE_MODULES_BY_KEY['web-fundamentals'];

  if (Array.isArray(existingLessons) && existingLessons.length > 0) {
    return existingLessons.map((lesson, idx) => {
      const tpl = templateLessons[idx % templateLessons.length];
      const isGenericTitle =
        !lesson.title ||
        lesson.title === 'Introduction & Core Concepts' ||
        lesson.title === 'Hands-on Implementation' ||
        lesson.title === 'Best Practices & Review';

      return {
        ...tpl,
        ...lesson,
        title: isGenericTitle ? tpl.title : lesson.title,
        content:
          lesson.content && !lesson.content.startsWith('Welcome to this module.')
            ? lesson.content
            : tpl.content,
        duration: lesson.duration || tpl.duration,
        activityType: lesson.activityType || tpl.activityType,
        video: lesson.video || tpl.video,
        objectives: lesson.objectives || tpl.objectives,
        takeaways: lesson.takeaways || tpl.takeaways,
        lab: lesson.lab || tpl.lab,
        quiz: lesson.quiz || tpl.quiz,
      };
    });
  }

  return templateLessons.map((tpl, idx) => ({
    ...tpl,
    id: `${course?.id || 'course'}-l${idx + 1}`,
    course_id: course?.id,
  }));
}
