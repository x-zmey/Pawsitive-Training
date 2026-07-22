// Mock API - all data persists in localStorage
// Replace this file with real API calls when backend is ready

const delay = () => new Promise((r) => setTimeout(r, 200 + Math.random() * 400));

function store<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data));
}

function load<T>(key: string, seed: T): T {
  const raw = localStorage.getItem(key);
  if (raw) return JSON.parse(raw) as T;
  store(key, seed);
  return seed;
}

// ─── Types ────────────────────────────────────────────────────────────
export interface DogClass {
  id: string;
  title: string;
  slug: string;
  category: "pet" | "competition" | "puppy" | "specialty";
  description: string;
  longDescription: string;
  duration: string;
  sessions: number;
  price: number;
  maxDogs: number;
  enrolled: number;
  schedule: string;
  image: string;
  level: string;
  features: string[];
}

export interface SuccessStory {
  id: string;
  dogName: string;
  breed: string;
  ownerName: string;
  title: string;
  story: string;
  image: string;
  category: "pet" | "competition";
  rating: number;
  date: string;
  videoUrl?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
  tags: string[];
  readTime: number;
}

export interface Booking {
  id: string;
  classId: string;
  className: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  dogName: string;
  dogBreed: string;
  date: string;
  time: string;
  status: "confirmed" | "pending" | "cancelled";
  notes: string;
}

export interface Payment {
  id: string;
  bookingId: string;
  clientName: string;
  className: string;
  amount: number;
  date: string;
  method: "credit_card" | "paypal" | "cash";
  status: "completed" | "pending" | "refunded";
  last4?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  dogName: string;
  image: string;
}

// ─── Seed Data ────────────────────────────────────────────────────────

const SEED_CLASSES: DogClass[] = [
  {
    id: "c1",
    title: "Puppy Foundations",
    slug: "puppy-foundations",
    category: "puppy",
    description: "Build confidence and basic manners in puppies 8-16 weeks old using positive reinforcement.",
    longDescription: "Our Puppy Foundations course is designed to give your young pup the best start in life. Using only fear-free, positive reinforcement techniques, we'll work on socialization, basic cues like sit, down, and come, as well as house training and bite inhibition. Each session includes supervised puppy play to build social skills in a safe environment. You'll also learn how to read your puppy's body language and set them up for lifelong success.",
    duration: "45 min",
    sessions: 6,
    price: 195,
    maxDogs: 8,
    enrolled: 5,
    schedule: "Saturdays 9:00 AM",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop",
    level: "Beginner",
    features: ["Socialization exercises", "Basic cues", "House training tips", "Puppy play sessions", "Take-home guides"],
  },
  {
    id: "c2",
    title: "Good Manners Essentials",
    slug: "good-manners-essentials",
    category: "pet",
    description: "Polite leash walking, reliable recall, and calm greetings for dogs of all ages.",
    longDescription: "Tired of being pulled down the street? Good Manners Essentials teaches your dog the skills they need for everyday life. We focus on loose-leash walking, reliable recall, polite greetings, impulse control, and calm settle behaviors. All training uses reward-based methods that strengthen the bond between you and your dog. This class is perfect for adolescent and adult dogs who need a manners refresher or never had formal training.",
    duration: "60 min",
    sessions: 8,
    price: 275,
    maxDogs: 6,
    enrolled: 4,
    schedule: "Tuesdays & Thursdays 6:00 PM",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=600&fit=crop",
    level: "All Levels",
    features: ["Loose-leash walking", "Reliable recall", "Impulse control", "Door manners", "Greeting etiquette"],
  },
  {
    id: "c3",
    title: "Reactive Dog Workshop",
    slug: "reactive-dog-workshop",
    category: "specialty",
    description: "Help your reactive dog build confidence around triggers with science-based desensitization.",
    longDescription: "If your dog barks, lunges, or becomes anxious around other dogs or people, this workshop is for you. Using counter-conditioning and systematic desensitization, we'll help your dog learn that triggers predict good things. Classes are kept small with ample space between dogs. You'll learn management strategies, emergency U-turns, and how to create a training plan that continues at home. This is a judgment-free zone where every dog is welcome.",
    duration: "60 min",
    sessions: 6,
    price: 325,
    maxDogs: 4,
    enrolled: 3,
    schedule: "Wednesdays 10:00 AM",
    image: "https://images.unsplash.com/photo-1534361960057-19889db9621e?w=800&h=600&fit=crop",
    level: "Specialty",
    features: ["Small class size", "Desensitization protocols", "Management tools", "Individual attention", "Video homework reviews"],
  },
  {
    id: "c4",
    title: "Competition Obedience Novice",
    slug: "competition-obedience-novice",
    category: "competition",
    description: "Train precision heeling, stays, and recalls for AKC Novice obedience competition.",
    longDescription: "Ready to step into the competition ring? Our Novice Obedience class prepares you and your dog for AKC Novice trials. You'll learn precision heeling, the stand for examination, on- and off-lead exercises, and competition-quality recalls. We train using positive methods that produce enthusiastic, precise performances. Each class includes ring simulation so you're confident on trial day.",
    duration: "75 min",
    sessions: 10,
    price: 395,
    maxDogs: 6,
    enrolled: 4,
    schedule: "Mondays 7:00 PM",
    image: "https://images.unsplash.com/photo-1558929996-da64ba858215?w=800&h=600&fit=crop",
    level: "Intermediate",
    features: ["Precision heeling", "Stand for exam", "Ring simulation", "Match preparation", "Video analysis"],
  },
  {
    id: "c5",
    title: "Competition Obedience Open",
    slug: "competition-obedience-open",
    category: "competition",
    description: "Master off-lead work, retrieves, and jumps for Open-level AKC obedience.",
    longDescription: "Take your competition career to the next level with our Open Obedience class. This course covers the retrieve on flat and over high jump, the broad jump, drop on recall, and off-lead heeling with figure eights. Our fear-free approach ensures your dog works with joy and precision. We use shaping and positive reinforcement to build complex behaviors while keeping training sessions fun.",
    duration: "75 min",
    sessions: 12,
    price: 475,
    maxDogs: 5,
    enrolled: 3,
    schedule: "Wednesdays 7:00 PM",
    image: "https://images.unsplash.com/photo-1546421845-6471bdcf3edf?w=800&h=600&fit=crop",
    level: "Advanced",
    features: ["Off-lead heeling", "Retrieve exercises", "Jump training", "Signal work introduction", "Trial preparation"],
  },
  {
    id: "c6",
    title: "Trick Training Fun",
    slug: "trick-training-fun",
    category: "pet",
    description: "Teach your dog impressive tricks while strengthening your bond through play.",
    longDescription: "Who says training can't be fun? Trick Training is all about building the bond with your dog while teaching impressive behaviors like spin, bow, shake, roll over, play dead, and more. Tricks aren't just party entertainment — they build confidence, improve coordination, and give your dog a mental workout. This class uses 100% positive reinforcement and is suitable for dogs of any age or skill level.",
    duration: "45 min",
    sessions: 6,
    price: 175,
    maxDogs: 8,
    enrolled: 6,
    schedule: "Fridays 5:30 PM",
    image: "https://images.unsplash.com/photo-1535930749574-1399327ce78f?w=800&h=600&fit=crop",
    level: "All Levels",
    features: ["20+ trick repertoire", "AKC Trick Dog titles", "Confidence building", "Mental enrichment", "Video tutorials"],
  },
  {
    id: "c7",
    title: "Canine Good Citizen Prep",
    slug: "canine-good-citizen-prep",
    category: "pet",
    description: "Prepare for the AKC Canine Good Citizen test with targeted skill-building sessions.",
    longDescription: "The AKC Canine Good Citizen (CGC) certification is the gold standard for well-mannered dogs. This course walks you through all 10 test items including accepting a friendly stranger, sitting politely for petting, walking through a crowd, and reaction to distractions. The final class includes the official CGC test administered by a certified evaluator. A CGC title looks great and is often required for therapy dog certification.",
    duration: "60 min",
    sessions: 6,
    price: 225,
    maxDogs: 8,
    enrolled: 5,
    schedule: "Saturdays 11:00 AM",
    image: "https://images.unsplash.com/photo-1477884213360-7e9d7dcc8f9b?w=800&h=600&fit=crop",
    level: "Intermediate",
    features: ["All 10 CGC test items", "Official CGC testing", "Real-world scenarios", "Certificate included", "Therapy dog pathway"],
  },
  {
    id: "c8",
    title: "Nose Work Intro",
    slug: "nose-work-intro",
    category: "specialty",
    description: "Unlock your dog's natural scenting abilities with fun search games and challenges.",
    longDescription: "Dogs experience the world through their noses, and Nose Work lets them use this incredible sense in a structured, rewarding way. In this introductory course, your dog will learn to search for hidden odors in boxes, rooms, and outdoor environments. Nose Work is perfect for dogs of all ages and temperaments — even reactive dogs thrive because they work one at a time. It's mentally exhausting in the best way and builds tremendous confidence.",
    duration: "45 min",
    sessions: 6,
    price: 195,
    maxDogs: 6,
    enrolled: 4,
    schedule: "Sundays 10:00 AM",
    image: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?w=800&h=600&fit=crop",
    level: "Beginner",
    features: ["Scent detection basics", "Box searches", "Room searches", "Outdoor searches", "Competition pathway"],
  },
  {
    id: "c9",
    title: "Private Training Session",
    slug: "private-training-session",
    category: "specialty",
    description: "One-on-one personalized training focused on your dog's unique needs and goals.",
    longDescription: "Sometimes your dog needs focused, individual attention. Private sessions allow us to address specific behavioral concerns, work on competition-specific skills, or simply progress at your dog's pace without the distractions of a group class. Each session is customized to your goals and your dog's learning style. We can work at our training center, in your home, or at locations where your dog needs practice.",
    duration: "60 min",
    sessions: 1,
    price: 125,
    maxDogs: 1,
    enrolled: 0,
    schedule: "By appointment",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=600&fit=crop",
    level: "All Levels",
    features: ["Customized plan", "In-home option", "Behavior modification", "Competition coaching", "Flexible scheduling"],
  },
  {
    id: "c10",
    title: "Rally Obedience",
    slug: "rally-obedience",
    category: "competition",
    description: "Navigate rally courses with precision and teamwork in this fast-growing competition sport.",
    longDescription: "Rally Obedience combines the precision of traditional obedience with the fun of a course-based sport. You and your dog navigate a course of signs that direct you to perform various exercises like turns, pace changes, sits, downs, and creative moves. Unlike traditional obedience, you can talk to and encourage your dog throughout! This class covers all Novice rally signs and prepares you for your first trial.",
    duration: "60 min",
    sessions: 8,
    price: 295,
    maxDogs: 8,
    enrolled: 5,
    schedule: "Thursdays 7:00 PM",
    image: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=800&h=600&fit=crop",
    level: "Intermediate",
    features: ["All novice signs", "Course navigation", "Teamwork skills", "Trial simulation", "Verbal encouragement allowed"],
  },
];

const SEED_STORIES: SuccessStory[] = [
  {
    id: "s1",
    dogName: "Luna",
    breed: "German Shepherd",
    ownerName: "Sarah Mitchell",
    title: "From Fearful to Confident: Luna's Journey",
    story: "When Luna came to us, she was terrified of other dogs and would bark and lunge on every walk. After completing the Reactive Dog Workshop, Luna can now walk calmly past other dogs. Sarah was in tears at the last class when Luna offered a play bow to a classmate. It took patience and consistency, but Luna proved that every dog can learn to feel safe in the world.",
    image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=800&h=600&fit=crop",
    category: "pet",
    rating: 5,
    date: "2026-03-15",
  },
  {
    id: "s2",
    dogName: "Cooper",
    breed: "Golden Retriever",
    ownerName: "James & Linda Park",
    title: "Cooper Earns His CDX Title",
    story: "Cooper started in our Puppy Foundations class and never looked back. By age three, he'd earned his CD title with scores consistently above 195. This spring, Cooper achieved his CDX with a first-place finish at the regional specialty. His retrieve over high jump is a crowd favorite — he practically floats over the bar. James says the positive training methods made Cooper a willing, joyful partner in the ring.",
    image: "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800&h=600&fit=crop",
    category: "competition",
    rating: 5,
    date: "2026-05-22",
  },
  {
    id: "s3",
    dogName: "Bella",
    breed: "Labrador Mix",
    ownerName: "Marcus Thompson",
    title: "Bella the Therapy Dog",
    story: "Bella was a shelter rescue who jumped on everyone and pulled on leash like a sled dog. After Good Manners Essentials and CGC prep, she passed her Canine Good Citizen test on the first try. Now Bella is a certified therapy dog who visits the children's hospital every week. Marcus says watching Bella gently rest her head on a child's lap is the most rewarding thing he's ever experienced.",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&h=600&fit=crop",
    category: "pet",
    rating: 5,
    date: "2026-01-10",
  },
  {
    id: "s4",
    dogName: "Atlas",
    breed: "Border Collie",
    ownerName: "Rachel Kim",
    title: "Atlas Goes from Zero to Utility",
    story: "Rachel had never competed in obedience before, but Atlas's incredible drive and intelligence made them natural partners. They started in our Competition Novice class and worked their way up through Open and Utility over two years. Atlas earned his UD title at just four years old with a High in Trial along the way. Rachel credits the positive training approach for keeping Atlas's enthusiasm and precision at the highest level.",
    image: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?w=800&h=600&fit=crop",
    category: "competition",
    rating: 5,
    date: "2026-04-08",
  },
  {
    id: "s5",
    dogName: "Pepper",
    breed: "Miniature Schnauzer",
    ownerName: "Dave & Carol Nguyen",
    title: "Little Dog, Big Confidence",
    story: "Pepper was so anxious that she'd tremble during walks and refuse to leave the front porch. After private sessions and the Nose Work Intro class, Pepper transformed. Scent work gave her a job that built her confidence from the ground up. Now Pepper eagerly explores new environments, and Dave says she practically drags him to the training center every Sunday morning.",
    image: "https://images.unsplash.com/photo-1614651018607-15d5280dbe4e?w=800&h=600&fit=crop",
    category: "pet",
    rating: 5,
    date: "2025-11-30",
  },
  {
    id: "s6",
    dogName: "Duke",
    breed: "Rottweiler",
    ownerName: "Tanya Brooks",
    title: "Duke Proves Breed Stereotypes Wrong",
    story: "People used to cross the street when they saw Duke coming. But Tanya knew there was a gentle soul under those muscles. Through our Good Manners program, Duke learned to walk politely, greet strangers calmly, and even do tricks on command. He's now a CGC-certified ambassador for the breed, and Tanya takes him to community events to show that Rottweilers can be the sweetest dogs in the room.",
    image: "https://images.unsplash.com/photo-1567752881298-894bb81f9379?w=800&h=600&fit=crop",
    category: "pet",
    rating: 5,
    date: "2026-02-14",
  },
  {
    id: "s7",
    dogName: "Willow",
    breed: "Australian Shepherd",
    ownerName: "Megan Cho",
    title: "Willow's Rally Debut — Three Qualifying Scores in One Weekend",
    story: "Megan and Willow joined our Rally Obedience class wanting a fun activity to do together. By the end of the session, they were hooked. At their very first trial, Willow earned all three qualifying legs in a single weekend with scores of 98, 100, and 97. Megan says the class prepared them so well that the trial felt easy. They're already training for Rally Advanced.",
    image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=800&h=600&fit=crop",
    category: "competition",
    rating: 5,
    date: "2026-06-01",
  },
  {
    id: "s8",
    dogName: "Biscuit",
    breed: "Corgi",
    ownerName: "Amy Richardson",
    title: "Trick Dog Extraordinaire",
    story: "Biscuit may have short legs, but he has a huge personality. After completing our Trick Training class, Biscuit earned his AKC Trick Dog Performer title with a routine that includes playing dead, weaving through legs, and 'reading' a book. His Instagram videos from class have been viewed over 50,000 times. Amy says Biscuit's favorite part is the audience reaction.",
    image: "https://images.unsplash.com/photo-1612536057832-2ff7ead58194?w=800&h=600&fit=crop",
    category: "pet",
    rating: 5,
    date: "2026-04-20",
  },
  {
    id: "s9",
    dogName: "Storm",
    breed: "Belgian Malinois",
    ownerName: "Kevin O'Brien",
    title: "Channeling Storm's Energy into Excellence",
    story: "Storm was a whirlwind — Kevin couldn't walk him without being dragged, and he'd destroyed furniture, shoes, and a surprising number of TV remotes. Private training sessions helped Kevin understand Storm's need for mental stimulation. Now Storm channels his incredible energy into competition obedience and nose work, earning titles in both. Kevin says the key was learning that a tired dog is a happy dog, and mental exercise counts double.",
    image: "https://images.unsplash.com/photo-1553882809-a4f57e59501d?w=800&h=600&fit=crop",
    category: "competition",
    rating: 5,
    date: "2026-05-05",
  },
  {
    id: "s10",
    dogName: "Daisy",
    breed: "Beagle",
    ownerName: "The Martinez Family",
    title: "Daisy Brings the Family Together",
    story: "The Martinez family adopted Daisy during the pandemic, and she quickly became the center of their world — for better and worse. She counter-surfed, howled when left alone, and had selective hearing. After enrolling the whole family in Good Manners Essentials, everyone learned consistent communication. Now 12-year-old Sofia handles Daisy at local 4-H events, and the family trains together every evening. Daisy even earned her CGC with Sofia as handler.",
    image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=800&h=600&fit=crop",
    category: "pet",
    rating: 5,
    date: "2025-12-18",
  },
];

const SEED_BLOG: BlogPost[] = [
  {
    id: "b1",
    title: "Why Fear-Free Training Works Better Than Punishment",
    slug: "why-fear-free-training-works",
    excerpt: "Science shows that positive reinforcement creates faster, more reliable learning. Here's why ditching punishment is the best thing you can do for your dog.",
    content: `For decades, dog training relied on dominance theory and corrections. But modern behavioral science has thoroughly debunked these approaches. Study after study shows that dogs trained with positive reinforcement learn faster, retain behaviors longer, and develop fewer behavioral problems.

## The Science Behind It

When a dog is punished, their brain enters a stress response. Cortisol floods their system, and their ability to learn new things drops dramatically. They may suppress the unwanted behavior, but they haven't actually learned what you want them to do instead.

Positive reinforcement, on the other hand, activates the brain's reward pathways. Dopamine is released, creating a positive association with the behavior and making the dog eager to repeat it. This isn't just theory — it's been demonstrated in peer-reviewed studies across multiple species.

## Real-World Results

In my 15 years of training, I've worked with thousands of dogs. The ones trained with fear-free methods are consistently more confident, more reliable, and more bonded with their owners. They don't just obey — they actively want to work with you.

## What Fear-Free Looks Like

- Rewarding behaviors you want to see more of
- Managing the environment to prevent unwanted behaviors
- Using desensitization and counter-conditioning for fear-based issues
- Never using pain, fear, or intimidation as training tools
- Building trust and communication between dog and handler

The bottom line? Fear-free training isn't just kinder — it's more effective. And your dog will thank you for it.`,
    author: "Dr. Emily Hartwell",
    date: "2026-07-10",
    image: "https://images.unsplash.com/photo-1544568100-847a948585b9?w=800&h=600&fit=crop",
    category: "Training Philosophy",
    tags: ["positive reinforcement", "science", "fear-free"],
    readTime: 5,
  },
  {
    id: "b2",
    title: "5 Signs Your Puppy Needs Socialization Help",
    slug: "5-signs-puppy-needs-socialization",
    excerpt: "The socialization window closes fast. Learn the warning signs that your puppy might be falling behind — and what to do about it.",
    content: `The critical socialization period for puppies is between 3 and 14 weeks of age. During this window, puppies are naturally curious and open to new experiences. After it closes, unfamiliar things become scary by default. Here are five signs your puppy might need socialization support.

## 1. Hiding Behind Your Legs

If your puppy consistently retreats behind you when meeting new people or encountering new situations, they're telling you they feel insecure. This is normal to some degree, but if it's happening frequently, it's time to take action.

## 2. Excessive Barking at Strangers

A puppy who barks at every new person isn't being protective — they're scared. This is an early warning sign that can develop into serious reactivity if not addressed.

## 3. Refusing Treats in New Environments

When a puppy won't eat in a new place, their stress level is too high for learning. This is a clear sign they need more gradual exposure.

## 4. Whale Eyes and Lip Licking

These subtle stress signals often go unnoticed. If your puppy shows the whites of their eyes or licks their lips frequently in new situations, they're communicating discomfort.

## 5. Freezing or Shutting Down

A puppy who goes still and stiff isn't being "good" — they're overwhelmed. This freeze response is a significant stress indicator.

## What to Do

The good news is that with proper, fear-free socialization, most puppies can build confidence quickly. The key is going at your puppy's pace, using lots of treats and positive associations, and never forcing interactions.`,
    author: "Dr. Emily Hartwell",
    date: "2026-06-28",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=600&fit=crop",
    category: "Puppy Training",
    tags: ["puppies", "socialization", "behavior"],
    readTime: 4,
  },
  {
    id: "b3",
    title: "Getting Started in Competition Obedience: A Beginner's Guide",
    slug: "getting-started-competition-obedience",
    excerpt: "Thinking about competing with your dog? Here's everything you need to know to get started in AKC obedience trials.",
    content: `Competition obedience is one of the most rewarding dog sports. There's nothing quite like the feeling of you and your dog working as a precise, joyful team in the ring. If you're thinking about getting started, here's what you need to know.

## What Is Competition Obedience?

AKC obedience trials test your dog's ability to perform specific exercises on command. There are multiple levels, from Novice through Utility, each progressively more challenging. Dogs are scored on precision, attitude, and teamwork.

## The Levels

**Novice (CD):** Heel on and off leash, stand for examination, recall, sit and down stays in a group.

**Open (CDX):** Everything off leash, plus retrieves, jumps, and drop on recall.

**Utility (UD):** Signal exercise, scent discrimination, directed retrieves, moving stand, and directed jumping.

## Getting Started

1. Find a trainer who uses positive methods
2. Start with basic obedience and build precision gradually
3. Attend trials as a spectator before entering
4. Join a local obedience club for support and run-throughs
5. Enter your first trial when your dog is reliably performing all exercises

## The Fear-Free Advantage

Dogs trained with positive reinforcement consistently earn higher scores because they work with enthusiasm and tail wags. Judges notice the difference between a dog working out of joy versus a dog working to avoid corrections.

Remember: the goal isn't just a title — it's the journey of building an incredible partnership with your dog.`,
    author: "Dr. Emily Hartwell",
    date: "2026-06-15",
    image: "https://images.unsplash.com/photo-1558929996-da64ba858215?w=800&h=600&fit=crop",
    category: "Competition",
    tags: ["competition", "obedience", "AKC"],
    readTime: 6,
  },
  {
    id: "b4",
    title: "The Truth About Leash Reactivity",
    slug: "truth-about-leash-reactivity",
    excerpt: "Leash reactivity isn't aggression. Understanding the difference is the first step toward helping your dog.",
    content: `One of the most common issues I see is leash reactivity — dogs who bark, lunge, and act like they want to eat every dog they see on walks. It's embarrassing, stressful, and heartbreaking. But here's what most people don't realize: it's almost never about aggression.

## What's Really Going On

Most leash-reactive dogs are actually frustrated, scared, or a combination of both. The leash prevents them from doing what they'd naturally do — either approach to greet or move away to feel safe. This trapped feeling comes out as explosive behavior.

## The Frustration Reactive Dog

Some dogs love other dogs so much that being restrained by a leash causes a meltdown. They desperately want to say hello, and the barrier of the leash creates intense frustration that looks aggressive but isn't.

## The Fear Reactive Dog

Other dogs are genuinely worried about the approaching dog. In their mind, the best defense is a good offense. By barking and lunging, they're saying "Stay away from me!" — and it usually works, which reinforces the behavior.

## How We Help

Our approach uses counter-conditioning and desensitization:
- We change how the dog feels about the trigger (not just how they behave)
- We work at distances where the dog can still think and learn
- We build confidence and alternative behaviors gradually
- We never force confrontation or flood the dog with triggers

With patience and the right approach, most reactive dogs can learn to walk calmly past their triggers. It won't happen overnight, but it will happen.`,
    author: "Dr. Emily Hartwell",
    date: "2026-05-30",
    image: "https://images.unsplash.com/photo-1534361960057-19889db9621e?w=800&h=600&fit=crop",
    category: "Behavior",
    tags: ["reactivity", "behavior", "leash walking"],
    readTime: 5,
  },
  {
    id: "b5",
    title: "10 Enrichment Ideas to Keep Your Dog's Brain Busy",
    slug: "10-enrichment-ideas-for-dogs",
    excerpt: "A bored dog is a destructive dog. Here are ten creative ways to give your dog mental stimulation at home.",
    content: `Physical exercise is important, but mental exercise is just as critical for your dog's well-being. A 20-minute puzzle can tire your dog out as much as an hour-long walk. Here are ten of my favorite enrichment activities.

## 1. Snuffle Mats
Scatter kibble in a snuffle mat and let your dog forage. This taps into their natural scavenging instincts.

## 2. Frozen Kongs
Stuff a Kong with peanut butter, yogurt, and treats, then freeze it. This can keep most dogs busy for 30+ minutes.

## 3. Muffin Tin Puzzle
Place treats in a muffin tin and cover each cup with a tennis ball. Your dog has to figure out how to remove the balls to get the treats.

## 4. Cardboard Box Destruction
Put treats inside a cardboard box and let your dog tear it apart to find them. Messy but incredibly satisfying for your dog.

## 5. Find It Games
Hide treats around the house and encourage your dog to search. Start easy and increase difficulty as they get better.

## 6. Training Sessions
Short training sessions (5-10 minutes) are fantastic mental exercise. Teach a new trick or practice known behaviors.

## 7. Lick Mats
Spread soft food on a lick mat. The repetitive licking releases calming endorphins.

## 8. DIY Agility
Set up a simple course with household items — jump over a broomstick, weave through chairs, crawl under a blanket tent.

## 9. Shell Game
Put a treat under one of three cups and let your dog find it. This builds problem-solving skills.

## 10. Social Enrichment
Arrange playdates with compatible dogs. Social interaction is one of the richest forms of enrichment.

The key is variety. Rotate through different activities to keep things fresh and exciting for your dog.`,
    author: "Dr. Emily Hartwell",
    date: "2026-05-18",
    image: "https://images.unsplash.com/photo-1535930749574-1399327ce78f?w=800&h=600&fit=crop",
    category: "Enrichment",
    tags: ["enrichment", "mental stimulation", "games"],
    readTime: 4,
  },
  {
    id: "b6",
    title: "Reading Your Dog's Body Language: A Visual Guide",
    slug: "reading-dog-body-language",
    excerpt: "Your dog is always communicating. Learn to read the subtle signals that tell you exactly how they're feeling.",
    content: `Dogs are constantly communicating through body language. Learning to read these signals is one of the most important skills any dog owner can develop. Here's your guide to understanding what your dog is telling you.

## Relaxed and Happy
- Soft, squinty eyes
- Loose, wiggly body
- Tail at medium height, wagging broadly
- Mouth slightly open, tongue may be out
- Ears in natural position

## Stressed or Anxious
- Whale eyes (showing whites)
- Lip licking when no food is present
- Yawning when not tired
- Panting when not hot
- Tucked tail
- Lowered body posture
- Turning head away

## Fearful
- Trembling
- Tail tucked tight against belly
- Ears flattened back
- Crouching or cowering
- Attempting to flee or hide
- May snap if escape isn't possible

## Playful
- Play bow (front end down, rear up)
- Bouncy movements
- Exaggerated, inefficient movements
- Open-mouth "play face"
- Taking turns in play

## Alert and Interested
- Forward-leaning body
- Ears pricked forward
- Closed mouth
- Tail up and still or slowly wagging
- Intense gaze

## Why This Matters

When we can read our dogs' body language, we can:
- Prevent bites by recognizing stress signals early
- Make better socialization decisions
- Know when our dog needs space
- Build trust by respecting their communication

Your dog is always talking to you. The question is whether you're listening.`,
    author: "Dr. Emily Hartwell",
    date: "2026-04-22",
    image: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=800&h=600&fit=crop",
    category: "Education",
    tags: ["body language", "communication", "behavior"],
    readTime: 5,
  },
  {
    id: "b7",
    title: "Preparing Your Dog for Nose Work Competition",
    slug: "preparing-for-nose-work-competition",
    excerpt: "Nose Work is one of the fastest-growing dog sports. Here's how to take your training from the living room to the trial.",
    content: `Nose Work is the great equalizer of dog sports. Any dog, any age, any breed can excel. If you've been enjoying scent games at home, you might be ready to take the next step into competition.

## What is Competition Nose Work?

In AKC Scent Work trials, dogs search for specific target odors (birch, anise, clove, and cypress) hidden in various environments. There are four elements: Container, Interior, Exterior, and Buried.

## Foundation Skills

Before competing, your dog should:
- Show enthusiastic searching behavior
- Clearly indicate the source odor
- Search novel environments confidently
- Work independently without constant handler direction
- Stay at source until rewarded

## Tips for Trial Day

1. **Let your dog work.** Trust their nose — it's better than yours.
2. **Watch for changes of behavior.** Your dog's indication might be subtle.
3. **Stay calm.** Your dog reads your stress.
4. **Practice in new locations.** The more novel environments your dog has searched, the better prepared they'll be.
5. **Have fun.** Nose Work is supposed to be enjoyable for both of you.

The beauty of Nose Work is that every dog is a natural at it. We're not teaching them to use their nose — we're teaching them to tell us what their nose already knows.`,
    author: "Dr. Emily Hartwell",
    date: "2026-04-05",
    image: "https://images.unsplash.com/photo-1477884213360-7e9d7dcc8f9b?w=800&h=600&fit=crop",
    category: "Competition",
    tags: ["nose work", "scent work", "competition"],
    readTime: 5,
  },
  {
    id: "b8",
    title: "Separation Anxiety: It's Not Spite, It's Panic",
    slug: "separation-anxiety-not-spite",
    excerpt: "If your dog destroys things when you leave, they're not getting revenge. They're having a panic attack. Here's how to help.",
    content: `Coming home to a destroyed crate, chewed door frames, or complaints from neighbors about nonstop barking is incredibly frustrating. But understanding what's really happening is the first step toward helping.

## What Separation Anxiety Really Is

Separation anxiety is a genuine panic disorder. When affected dogs are left alone, they experience the canine equivalent of a panic attack. Their cortisol levels spike, their heart rate increases, and they feel genuine terror.

Signs include:
- Destruction focused on exit points (doors, windows)
- Vocalization that starts within minutes of departure
- Pacing, panting, drooling
- House soiling despite being house trained
- Refusing to eat when alone
- Self-harm (broken teeth, torn nails from escape attempts)

## What Doesn't Work

- Punishment (makes the panic worse)
- Getting a second dog (they're bonded to you, not dogs in general)
- Crating without training (can cause injury)
- "Just letting them cry it out" (this is flooding, not training)

## What Does Work

**Systematic desensitization** is the gold standard:
1. Start with absences so short your dog doesn't react
2. Gradually increase duration at your dog's pace
3. Use technology (cameras) to monitor stress levels
4. Build independence skills throughout the day
5. Consider consulting with a veterinary behaviorist about medication to support training

This isn't a quick fix — it requires patience and consistency. But dogs can absolutely learn to feel safe alone.`,
    author: "Dr. Emily Hartwell",
    date: "2026-03-20",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&h=600&fit=crop",
    category: "Behavior",
    tags: ["separation anxiety", "behavior", "fear"],
    readTime: 6,
  },
  {
    id: "b9",
    title: "Why Every Dog Should Learn 'Place'",
    slug: "why-every-dog-should-learn-place",
    excerpt: "The 'place' command is the Swiss Army knife of dog training. Here's why it should be in every dog's repertoire.",
    content: `If I could only teach one behavior to every dog, it would be "place" — going to a designated spot and settling there calmly. It's incredibly versatile and solves so many common problems.

## What Is "Place"?

"Place" means go to your designated spot (a bed, mat, or towel) and relax there until released. It's not a rigid "stay" — your dog can shift positions, but they remain on their spot.

## Why It's So Useful

**Dinner time:** Instead of begging at the table, your dog relaxes on their place.

**Visitors arrive:** Your dog goes to place instead of jumping on guests.

**At the vet:** A portable mat gives your dog a familiar, safe spot anywhere.

**Working from home:** Your dog settles on place beside your desk instead of demanding attention.

**At cafés and restaurants:** A dog who can settle on a mat is welcome everywhere.

## How to Teach It

1. Lure your dog onto a mat with a treat
2. Mark and reward for all four paws on the mat
3. Gradually increase duration on the mat
4. Add the verbal cue "place"
5. Practice with increasing distractions
6. Build up to relaxed settling (not just standing on the mat)

The key is building duration gradually and rewarding calm behavior. Most dogs can learn a solid "place" in just a few weeks of consistent practice.

## The Secret Ingredient

The magic happens when your dog chooses to go to their place on their own, without being asked. That's when you know the behavior is truly trained — your dog has learned that their mat is a wonderful, rewarding place to be.`,
    author: "Dr. Emily Hartwell",
    date: "2026-03-08",
    image: "https://images.unsplash.com/photo-1546421845-6471bdcf3edf?w=800&h=600&fit=crop",
    category: "Training Tips",
    tags: ["training", "place command", "calm behavior"],
    readTime: 4,
  },
  {
    id: "b10",
    title: "Choosing the Right Class for Your Dog",
    slug: "choosing-right-class-for-your-dog",
    excerpt: "With so many training options available, how do you pick the perfect class? Here's a guide to matching your dog's needs with the right program.",
    content: `Picking the right training class can feel overwhelming. Group or private? What level? What style? Here's how to navigate the options and find the perfect fit for you and your dog.

## Consider Your Goals

**Life skills:** If you want a well-mannered family dog, start with Good Manners Essentials or Puppy Foundations.

**Behavior concerns:** For specific issues like reactivity, anxiety, or aggression, private sessions or specialty workshops are the best start.

**Competition:** If you're interested in competing, choose a class specific to your sport of interest (obedience, rally, nose work).

**Fun and bonding:** Trick training and nose work are excellent for building your relationship.

## Consider Your Dog

**Age:** Puppies under 16 weeks should be in a puppy-specific class with appropriate socialization.

**Temperament:** Shy or reactive dogs often do better starting with private sessions before joining group classes.

**Energy level:** High-energy dogs thrive in sports like rally and nose work that give them a job.

**Experience:** Dogs new to training should start at the beginner level, even if you think they know basics.

## Red Flags in a Training Class

- The trainer uses choke chains, prong collars, or shock collars
- Dogs seem stressed, tucked, or shut down
- The trainer talks about "dominance" or being "the alpha"
- Physical corrections are used
- You're not allowed to observe a class before enrolling

## Green Flags

- Treats and toys are the primary motivators
- Dogs look happy and engaged
- The trainer explains the science behind the methods
- Class sizes are limited
- The trainer has professional certifications

The right class should feel good for both you and your dog. Trust your instincts — if something feels off, it probably is.`,
    author: "Dr. Emily Hartwell",
    date: "2026-02-25",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=600&fit=crop",
    category: "Getting Started",
    tags: ["classes", "choosing a trainer", "getting started"],
    readTime: 5,
  },
];

const SEED_BOOKINGS: Booking[] = [
  { id: "bk1", classId: "c1", className: "Puppy Foundations", clientName: "Jennifer Walsh", clientEmail: "jennifer.walsh@email.com", clientPhone: "(555) 234-5678", dogName: "Mochi", dogBreed: "Shiba Inu", date: "2026-07-26", time: "9:00 AM", status: "confirmed", notes: "First-time puppy owner" },
  { id: "bk2", classId: "c2", className: "Good Manners Essentials", clientName: "Robert Chen", clientEmail: "robert.chen@email.com", clientPhone: "(555) 345-6789", dogName: "Bear", dogBreed: "Bernese Mountain Dog", date: "2026-07-22", time: "6:00 PM", status: "confirmed", notes: "Pulls heavily on leash" },
  { id: "bk3", classId: "c3", className: "Reactive Dog Workshop", clientName: "Lisa Patel", clientEmail: "lisa.patel@email.com", clientPhone: "(555) 456-7890", dogName: "Scout", dogBreed: "Pit Bull Mix", date: "2026-07-23", time: "10:00 AM", status: "pending", notes: "Dog-reactive, fine with people" },
  { id: "bk4", classId: "c4", className: "Competition Obedience Novice", clientName: "Mark Davidson", clientEmail: "mark.davidson@email.com", clientPhone: "(555) 567-8901", dogName: "Finn", dogBreed: "Standard Poodle", date: "2026-07-21", time: "7:00 PM", status: "confirmed", notes: "Has basic obedience, first competition class" },
  { id: "bk5", classId: "c6", className: "Trick Training Fun", clientName: "Sarah Kim", clientEmail: "sarah.kim@email.com", clientPhone: "(555) 678-9012", dogName: "Noodle", dogBreed: "Dachshund", date: "2026-07-25", time: "5:30 PM", status: "confirmed", notes: "Already knows sit, down, shake" },
  { id: "bk6", classId: "c7", className: "Canine Good Citizen Prep", clientName: "Tom Hernandez", clientEmail: "tom.hernandez@email.com", clientPhone: "(555) 789-0123", dogName: "Rosie", dogBreed: "Goldendoodle", date: "2026-07-26", time: "11:00 AM", status: "pending", notes: "Wants therapy dog certification eventually" },
  { id: "bk7", classId: "c9", className: "Private Training Session", clientName: "Angela Foster", clientEmail: "angela.foster@email.com", clientPhone: "(555) 890-1234", dogName: "Zeus", dogBreed: "Great Dane", date: "2026-07-24", time: "2:00 PM", status: "confirmed", notes: "Door bolting and jumping on guests" },
  { id: "bk8", classId: "c8", className: "Nose Work Intro", clientName: "David Song", clientEmail: "david.song@email.com", clientPhone: "(555) 901-2345", dogName: "Maple", dogBreed: "English Springer Spaniel", date: "2026-07-27", time: "10:00 AM", status: "confirmed", notes: "High-drive hunting breed" },
  { id: "bk9", classId: "c10", className: "Rally Obedience", clientName: "Karen Wright", clientEmail: "karen.wright@email.com", clientPhone: "(555) 012-3456", dogName: "Ivy", dogBreed: "Shetland Sheepdog", date: "2026-07-24", time: "7:00 PM", status: "cancelled", notes: "Schedule conflict, wants to rebook" },
  { id: "bk10", classId: "c5", className: "Competition Obedience Open", clientName: "Brian Torres", clientEmail: "brian.torres@email.com", clientPhone: "(555) 123-4567", dogName: "Rex", dogBreed: "German Shepherd", date: "2026-07-23", time: "7:00 PM", status: "confirmed", notes: "Has CD title, working toward CDX" },
];

const SEED_PAYMENTS: Payment[] = [
  { id: "p1", bookingId: "bk1", clientName: "Jennifer Walsh", className: "Puppy Foundations", amount: 195, date: "2026-07-15", method: "credit_card", status: "completed", last4: "4242" },
  { id: "p2", bookingId: "bk2", clientName: "Robert Chen", className: "Good Manners Essentials", amount: 275, date: "2026-07-14", method: "credit_card", status: "completed", last4: "1234" },
  { id: "p3", bookingId: "bk3", clientName: "Lisa Patel", className: "Reactive Dog Workshop", amount: 325, date: "2026-07-16", method: "paypal", status: "pending" },
  { id: "p4", bookingId: "bk4", clientName: "Mark Davidson", className: "Competition Obedience Novice", amount: 395, date: "2026-07-12", method: "credit_card", status: "completed", last4: "5678" },
  { id: "p5", bookingId: "bk5", clientName: "Sarah Kim", className: "Trick Training Fun", amount: 175, date: "2026-07-18", method: "credit_card", status: "completed", last4: "9012" },
  { id: "p6", bookingId: "bk6", clientName: "Tom Hernandez", className: "Canine Good Citizen Prep", amount: 225, date: "2026-07-17", method: "paypal", status: "pending" },
  { id: "p7", bookingId: "bk7", clientName: "Angela Foster", className: "Private Training Session", amount: 125, date: "2026-07-19", method: "credit_card", status: "completed", last4: "3456" },
  { id: "p8", bookingId: "bk8", clientName: "David Song", className: "Nose Work Intro", amount: 195, date: "2026-07-20", method: "cash", status: "completed" },
  { id: "p9", bookingId: "bk9", clientName: "Karen Wright", className: "Rally Obedience", amount: 295, date: "2026-07-13", method: "credit_card", status: "refunded", last4: "7890" },
  { id: "p10", bookingId: "bk10", clientName: "Brian Torres", className: "Competition Obedience Open", amount: 475, date: "2026-07-11", method: "credit_card", status: "completed", last4: "2468" },
];

const SEED_TESTIMONIALS: Testimonial[] = [
  { id: "t1", name: "Sarah Mitchell", text: "Dr. Hartwell completely transformed Luna's life. We went from dreading walks to looking forward to them every day. The fear-free approach made all the difference.", rating: 5, dogName: "Luna", image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=200&h=200&fit=crop" },
  { id: "t2", name: "James Park", text: "Cooper's competition career is a direct result of the incredible training we received. The positive methods produce happy, precise performances every time.", rating: 5, dogName: "Cooper", image: "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=200&h=200&fit=crop" },
  { id: "t3", name: "Marcus Thompson", text: "From shelter dog to therapy dog — that's Bella's story thanks to Pawsitive Training. The patience and expertise here are unmatched.", rating: 5, dogName: "Bella", image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&h=200&fit=crop" },
  { id: "t4", name: "Rachel Kim", text: "Atlas went from a wild puppy to a Utility Dog. The step-by-step approach made even the most complex exercises feel achievable.", rating: 5, dogName: "Atlas", image: "https://images.unsplash.com/photo-1503256207526-0d5d80fa2f47?w=200&h=200&fit=crop" },
  { id: "t5", name: "Amy Richardson", text: "Biscuit's confidence has skyrocketed. The trick training class is so much fun, and it's amazing how much he learns through play.", rating: 5, dogName: "Biscuit", image: "https://images.unsplash.com/photo-1612536057832-2ff7ead58194?w=200&h=200&fit=crop" },
  { id: "t6", name: "Tanya Brooks", text: "Duke is living proof that positive training works for every breed. We're so proud of our gentle giant and his CGC certification.", rating: 5, dogName: "Duke", image: "https://images.unsplash.com/photo-1567752881298-894bb81f9379?w=200&h=200&fit=crop" },
];

// ─── API Functions ────────────────────────────────────────────────────

// Classes
export async function getClasses(): Promise<DogClass[]> {
  await delay();
  return load("pawsitive_classes", SEED_CLASSES);
}

export async function getClassBySlug(slug: string): Promise<DogClass | undefined> {
  await delay();
  const classes = load("pawsitive_classes", SEED_CLASSES);
  return classes.find((c) => c.slug === slug);
}

export async function getClassById(id: string): Promise<DogClass | undefined> {
  await delay();
  const classes = load("pawsitive_classes", SEED_CLASSES);
  return classes.find((c) => c.id === id);
}

// Success Stories
export async function getSuccessStories(): Promise<SuccessStory[]> {
  await delay();
  return load("pawsitive_stories", SEED_STORIES);
}

export async function getSuccessStoryById(id: string): Promise<SuccessStory | undefined> {
  await delay();
  const stories = load("pawsitive_stories", SEED_STORIES);
  return stories.find((s) => s.id === id);
}

// Blog
export async function getBlogPosts(): Promise<BlogPost[]> {
  await delay();
  return load("pawsitive_blog", SEED_BLOG);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  await delay();
  const posts = load("pawsitive_blog", SEED_BLOG);
  return posts.find((p) => p.slug === slug);
}

export async function createBlogPost(post: Omit<BlogPost, "id">): Promise<BlogPost> {
  await delay();
  const posts = load("pawsitive_blog", SEED_BLOG);
  const newPost: BlogPost = { ...post, id: `b${Date.now()}` };
  posts.unshift(newPost);
  store("pawsitive_blog", posts);
  return newPost;
}

export async function updateBlogPost(id: string, data: Partial<BlogPost>): Promise<BlogPost> {
  await delay();
  const posts = load("pawsitive_blog", SEED_BLOG);
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error("Blog post not found");
  posts[idx] = { ...posts[idx], ...data };
  store("pawsitive_blog", posts);
  return posts[idx];
}

export async function deleteBlogPost(id: string): Promise<void> {
  await delay();
  const posts = load("pawsitive_blog", SEED_BLOG);
  store("pawsitive_blog", posts.filter((p) => p.id !== id));
}

// Bookings
export async function getBookings(): Promise<Booking[]> {
  await delay();
  return load("pawsitive_bookings", SEED_BOOKINGS);
}

export async function createBooking(booking: Omit<Booking, "id">): Promise<Booking> {
  await delay();
  const bookings = load("pawsitive_bookings", SEED_BOOKINGS);
  const newBooking: Booking = { ...booking, id: `bk${Date.now()}` };
  bookings.push(newBooking);
  store("pawsitive_bookings", bookings);
  return newBooking;
}

export async function updateBooking(id: string, data: Partial<Booking>): Promise<Booking> {
  await delay();
  const bookings = load("pawsitive_bookings", SEED_BOOKINGS);
  const idx = bookings.findIndex((b) => b.id === id);
  if (idx === -1) throw new Error("Booking not found");
  bookings[idx] = { ...bookings[idx], ...data };
  store("pawsitive_bookings", bookings);
  return bookings[idx];
}

export async function deleteBooking(id: string): Promise<void> {
  await delay();
  const bookings = load("pawsitive_bookings", SEED_BOOKINGS);
  store("pawsitive_bookings", bookings.filter((b) => b.id !== id));
}

// Payments
export async function getPayments(): Promise<Payment[]> {
  await delay();
  return load("pawsitive_payments", SEED_PAYMENTS);
}

export async function createPayment(payment: Omit<Payment, "id">): Promise<Payment> {
  await delay();
  const payments = load("pawsitive_payments", SEED_PAYMENTS);
  const newPayment: Payment = { ...payment, id: `p${Date.now()}` };
  payments.push(newPayment);
  store("pawsitive_payments", payments);
  return newPayment;
}

// Testimonials
export async function getTestimonials(): Promise<Testimonial[]> {
  await delay();
  return load("pawsitive_testimonials", SEED_TESTIMONIALS);
}

// Dashboard stats
export async function getDashboardStats(): Promise<{
  totalClients: number;
  activeBookings: number;
  revenue: number;
  classesThisWeek: number;
}> {
  await delay();
  const bookings = load("pawsitive_bookings", SEED_BOOKINGS);
  const payments = load("pawsitive_payments", SEED_PAYMENTS);
  return {
    totalClients: new Set(bookings.map((b) => b.clientEmail)).size,
    activeBookings: bookings.filter((b) => b.status !== "cancelled").length,
    revenue: payments.filter((p) => p.status === "completed").reduce((sum, p) => sum + p.amount, 0),
    classesThisWeek: 12,
  };
}

// Auth (mock)
export async function login(email: string, password: string): Promise<{ success: boolean; user?: { name: string; email: string; role: string } }> {
  await delay();
  if (email === "admin@pawsitive.com" && password === "admin123") {
    const user = { name: "Dr. Emily Hartwell", email, role: "admin" };
    localStorage.setItem("pawsitive_user", JSON.stringify(user));
    return { success: true, user };
  }
  return { success: false };
}

export async function logout(): Promise<void> {
  await delay();
  localStorage.removeItem("pawsitive_user");
}

export function getCurrentUser(): { name: string; email: string; role: string } | null {
  const raw = localStorage.getItem("pawsitive_user");
  return raw ? JSON.parse(raw) : null;
}
