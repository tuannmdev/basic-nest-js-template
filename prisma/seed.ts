import { PrismaClient, TaskStatus, Priority } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing data
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();

  // Create users
  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'john.doe@example.com',
        name: 'John Doe',
      },
    }),
    prisma.user.create({
      data: {
        email: 'jane.smith@example.com',
        name: 'Jane Smith',
      },
    }),
    prisma.user.create({
      data: {
        email: 'nguyen.van.a@example.com',
        name: 'Nguyễn Văn A',
      },
    }),
    prisma.user.create({
      data: {
        email: 'tran.thi.b@example.com',
        name: 'Trần Thị B',
      },
    }),
  ]);

  console.log(`✅ Created ${users.length} users`);

  // Create tasks for each user
  const tasks = [];

  // Tasks for John Doe
  const johnTasks = await Promise.all([
    prisma.task.create({
      data: {
        title: 'Complete project documentation',
        description: 'Write comprehensive documentation for the new API project',
        status: TaskStatus.IN_PROGRESS,
        priority: Priority.HIGH,
        dueDate: new Date('2024-01-15'),
        userId: users[0].id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Review code changes',
        description: 'Review pull requests from team members',
        status: TaskStatus.PENDING,
        priority: Priority.MEDIUM,
        dueDate: new Date('2024-01-10'),
        userId: users[0].id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Setup CI/CD pipeline',
        description: 'Configure automated deployment pipeline',
        status: TaskStatus.COMPLETED,
        priority: Priority.HIGH,
        dueDate: new Date('2023-12-20'),
        userId: users[0].id,
      },
    }),
  ]);

  // Tasks for Jane Smith
  const janeTasks = await Promise.all([
    prisma.task.create({
      data: {
        title: 'Design user interface',
        description: 'Create mockups for the new dashboard',
        status: TaskStatus.IN_PROGRESS,
        priority: Priority.HIGH,
        dueDate: new Date('2024-01-20'),
        userId: users[1].id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'User testing session',
        description: 'Conduct usability testing with 10 users',
        status: TaskStatus.PENDING,
        priority: Priority.MEDIUM,
        dueDate: new Date('2024-01-25'),
        userId: users[1].id,
      },
    }),
  ]);

  // Tasks for Nguyễn Văn A
  const nguyenTasks = await Promise.all([
    prisma.task.create({
      data: {
        title: 'Viết báo cáo tháng',
        description: 'Tổng hợp báo cáo công việc tháng 12',
        status: TaskStatus.PENDING,
        priority: Priority.MEDIUM,
        dueDate: new Date('2024-01-05'),
        userId: users[2].id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Họp team weekly',
        description: 'Tham gia cuộc họp team hàng tuần',
        status: TaskStatus.COMPLETED,
        priority: Priority.LOW,
        dueDate: new Date('2023-12-29'),
        userId: users[2].id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Cập nhật database',
        description: 'Thực hiện migration database mới',
        status: TaskStatus.IN_PROGRESS,
        priority: Priority.URGENT,
        dueDate: new Date('2024-01-08'),
        userId: users[2].id,
      },
    }),
  ]);

  // Tasks for Trần Thị B
  const tranTasks = await Promise.all([
    prisma.task.create({
      data: {
        title: 'Kiểm tra bảo mật',
        description: 'Thực hiện audit bảo mật cho hệ thống',
        status: TaskStatus.PENDING,
        priority: Priority.HIGH,
        dueDate: new Date('2024-01-12'),
        userId: users[3].id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Đào tạo nhân viên mới',
        description: 'Hướng dẫn nhân viên mới về quy trình làm việc',
        status: TaskStatus.IN_PROGRESS,
        priority: Priority.MEDIUM,
        dueDate: new Date('2024-01-18'),
        userId: users[3].id,
      },
    }),
  ]);

  tasks.push(...johnTasks, ...janeTasks, ...nguyenTasks, ...tranTasks);

  console.log(`✅ Created ${tasks.length} tasks`);

  // Display summary
  console.log('\n📊 Seed Summary:');
  console.log(`👥 Users: ${users.length}`);
  console.log(`📋 Tasks: ${tasks.length}`);
  
  const tasksByStatus = await prisma.task.groupBy({
    by: ['status'],
    _count: {
      status: true,
    },
  });

  console.log('\n📈 Tasks by Status:');
  tasksByStatus.forEach((group) => {
    console.log(`  ${group.status}: ${group._count.status}`);
  });

  const tasksByPriority = await prisma.task.groupBy({
    by: ['priority'],
    _count: {
      priority: true,
    },
  });

  console.log('\n🎯 Tasks by Priority:');
  tasksByPriority.forEach((group) => {
    console.log(`  ${group.priority}: ${group._count.priority}`);
  });

  console.log('\n🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
