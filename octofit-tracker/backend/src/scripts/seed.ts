import mongoose from 'mongoose';
import User from '../models/User.js';
import Team from '../models/Team.js';
import Workout from '../models/Workout.js';
import Activity from '../models/Activity.js';
import LeaderboardEntry from '../models/LeaderboardEntry.js';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    console.log('Seed the octofit_db database with test data');
    await mongoose.connect(connectionString);
    console.log('Connected to octofit_db');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Workout.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
    ]);

    const users = await User.create([
      { name: 'Ava Morgan', email: 'ava.morgan@example.com', role: 'athlete', bio: 'Trail runner and morning yoga enthusiast.' },
      { name: 'Noah Patel', email: 'noah.patel@example.com', role: 'athlete', bio: 'Cyclist chasing personal bests on every ride.' },
      { name: 'Mia Chen', email: 'mia.chen@example.com', role: 'coach', bio: 'Strength coach focused on mobility and functional fitness.' },
      { name: 'Liam Davis', email: 'liam.davis@example.com', role: 'admin', bio: 'OctoFit operations lead ensuring team success.' },
    ]);

    const workouts = await Workout.create([
      {
        title: 'Sunrise Strength Circuit',
        description: 'A full-body strength session to kick off the day.',
        difficulty: 'Intermediate',
        durationMinutes: 40,
        category: 'Strength',
        exercises: [
          { name: 'Goblet squats', sets: '4 x 10' },
          { name: 'Push-ups', sets: '3 x 12' },
          { name: 'Dumbbell rows', sets: '3 x 10 each side' },
        ],
      },
      {
        title: 'Endurance Ride',
        description: 'A steady 45-minute cycling workout for aerobic stamina.',
        difficulty: 'Beginner',
        durationMinutes: 45,
        category: 'Cardio',
        exercises: [
          { name: 'Warm-up cycle', sets: '10 minutes' },
          { name: 'Steady ride', sets: '30 minutes' },
          { name: 'Cool down', sets: '5 minutes' },
        ],
      },
      {
        title: 'Core Stability Flow',
        description: 'Build core strength with controlled movements and balance drills.',
        difficulty: 'Intermediate',
        durationMinutes: 30,
        category: 'Mobility',
        exercises: [
          { name: 'Plank holds', sets: '3 x 45s' },
          { name: 'Dead bug', sets: '3 x 12' },
          { name: 'Bird dog', sets: '3 x 10' },
        ],
      },
      {
        title: 'HIIT Burner',
        description: 'A high-intensity interval session designed to boost metabolism.',
        difficulty: 'Advanced',
        durationMinutes: 25,
        category: 'HIIT',
        exercises: [
          { name: 'Jump squats', sets: '5 x 30s' },
          { name: 'Mountain climbers', sets: '5 x 30s' },
          { name: 'Burpees', sets: '4 x 12' },
        ],
      },
      {
        title: 'Recovery Stretch Sequence',
        description: 'Gentle stretching and mobility to recover after a hard workout.',
        difficulty: 'Beginner',
        durationMinutes: 20,
        category: 'Recovery',
        exercises: [
          { name: 'Hamstring stretch', sets: '2 x 60s' },
          { name: 'Hip opener', sets: '2 x 60s' },
          { name: 'Child pose', sets: '2 x 90s' },
        ],
      },
    ]);

    const teams = await Team.create([
      { name: 'Coastal Pacers', description: 'A group focused on distance running goals.', members: [users[0]._id, users[1]._id] },
      { name: 'Strength Syndicate', description: 'Join together for strength and mobility progress.', members: [users[2]._id] },
    ]);

    const activities = await Activity.create([
      {
        user: users[0]._id,
        workout: workouts[0]._id,
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        durationMinutes: 40,
        caloriesBurned: 340,
        distanceKm: 0,
        notes: 'Felt strong and maintained good form throughout.',
      },
      {
        user: users[1]._id,
        workout: workouts[1]._id,
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        durationMinutes: 45,
        caloriesBurned: 420,
        distanceKm: 18,
        notes: 'Great pace with consistent heart rate.',
      },
      {
        user: users[0]._id,
        workout: workouts[2]._id,
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        durationMinutes: 30,
        caloriesBurned: 150,
        distanceKm: 0,
        notes: 'Helped reduce lower back tension.',
      },
      {
        user: users[1]._id,
        workout: workouts[3]._id,
        date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        durationMinutes: 25,
        caloriesBurned: 320,
        distanceKm: 0,
        notes: 'Challenging intervals, great effort.',
      },
      {
        user: users[0]._id,
        workout: workouts[4]._id,
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        durationMinutes: 20,
        caloriesBurned: 90,
        distanceKm: 0,
        notes: 'Perfect cooldown after the weekend long run.',
      },
    ]);

    await LeaderboardEntry.create([
      { user: users[0]._id, points: 1200, rank: 1, totalWorkouts: 18, monthlyPoints: 420 },
      { user: users[1]._id, points: 1050, rank: 2, totalWorkouts: 15, monthlyPoints: 370 },
      { user: users[2]._id, points: 830, rank: 3, totalWorkouts: 12, monthlyPoints: 290 },
      { user: users[3]._id, points: 640, rank: 4, totalWorkouts: 8, monthlyPoints: 170 },
    ]);

    console.log('Database seeding complete');
    console.log(`Created ${users.length} users, ${teams.length} teams, ${workouts.length} workouts, and ${activities.length} activities.`);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
