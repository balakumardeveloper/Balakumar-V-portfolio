// All portfolio content lives here. Edit this file to update the site.
export const profile = {
  name: 'Balakumar V',
  role: 'Flutter developer',
  location: 'Madurai, Tamil Nadu',
  email: 'balakumardeveloper@gmail.com',
  phone: '+91 8675138620',
  linkedin: 'https://linkedin.com/in/balakumar--v',
  github: 'https://github.com/balakumardeveloper',
}

export const projects = [
  { id: 'syncmarts', name: 'Syncmarts', kind: 'Multi-vendor e-commerce', color: '#1457d9',
    stack: ['Flutter', 'REST API', 'Firebase', 'Google Maps'],
    points: ['Delivered three connected apps (User, Vendor, Delivery) on a shared backend with zone-based vendor allocation.',
      'Built cart, checkout, order tracking, and vendor and delivery management, with Google Maps and secure in-app payments.'],
    screen: { title: 'Track order', rows: ['Order placed', 'Vendor assigned by zone', 'Out for delivery'], action: 'View on map' } },
  { id: 'sigschool', name: 'SIG School', kind: 'School management ERP', color: '#6b3fd4',
    stack: ['Flutter', 'REST API', 'MySQL', 'Razorpay'],
    points: ['Built a multi-role ERP for students, teachers and admins with role-based access over REST APIs.',
      'Delivered attendance, homework, announcements and push notifications with a kid-friendly, theme-based student UI.'],
    screen: { title: 'Student home', rows: ['Attendance', 'Homework', 'Announcements'], action: 'Open today' } },
  { id: 'moskva', name: 'Moskva Hotel', kind: 'Room booking app', color: '#a3341f',
    stack: ['Flutter', 'Firebase', 'Razorpay'],
    points: ['Built the booking flow with authentication, room listing and real-time availability.',
      'Integrated Razorpay payments and automated invoices for completed bookings.'],
    screen: { title: 'Choose a room', rows: ['Room list', 'Live availability', 'Invoice after booking'], action: 'Book and pay' } },
  { id: 'crypto', name: 'Crypto Research', kind: 'Market data mini app', color: '#0b7a66',
    stack: ['Flutter', 'REST API', 'Node.js'],
    points: ['Built coin list, details, market stats, watchlist, search, filter, sort and price charts.',
      'Handled loading, error and empty states.'],
    screen: { title: 'Watchlist', rows: ['Search and filter', 'Market stats', 'Price charts'], action: 'Add coin' } },
]

export const layers = [
  { name: 'Interface', text: 'Responsive Flutter UI for Android and iOS, with deep linking' },
  { name: 'State', text: 'Provider, GetX and BLoC' },
  { name: 'Data', text: 'REST APIs with Dio and HTTP, JSON parsing, local storage' },
  { name: 'Services', text: 'Firebase, Node.js with Express, MySQL' },
]

export const skills = [
  ['Mobile', 'Flutter, Dart, Android, iOS, Responsive UI, Deep Linking'],
  ['State management', 'Provider, GetX, BLoC'],
  ['Architecture and testing', 'Clean Architecture, MVVM, Unit Testing, Widget Testing'],
  ['API and data', 'REST APIs, Dio, HTTP, JSON, Postman, Firestore, MySQL, Local Storage'],
  ['Firebase and integrations', 'Authentication, Firestore, Cloud Messaging, Razorpay, Google Maps API, third-party SDKs'],
  ['Tools and delivery', 'Git, GitHub, GitHub Actions, Android Studio, VS Code, Google Play Console'],
  ['Backend and web', 'Node.js, Express.js, PHP CodeIgniter, React.js, Next.js, HTML, CSS, JavaScript'],
  ['Currently learning', 'React Native'],
]

export const experience = {
  role: 'Full stack developer (Flutter focus)', company: 'Jofinity Soft Solution', period: 'November 2022 to present',
  points: [
    'Build and maintain cross-platform Flutter apps for Android and iOS using Clean Architecture.',
    'Integrate Firebase Authentication, Firestore and FCM for secure login, real-time sync and push notifications.',
    'Manage state with Provider, GetX and BLoC.',
    'Integrate Razorpay payments and optimize app performance, reducing load times by 20%.',
    'Consume REST APIs with Dio and HTTP across production apps, and write unit and widget tests.',
    'Automate build, test and release with GitHub Actions, and publish apps on the Google Play Store.',
    'Develop REST APIs with Node.js, Express and MySQL, and web apps with React.js, Next.js and PHP CodeIgniter.',
    'Work with backend, design and QA teams to deliver features on schedule.',
  ],
}
