import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Create free activities
  const freeActivities = await Promise.all([
    prisma.activity.upsert({
      where: { id: 'activity-1' },
      update: {},
      create: {
        id: 'activity-1',
        title: 'Memory Match',
        description: 'Improve working memory with fun matching games',
        ageRange: '2-4',
        category: 'memory',
        isPremium: false,
        content: {
          type: 'matching',
          difficulty: 'easy',
          cards: 8
        }
      }
    }),
    prisma.activity.upsert({
      where: { id: 'activity-2' },
      update: {},
      create: {
        id: 'activity-2',
        title: 'Shape Sorter',
        description: 'Develop spatial awareness and problem solving',
        ageRange: '3-5',
        category: 'problem-solving',
        isPremium: false,
        content: {
          type: 'sorting',
          shapes: ['circle', 'square', 'triangle']
        }
      }
    }),
    prisma.activity.upsert({
      where: { id: 'activity-3' },
      update: {},
      create: {
        id: 'activity-3',
        title: 'Color Explorer',
        description: 'Learn colors and patterns through interactive play',
        ageRange: '2-3',
        category: 'colors',
        isPremium: false,
        content: {
          type: 'coloring',
          colors: ['red', 'blue', 'green', 'yellow']
        }
      }
    }),
    prisma.activity.upsert({
      where: { id: 'activity-4' },
      update: {},
      create: {
        id: 'activity-4',
        title: 'Number Adventure',
        description: 'Build early math skills with engaging activities',
        ageRange: '4-6',
        category: 'math',
        isPremium: false,
        content: {
          type: 'counting',
          numbers: [1, 2, 3, 4, 5]
        }
      }
    })
  ]);

  // Create premium activities
  const premiumActivities = await Promise.all([
    prisma.activity.upsert({
      where: { id: 'activity-5' },
      update: {},
      create: {
        id: 'activity-5',
        title: 'Pattern Master',
        description: 'Advanced pattern recognition challenges',
        ageRange: '4-6',
        category: 'pattern-recognition',
        isPremium: true,
        content: {
          type: 'patterns',
          difficulty: 'medium'
        }
      }
    }),
    prisma.activity.upsert({
      where: { id: 'activity-6' },
      update: {},
      create: {
        id: 'activity-6',
        title: 'Word Builder',
        description: 'Early reading and phonics practice',
        ageRange: '5-7',
        category: 'literacy',
        isPremium: true,
        content: {
          type: 'phonics',
          letters: ['a', 'b', 'c', 'd']
        }
      }
    })
  ]);

  // Create lead magnet
  const leadMagnet = await prisma.leadMagnet.upsert({
    where: { id: 'leadmagnet-1' },
    update: {},
    create: {
      id: 'leadmagnet-1',
      title: 'Age Milestone Checklist',
      fileName: 'age-milestone-checklist.pdf',
      s3Key: 'checklists/age-milestone-checklist.pdf'
    }
  });

  console.log('Seed completed successfully');
  console.log('Free activities created:', freeActivities.length);
  console.log('Premium activities created:', premiumActivities.length);
  console.log('Lead magnet created:', leadMagnet.title);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });