import { jest } from "@jest/globals";
import { StatusCodes } from "http-status-codes";
import { ApiError } from "../../../utils/ApiError.js";

jest.unstable_mockModule("../repositories/ticket.repository.js", () => ({
  ticketRepository: {
    findById: jest.fn(),
    updateStatus: jest.fn(),
  },
}));

const { ticketRepository } = await import("../repositories/ticket.repository.js");
const { ticketService } = await import("./ticket.service.js");

describe("ticketService.updateTicketStatus", () => {
  const agent = {
    id: "agent-1",
    email: "agent@sts.local",
    name: "Agent",
    role: "AGENT" as const,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("rejects invalid OPEN → RESOLVED transition", async () => {
    jest.mocked(ticketRepository.findById).mockResolvedValue({
      id: "t1",
      status: "OPEN",
      createdById: "u1",
    } as never);

    await expect(
      ticketService.updateTicketStatus("t1", { status: "RESOLVED" }, agent),
    ).rejects.toMatchObject({
      statusCode: StatusCodes.CONFLICT,
    });
  });

  it("allows valid OPEN → IN_PROGRESS transition", async () => {
    jest.mocked(ticketRepository.findById).mockResolvedValue({
      id: "t1",
      status: "OPEN",
      createdById: "u1",
    } as never);
    jest.mocked(ticketRepository.updateStatus).mockResolvedValue({
      id: "t1",
      status: "IN_PROGRESS",
    } as never);

    const result = await ticketService.updateTicketStatus(
      "t1",
      { status: "IN_PROGRESS" },
      agent,
    );

    expect(result.status).toBe("IN_PROGRESS");
    expect(ticketRepository.updateStatus).toHaveBeenCalledWith("t1", "IN_PROGRESS");
  });

  it("forbids USER role from changing status", async () => {
    const user = { ...agent, role: "USER" as const };
    await expect(
      ticketService.updateTicketStatus("t1", { status: "IN_PROGRESS" }, user),
    ).rejects.toMatchObject({
      statusCode: StatusCodes.FORBIDDEN,
    });
  });
});
