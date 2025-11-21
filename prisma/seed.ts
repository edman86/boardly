import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt'; // Тебе нужно будет установить: npm i bcrypt @types/bcrypt

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seeding...');

  // 1. Создаем (или обновляем) Игры-справочники
  // Используем upsert, чтобы скрипт можно было запускать много раз без ошибок
  const dnd = await prisma.game.upsert({
    where: { id: 1 },
    update: {},
    create: {
      title: 'Dungeons & Dragons (5e)',
      description:
        'Классическая ролевая система. Фэнтези, приключения и кубики d20.',
      genre: 'RPG',
      imageUrl:
        'https://images.unsplash.com/photo-1610888301841-bc724ee07134?q=80&w=2831&auto=format&fit=crop',
    },
  });

  const monopoly = await prisma.game.upsert({
    where: { id: 2 },
    update: {},
    create: {
      title: 'Monopoly',
      description: 'Экономическая стратегия. Разрушает дружбу с 1935 года.',
      genre: 'Strategy',
      imageUrl:
        'https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?q=80&w=2525&auto=format&fit=crop',
    },
  });

  // 2. Хешируем тестовый пароль
  const passwordHash = await bcrypt.hash('secret123', 10);

  // 3. Создаем пользователей
  const admin = await prisma.user.upsert({
    where: { email: 'admin@boardly.com' },
    update: {},
    create: {
      email: 'admin@boardly.com',
      password: passwordHash,
      firstName: 'Admin',
      displayName: 'DungeonMaster',
      role: Role.ADMIN,
    },
  });

  const player = await prisma.user.upsert({
    where: { email: 'player@boardly.com' },
    update: {},
    create: {
      email: 'player@boardly.com',
      password: passwordHash,
      firstName: 'Alex',
      lastName: 'Player',
      displayName: 'BoardGamer99',
      role: Role.PLAYER,
    },
  });

  console.log({ dnd, monopoly, admin, player });
  console.log('✅ Seeding completed.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
