import { getProject } from './projects.js';

const kiwi = getProject('kiwi-ia');
const yeyi = getProject('yeyi');
const dots = getProject('dots');

// Conserva las rutas de los archivos y reemplaza los textos alternativos según su orden.
const withAlts = (media, alts) => ({
  ...media,
  gallery: media.gallery.map((img, i) => ({ ...img, alt: alts[i] })),
});

// Conserva la estructura de las tablas y traduce solo sus notas.
const withNotes = (tables, tableNotes, columnNotes) =>
  tables.map((table) => ({
    ...table,
    note: tableNotes[table.name],
    columns: table.columns.map(([col, type, note, key]) => [col, type, columnNotes[note] ?? note, key]),
  }));

export const projects = [
  {
    ...kiwi,
    kind: 'AI · Web',
    summary: 'AI assistant powered by Claude Opus 5.5. You sign in, ask whatever you want and Kiwi remembers every conversation so you can pick it up later, with your history stored privately.',
    tagline: 'An AI assistant connected to Claude Opus 5.5 for learning a new topic, getting ideas, summarizing texts or writing messages. Every conversation is saved to your account, so Kiwi remembers the context and you can pick it up whenever you want, from any device.',
    meta: [
      ['Model', 'Claude Opus 5.5'],
      ['Stack', 'Python · FastAPI · Supabase · PostgreSQL'],
      ['Hosting', 'Render'],
      ['Status', 'Live'],
    ],
    media: withAlts(kiwi.media, [
      'Kiwi sign-in screen',
      'Account confirmation email sent by Supabase Auth',
      'Kiwi home screen with suggestions and history',
      'Formatted Kiwi answer inside a conversation',
    ]),
    origin:
      "Kiwi wasn't born in a brainstorming session: it was born one afternoon of studying. My girlfriend was frustrated with her notes and I asked her why she didn't use an AI to help her study. I happened to be working on a Claude Code certification and learning to call the Anthropic and OpenAI APIs with my own API keys, so I thought: what if, instead of recommending one, I build her own? That's how Kiwi started, an assistant made for her, with her account, her history and memory in every conversation. In the end, Kiwi is the sum of two people eager to learn: her, to study with a better tool; me, to take AI from theory to a real application.",
    diagram: {
      row: [
        { name: 'User', note: 'Web chat' },
        { name: 'FastAPI', note: 'Python on Render', variant: 'primary' },
        { name: 'Anthropic API', note: 'Claude Opus 5.5', variant: 'tinted' },
      ],
      below: { name: 'Supabase', note: 'Auth (JWT and emails) · PostgreSQL' },
    },
    flow: [
      ['Sign in', 'In the browser, `supabase-js` authenticates the user with Supabase Auth (only accounts with a confirmed email) and receives an access JWT.'],
      ['Send the question', 'The chat makes a `POST /api/chat` request to FastAPI on Render with the `Authorization: Bearer <JWT>` header and an optional `conversation_id`. Pydantic validates the body and rejects questions longer than 10,000 characters.'],
      ['Verify the session', 'A FastAPI dependency validates the token against Supabase\'s `/auth/v1/user`. If it is invalid or expired, it responds with 401 before touching the database.'],
      ['Retrieve the context', "With the same JWT, the PostgREST API returns the conversation's last 40 messages. Row Level Security only exposes the user's own rows: someone else's conversation responds with 404 before paying for a model call."],
      ['Query Claude', 'The Anthropic SDK sends the history to the Messages API with the `claude-opus-5-5` model. Errors such as rate limits (429), an unavailable model (5xx) or an invalid API key are translated into messages in Spanish.'],
      ['Save the exchange', 'If the conversation is new, it is created with a title taken from the question. Question and answer are inserted into `messages` with a single INSERT: either both are saved or neither is, and the database fills in `user_id` with `auth.uid()`.'],
      ['Show the answer', 'FastAPI responds with `{ response, conversation_id }` and the browser converts the Markdown with `marked` and sanitizes it with `DOMPurify` before displaying it.'],
    ],
    database: {
      ...kiwi.database,
      tables: withNotes(
        kiwi.database.tables,
        { conversations: "A user's chat thread", messages: 'Each question and answer' },
        { 'solo en respuestas': 'answers only' },
      ),
      points: [
        ['Everything is tied to user_id', 'Conversations and messages store the user_id, which PostgreSQL fills in by itself with auth.uid() from the JWT. The user never sends it manually.'],
        ['The database protects the data', "Row Level Security lets each user read and write only their own rows. The backend queries with the user's JWT, not with a service key."],
        ['Messages always share the same owner', "messages repeats the user_id so the access rule is a direct comparison, and a composite foreign key prevents linking a message to another person's conversation."],
        ['Tidy history', 'Deleting a conversation deletes its messages, messages are never edited and each answer records the model that generated it.'],
      ],
    },
    decisions: [
      ['Bounded memory', "Claude receives the conversation's last 40 messages: enough context without driving up the cost of each query."],
      ['No empty conversations', "The conversation is created only once there is an answer to save, so a failed first attempt doesn't leave empty threads."],
      ['Clear errors', 'Rate limits, an unavailable model or an invalid API key are translated into messages in Spanish for the user.'],
      ['Formatted answers', 'Markdown answers are rendered with marked and sanitized with DOMPurify before entering the page.'],
    ],
    learned: [
      ['Using an AI model from a web service', 'How to authenticate with the Anthropic API using an API key stored as an environment variable, build the messages of a conversation and handle errors such as rate limits or an unavailable model.'],
      ['Linking conversations and messages to each user', "Designing a PostgreSQL model where every conversation and message belongs to a user_id, and using Row Level Security so nobody can read another person's information."],
      ['Authentication with Supabase', 'Sign-up and sign-in with email confirmation, and how the JWT issued by Supabase travels in every request so the backend knows who the user is.'],
      ['Context and cost', 'The history sent to the model defines its memory and also its cost, so it is best to limit it to the most recent messages.'],
    ],
  },
  {
    ...yeyi,
    summary: 'Sales and inventory system for a jewelry store: products, sales, employees, payment methods and dashboard.',
    tagline: "A web system to manage a jewelry store's inventory, sales and team from a single place.",
    meta: [
      ['Client', 'Jewelry store · small business'],
      ['Stack', 'React · Express · PostgreSQL'],
      ['Database', 'Supabase'],
      ['Authentication', 'JWT'],
    ],
    media: withAlts(yeyi.media, [
      'Dashboard with sales, products, revenue and recent sales',
      'Revenue trend and business statistics',
      'Product inventory with search and pagination',
      'Product category management',
      'Employee management with position and commission',
      'Payment method management',
      'Database diagram in Supabase',
    ]),
    origin:
      'Yeyi was born from a real need: a small jewelry store needed to manage its inventory, sales, team and payment methods in one place. The solution was a web system backed by a relational database, where each sale is linked to the employee who made it, the products it includes and the payment method. That way the information is instantly available, consistent and ready to be viewed or exported whenever the business needs it.',
    diagram: {
      row: [
        { name: 'Web panel', note: 'React + Vite' },
        { name: 'REST API', note: 'Node.js + Express · JWT', variant: 'primary' },
        { name: 'Supabase', note: 'PostgreSQL in the cloud', variant: 'tinted' },
      ],
    },
    flow: [
      ['Sign in', 'The user sends their username and password to the API.'],
      ['Validation', 'The backend looks up the user in the Supabase users table and compares the encrypted password.'],
      ['Receive a JWT', 'If it is correct, the API generates a JWT valid for 2 hours that the panel sends in subsequent requests.'],
      ['Manage the business', 'The panel creates, reads, updates and deletes products, sales and employees with direct SQL queries to Supabase.'],
      ['Measure results', 'The dashboard asks the API for totals and revenue calculated with aggregate queries.'],
    ],
    database: {
      ...yeyi.database,
      tables: withNotes(
        yeyi.database.tables,
        {
          sales: 'Header of each sale',
          details: 'Products in each sale',
          categories: 'Types of jewelry',
          products: 'Inventory',
          employees: 'Staff and commissions',
          users: 'System access',
          payment_method: 'Payment methods',
        },
        { activa: 'active', único: 'unique', cifrada: 'encrypted' },
      ),
      points: [
        ['One sale, many products', 'sales stores the header (employee, date, total and payment method) and details stores each product sold with its quantity, unit price and subtotal.'],
        ["History doesn't change", "The price is copied into the sale's detail, so a past sale keeps its value even if the product's price changes later."],
        ['Access and staff kept separate', 'users controls who can access the system and employees stores team data, such as position and commission. An employee is linked to their user through user_id.'],
        ['Deactivate instead of delete', 'Categories, payment methods and employees have a status field, so they can be deactivated without losing the sales that already use them.'],
      ],
    },
    decisions: [
      ['Backend separate from frontend', 'The React panel and the Express API are independent projects that communicate over REST, so each can change and be deployed on its own.'],
      ['Cloud database', 'PostgreSQL on Supabase makes the information available from anywhere and ready to grow without managing a dedicated server.'],
      ['One file, one responsibility', 'Routes, controllers and models are separated by entity: sales, details, products, categories, employees, payments, users and dashboard.'],
      ['A dashboard for decisions', 'It shows total sales, products, revenue and active categories, weekly revenue against a goal, the revenue trend, the most used payment method, the employee with the most sales and the top products.'],
    ],
    learned: [
      ['Backend and frontend are different worlds', 'The server has its own life cycle, environment variables and security rules. I learned to design a REST API in Express, organize routes by resource and respond with the right HTTP codes.'],
      ['One responsibility per file', 'Routes only route, controllers contain the logic and the database connection lives in a single configuration file. This makes the code easier to read, test and maintain.'],
      ['Database modeling', "Normalizing information into related tables with primary and foreign keys, and separating a sale's header from its detail to avoid repeating data."],
      ['Pagination', 'The API takes limit and offset to return records in parts, and the panel shows them in pages with search so an inventory of more than a thousand products stays fast.'],
      ['Understanding the business', 'Translating how a jewelry store operates (stock, commissions per salesperson, payment methods and revenue) into rules, tables and reports that support decisions.'],
    ],
  },
  {
    ...dots,
    kind: 'Mobile · iOS',
    summary: 'Native habit app: every completed day is a dot. Streaks, daily notes, reminders and week, month and year views.',
    tagline: 'A minimalist habit app where every completed day becomes a dot.',
    meta: [
      ['Platform', 'iOS 26 · native'],
      ['Stack', 'Swift · SwiftUI · SwiftData'],
      ['Data', 'Local, on the device'],
    ],
    media: withAlts(dots.media, [
      "Home screen with the day's progress and each habit's week",
      'Creating a habit by choosing its days and a reminder',
      'Weekly dashboard with current and best streak',
      'Monthly dashboard for a habit',
      'Yearly dashboard with every day of the year',
      'Appearance, color and tracking settings',
      'Home screen in dark mode',
    ]),
    origin:
      "I'm one of those people who keep track of everything: what I do, what I stop doing and how many days in a row I've been doing it. Even so, more than once I tried to build a new habit and gave up halfway. I realized that what did keep me consistent was not wanting to break a streak, because who wants to lose one, especially after several days? That's where Dots came from: an app where every completed day is a dot and the streak is what pushes you to come back tomorrow. Since I like minimalism, I built it with just the essentials: marking the day, seeing your dots and protecting your streak, with understated colors where the only thing that stands out is your progress.",
    device: {
      title: 'Everything happens inside the iPhone',
      launch: [
        { name: 'Open the app', note: 'iOS opens Dots.app' },
        { name: 'Start DotsApp', note: 'Open the database', variant: 'primary' },
        { name: 'Show the home screen', note: "List the user's habits" },
      ],
      sandbox: {
        title: "Dots' private space",
        layers: [
          { name: 'Screens', tag: 'SwiftUI', note: 'Show information and receive taps', items: ['HomeView', 'DotsGrid', 'SettingsView'] },
          { name: 'Logic', tag: 'Swift', note: 'Calculate streaks and reminders', items: ['Habit', 'ReminderScheduler'] },
          { name: 'Data', tag: 'SwiftData', note: 'Save and read habits', items: ['ModelContext'], variant: 'tinted' },
        ],
        files: [
          ['default.store', 'SQLite database: habits, days and notes'],
          ['Preferences', 'Theme and settings (UserDefaults)'],
        ],
        note: 'No server or iCloud: the data never leaves the phone.',
      },
      system: {
        title: 'iOS',
        from: ['ReminderScheduler', 'schedule reminders'],
        items: [
          ['Notification center', 'Stores the reminders and fires them on time, even if Dots is closed.'],
        ],
      },
    },
    flow: [
      ['Open the app', 'iOS loads the app and SwiftData opens the SQLite database stored on the phone.'],
      ['Load the habits', '@Query reads the habits and the screen updates by itself when they change.'],
      ['Mark a day', 'A record is saved with the date and the streak is recalculated instantly.'],
      ['Get the reminder', 'Dots schedules reminders in iOS with the user\'s current streak, for example: "Don\'t lose your 12-day streak".'],
    ],
    database: {
      ...dots.database,
      tables: withNotes(
        dots.database.tables,
        { Habit: 'A habit, for example "Go to the gym"', Completion: 'A completed day: a filled dot' },
        {
          'posición en la lista': 'position in the list',
          '127 = todos los días': '127 = every day',
          'UUID estable': 'stable UUID',
          'inicio del día': 'start of day',
          'nota opcional': 'optional note',
          'relación inversa': 'inverse relationship',
        },
      ),
      relations: [
        'Habit 1 ─ N Completion: each completed day belongs to one habit.',
        'Deleting a Habit cascades to its days and notes.',
      ],
      points: [
        ['Only what happened is stored', 'A Completion exists only for completed days. Streaks, summaries and color levels are not stored: they are calculated from those days, so they never get out of sync.'],
        ['Weekdays in an integer', 'Scheduled days are stored as a 7-bit bitmask (bit 0 = Sunday). 127 means every day, and an empty or invalid mask is treated the same way, so a habit is never left without days.'],
        ['Normalized dates', "Each day is stored as the start of the day in the user's calendar, so comparing, searching and counting days means comparing exact dates rather than hour ranges."],
        ['Painless migrations', 'Every property has a default value. When scheduled days and reminders were added, existing habits took on "every day" and "no reminder" without writing a migration.'],
      ],
    },
    learned: [
      ['Persistence with SwiftData', 'Modeling entities with @Model, relating them with cascade deletes and letting @Query keep the interface up to date without extra code.'],
      ['Dates are harder than they look', "Normalizing to the start of the day, respecting each region's first day of the week and showing everything in Spanish without losing the user's 12- or 24-hour format."],
      ['Local notifications on iOS', 'Requesting permission, scheduling reminders with UNCalendarNotificationTrigger, showing them while the app is open and working within the pending notification limit.'],
      ['Designing for testability', 'Separating logic from the view and abstracting system services behind protocols made it possible to cover streaks, schedules, reminders and settings with 84 tests.'],
    ],
  },
];
