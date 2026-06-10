/**
 * FittPro Health Club - Core CMS LocalStorage Database Manager
 * Handles local database initialization, seeding, retrievals, and updates.
 */

const FITTPRO_DB_DEFAULT = {
  seo: {
    title: "FittPro Health Club | Transform Your Body. Transform Your Life. | Gym in Bettiah, Bihar",
    description: "FittPro Health Club is Bettiah's premier fitness center. High-end weight training, personal coaching, CrossFit, cardio, Zumba, kickboxing and certified trainers. Transform your life today!",
    keywords: "FittPro Health Club, Gym in Bettiah, Best Gym in Bettiah, Fitness Center Bettiah, CrossFit Bettiah, Personal Trainer Bettiah, Weight Training Bettiah, Fitness Club Bihar, Gym Membership Bettiah, Health Club Bettiah"
  },
  contact: {
    address: "3rd Floor, Above City Life Mall, Supriya Cinema Road, Bettiah, Bihar 845438",
    phone: "+91 8271208724",
    whatsapp: "+91 8271208724",
    instagram: "https://www.instagram.com/fittpro_healthclub/",
    hours_week: "Mon - Sat: 05:00 AM - 10:00 PM",
    hours_sun: "Sun: 06:00 AM - 12:00 PM (Noon)"
  },
  plans: [
    {
      id: "basic",
      name: "Basic Membership",
      price: "1,500",
      period: "Month",
      isFeatured: false,
      features: [
        { text: "Gym Access (Off-peak)", included: true },
        { text: "Trainer Floor Support", included: true },
        { text: "Locker Room Access", included: true },
        { text: "Group Fitness Classes", included: false },
        { text: "Customized Diet Charts", included: false },
        { text: "Personal Coach Assignee", included: false }
      ]
    },
    {
      id: "premium",
      name: "Premium Membership",
      price: "3,500",
      period: "Month",
      isFeatured: true,
      features: [
        { text: "24/7 Unlimited Gym Access", included: true },
        { text: "Dedicated Floor Support", included: true },
        { text: "Hygienic Locker & Shower", included: true },
        { text: "Access to Group Classes", included: true },
        { text: "Monthly Customized Diet Guide", included: true },
        { text: "1 Session/Wk Personal Coaching", included: true }
      ]
    },
    {
      id: "standard",
      name: "Standard Membership",
      price: "2,500",
      period: "Month",
      isFeatured: false,
      features: [
        { text: "Unlimited Gym Access", included: true },
        { text: "Floor Trainer Support", included: true },
        { text: "Locker Room Access", included: true },
        { text: "Access to Group Classes", included: true },
        { text: "Customized Diet Charts", included: true },
        { text: "Personal Coach Assignee", included: false }
      ]
    }
  ],
  testimonials: [
    {
      id: 1,
      name: "Amit Kumar",
      rating: 5,
      member_time: "Member for 1 Year",
      text: "Amazing facility, top equipment and great environment. Simply the best place to workout in Bettiah!"
    },
    {
      id: 2,
      name: "Priya Sharma",
      rating: 5,
      member_time: "Member for 8 Months",
      text: "Such a family vibe as soon as you walk in the doors. The certified trainers are super supportive and down to earth."
    },
    {
      id: 3,
      name: "Vicky Prasad",
      rating: 5,
      member_time: "Member for 6 Months",
      text: "Best health club in our town with well trained coaches, modern machines, and excellent hygiene standards."
    },
    {
      id: 4,
      name: "Rohan Verma",
      rating: 4.5,
      member_time: "Member for 1.5 Years",
      text: "The CrossFit turf area and air conditioning are fantastic. Pricing is totally justified by the premium quality they provide."
    }
  ],
  trainers: [
    {
      id: 1,
      name: "Coach Rahul",
      role: "Head Strength Coach",
      image: "assets/images/member-pose.jpg",
      bio: "10+ years of bodybuilding experience. Specialized in fat loss, muscle building, and contest prep."
    },
    {
      id: 2,
      name: "Coach Manish",
      role: "CrossFit Specialist",
      image: "assets/images/member-collage.jpg",
      bio: "Certified functional fitness trainer. Expert in high-intensity workouts and endurance coaching."
    },
    {
      id: 3,
      name: "Coach Shweta",
      role: "Yoga & Zumba Instructor",
      image: "assets/images/strength-zone-vertical.png",
      bio: "Specializes in flexibility, core strength, aerobic dancing, and weight loss guidance."
    }
  ],
  videos: [
    {
      id: 1,
      title: "Active CrossFit Box Jumps Challenge",
      member: "Priya Sharma",
      category: "CrossFit Sessions",
      url: "https://assets.mixkit.co/videos/preview/mixkit-woman-doing-box-jumps-at-the-gym-34327-large.mp4",
      poster: "assets/images/gym-floor-active.png",
      views: 142,
      date: "2026-06-05"
    },
    {
      id: 2,
      title: "Heavy Dumbbell Row Form Tutorial",
      member: "Amit Kumar",
      category: "Workout Tutorials",
      url: "https://assets.mixkit.co/videos/preview/mixkit-man-holding-dumbbells-in-a-gym-34326-large.mp4",
      poster: "assets/images/strength-zone-vertical.png",
      views: 198,
      date: "2026-05-28"
    },
    {
      id: 3,
      title: "Full Gym Layout Walkthrough Tour",
      member: "FittPro Team",
      category: "Gym Events",
      url: "https://assets.mixkit.co/videos/preview/mixkit-sports-equipment-in-a-gym-34328-large.mp4",
      poster: "assets/images/gym-floor.png",
      views: 345,
      date: "2026-06-09"
    }
  ],
  blog_posts: [
    {
      id: 1,
      title: "The Ultimate Guide to Muscle Hypertrophy",
      category: "Muscle Building",
      excerpt: "Unlock the science of bodybuilding. Learn about mechanical tension, muscle damage, and how to structure your splits.",
      content: "<p>Building muscle is a combination of mechanical tension, metabolic stress, and muscle damage. In this article, we explain how to optimize your repetitions, sets, and recovery splits to trigger hypertrophy. We recommend focusing on compound lifts such as squats, deadlifts, and bench presses, complemented by targeted selectorized machine movements.</p><p>To build muscle effectively, make sure you are in a slight caloric surplus, consuming roughly 1.6 to 2.2 grams of protein per kilogram of body weight. Consistency is key - stick to a progressive overload plan and track your weights regularly at FittPro Health Club!</p>",
      author: "Coach Rahul",
      date: "2026-06-08",
      image: "assets/images/member-pose.jpg"
    },
    {
      id: 2,
      title: "5 Common Nutrition Mistakes Stopping Fat Loss",
      category: "Nutrition",
      excerpt: "Are you working out hard but not losing weight? You might be making these subtle nutrition mistakes in your daily meals.",
      content: "<p>Many gym-goers struggle to shed fat despite intensive cardio sessions. The reason is usually hidden in their diet. Common mistakes include ignoring liquid calories, underestimating cooking oil fats, not eating enough protein, and overestimating calorie burns from cardio.</p><p>To fix this, track your foods, focus on whole-food nutrient density, and build a slight daily caloric deficit. Speak with our certified coaches at FittPro to receive a customized diet blueprint that matches your height, weight, and active metabolic output.</p>",
      author: "Coach Shweta",
      date: "2026-06-03",
      image: "assets/images/treadmills.jpg"
    },
    {
      id: 3,
      title: "CrossFit vs Traditional Weight Training",
      category: "CrossFit",
      excerpt: "Which style of training is right for your fitness goals? We break down the differences, pros, and cons of each method.",
      content: "<p>Whether you choose CrossFit or bodybuilding style weight training depends entirely on your targets. Bodybuilding isolates muscle groups to sculpt hypertrophy and balanced proportions. CrossFit focuses on high-rpm functional fitness, combining powerlifting, gymnastics, and high-intensity cardiovascular sets.</p><p>At FittPro, we provide dedicated zones for both! Our main gym floor is equipped with Being Strong selectorized racks for bodybuilding, while our CrossFit turf zone has tractor tires, kettlebells, and functional rigs to test your athletic conditioning.</p>",
      author: "Coach Manish",
      date: "2026-05-18",
      image: "assets/images/member-collage.jpg"
    }
  ]
};

class CMS {
  constructor() {
    this.key = 'fittpro_club_db';
    this.init();
  }

  // Initialize and seed database if empty
  init() {
    if (!localStorage.getItem(this.key)) {
      this.save(FITTPRO_DB_DEFAULT);
      console.log("FittPro Local Database seeded successfully!");
    }
  }

  // Save full db
  save(data) {
    localStorage.setItem(this.key, JSON.stringify(data));
  }

  // Get entire database
  getAll() {
    const db = localStorage.getItem(this.key);
    return db ? JSON.parse(db) : FITTPRO_DB_DEFAULT;
  }

  // Get specific key
  get(key) {
    const db = this.getAll();
    return db[key];
  }

  // Set specific key and save
  set(key, val) {
    const db = this.getAll();
    db[key] = val;
    this.save(db);
  }

  // Reset database to defaults
  reset() {
    localStorage.removeItem(this.key);
    this.init();
    console.log("Database reset to defaults.");
  }
}

// Instantiate globally
window.cms = new CMS();
