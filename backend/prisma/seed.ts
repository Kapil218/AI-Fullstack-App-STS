import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set");
}

const pool = new Pool({ connectionString: databaseUrl });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const DEV_PASSWORD = "Password123!";

const users = [
  { name: "Admin User", email: "admin@sts.local", role: "ADMIN" as const },
  { name: "Agent Smith", email: "agent@sts.local", role: "AGENT" as const },
  { name: "Regular User", email: "user@sts.local", role: "USER" as const },
];

async function main() {
  const passwordHash = await bcrypt.hash(DEV_PASSWORD, 10);

  const seededUsers = [];
  for (const u of users) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: { name: u.name, role: u.role, passwordHash },
      create: { ...u, passwordHash },
    });
    seededUsers.push(user);
  }

  const [, agent, regularUser] = seededUsers;

  const tickets = [
    {
      title: "Cannot login to dashboard",
      description: "User reports login page spinning indefinitely after submit.",
      priority: "HIGH" as const,
      status: "OPEN" as const,
      createdById: regularUser!.id,
      assignedToId: agent!.id,
    },
    {
      title: "Email notifications delayed",
      description: "Ticket updates arrive 30+ minutes late.",
      priority: "MEDIUM" as const,
      status: "IN_PROGRESS" as const,
      createdById: regularUser!.id,
      assignedToId: agent!.id,
    },
    {
      title: "Export CSV missing columns",
      description: "Exported file omits priority and status columns.",
      priority: "LOW" as const,
      status: "RESOLVED" as const,
      createdById: regularUser!.id,
      assignedToId: agent!.id,
    },
    {
      title: "Mobile layout broken on iOS",
      description: "Navigation overlaps content on iPhone 14.",
      priority: "URGENT" as const,
      status: "CLOSED" as const,
      createdById: regularUser!.id,
      assignedToId: agent!.id,
    },
    {
      title: "Duplicate ticket created",
      description: "Double-click submit creates two identical tickets.",
      priority: "MEDIUM" as const,
      status: "CANCELLED" as const,
      createdById: regularUser!.id,
      assignedToId: null,
    },
  ];

  for (const t of tickets) {
    const existing = await prisma.ticket.findFirst({
      where: { title: t.title, createdById: t.createdById },
    });
    if (!existing) {
      await prisma.ticket.create({ data: t });
    }
  }

  const firstTicket = await prisma.ticket.findFirst({
    where: { title: "Cannot login to dashboard" },
  });

  if (firstTicket) {
    const commentExists = await prisma.comment.findFirst({
      where: { ticketId: firstTicket.id, message: "Investigating auth logs." },
    });
    if (!commentExists) {
      await prisma.comment.create({
        data: {
          ticketId: firstTicket.id,
          message: "Investigating auth logs.",
          createdById: agent!.id,
        },
      });
      await prisma.comment.create({
        data: {
          ticketId: firstTicket.id,
          message: "Please try clearing cookies.",
          createdById: regularUser!.id,
        },
      });
    }
  }

  // eslint-disable-next-line no-console -- seed script output
  console.log("Seed complete. Dev password for all users:", DEV_PASSWORD);
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console -- seed script error output
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
