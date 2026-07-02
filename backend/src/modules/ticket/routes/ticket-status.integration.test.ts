import bcrypt from "bcrypt";
import request from "supertest";
import app from "../../../app.js";
import { prisma } from "../../../config/db.config.js";

const TEST_PASSWORD = "Password123!";
const AGENT_EMAIL = "integration-agent@sts.local";

const hasDatabase = Boolean(process.env.DATABASE_URL);

const describeIntegration = hasDatabase ? describe : describe.skip;

describeIntegration("ticket status HTTP integration", () => {
  let agentUserId: string;
  let ticketId: string;
  let agent: ReturnType<typeof request.agent>;

  beforeAll(async () => {
    if (!process.env.JWT_ACCESS_SECRET) {
      process.env.JWT_ACCESS_SECRET = "test-access-secret-min-32-characters-long";
    }
    if (!process.env.JWT_REFRESH_SECRET) {
      process.env.JWT_REFRESH_SECRET = "test-refresh-secret-min-32-characters-long";
    }

    const passwordHash = await bcrypt.hash(TEST_PASSWORD, 10);
    const agentUser = await prisma.user.upsert({
      where: { email: AGENT_EMAIL },
      update: { name: "Integration Agent", role: "AGENT", passwordHash },
      create: {
        name: "Integration Agent",
        email: AGENT_EMAIL,
        role: "AGENT",
        passwordHash,
      },
    });
    agentUserId = agentUser.id;

    agent = request.agent(app);
    await agent
      .post("/api/v1/auth/login")
      .send({ email: AGENT_EMAIL, password: TEST_PASSWORD })
      .expect(200);
  });

  beforeEach(async () => {
    const ticket = await prisma.ticket.create({
      data: {
        title: "Integration test ticket",
        description: "State machine integration test",
        priority: "MEDIUM",
        status: "OPEN",
        createdById: agentUserId,
      },
    });
    ticketId = ticket.id;
  });

  afterEach(async () => {
    await prisma.comment.deleteMany({ where: { ticketId } });
    await prisma.ticket.delete({ where: { id: ticketId } });
  });

  afterAll(async () => {
    await prisma.ticket.deleteMany({ where: { createdById: agentUserId } });
    await prisma.user.deleteMany({ where: { email: AGENT_EMAIL } });
    await prisma.$disconnect();
  });

  it.each([
    ["IN_PROGRESS", 200],
    ["CANCELLED", 200],
    ["RESOLVED", 409],
    ["CLOSED", 409],
  ] as const)(
    "OPEN → %s returns %i",
    async (status, expectedStatus) => {
      const res = await agent
        .patch(`/api/v1/tickets/${ticketId}/status`)
        .send({ status });

      expect(res.status).toBe(expectedStatus);
      if (expectedStatus === 200) {
        expect(res.body.data.status).toBe(status);
      } else {
        expect(res.body.success).toBe(false);
        expect(res.body.message).toContain("Cannot transition");
      }
    },
  );

  it("allows valid full lifecycle OPEN → IN_PROGRESS → RESOLVED → CLOSED", async () => {
    await agent
      .patch(`/api/v1/tickets/${ticketId}/status`)
      .send({ status: "IN_PROGRESS" })
      .expect(200);

    await agent
      .patch(`/api/v1/tickets/${ticketId}/status`)
      .send({ status: "RESOLVED" })
      .expect(200);

    const res = await agent
      .patch(`/api/v1/tickets/${ticketId}/status`)
      .send({ status: "CLOSED" })
      .expect(200);

    expect(res.body.data.status).toBe("CLOSED");
  });

  it("rejects invalid IN_PROGRESS → OPEN with 409", async () => {
    await agent
      .patch(`/api/v1/tickets/${ticketId}/status`)
      .send({ status: "IN_PROGRESS" })
      .expect(200);

    const res = await agent
      .patch(`/api/v1/tickets/${ticketId}/status`)
      .send({ status: "OPEN" })
      .expect(409);

    expect(res.body.message).toContain("Cannot transition");
  });

  it("rejects unauthenticated status change with 401", async () => {
    await request(app)
      .patch(`/api/v1/tickets/${ticketId}/status`)
      .send({ status: "IN_PROGRESS" })
      .expect(401);
  });
});
