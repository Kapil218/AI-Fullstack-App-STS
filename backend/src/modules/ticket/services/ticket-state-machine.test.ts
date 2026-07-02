import {
  canTransition,
  assertTransition,
  getAllowedTransitions,
} from "./ticket-state-machine.js";
import { ApiError } from "../../../utils/ApiError.js";
import { StatusCodes } from "http-status-codes";

describe("ticket-state-machine", () => {
  describe("canTransition", () => {
    it.each([
      ["OPEN", "IN_PROGRESS", true],
      ["OPEN", "CANCELLED", true],
      ["IN_PROGRESS", "RESOLVED", true],
      ["IN_PROGRESS", "CANCELLED", true],
      ["RESOLVED", "CLOSED", true],
      ["OPEN", "RESOLVED", false],
      ["OPEN", "CLOSED", false],
      ["CLOSED", "OPEN", false],
      ["CANCELLED", "IN_PROGRESS", false],
      ["RESOLVED", "OPEN", false],
      ["IN_PROGRESS", "OPEN", false],
    ] as const)("from %s to %s => %s", (from, to, expected) => {
      expect(canTransition(from, to)).toBe(expected);
    });
  });

  describe("getAllowedTransitions", () => {
    it("returns valid next states for OPEN", () => {
      expect(getAllowedTransitions("OPEN")).toEqual(["IN_PROGRESS", "CANCELLED"]);
    });

    it("returns empty for terminal CLOSED", () => {
      expect(getAllowedTransitions("CLOSED")).toEqual([]);
    });
  });

  describe("assertTransition", () => {
    it("does not throw for valid transition", () => {
      expect(() => assertTransition("OPEN", "IN_PROGRESS")).not.toThrow();
    });

    it("throws ApiError with 409 for invalid transition", () => {
      try {
        assertTransition("OPEN", "RESOLVED");
        fail("Expected assertTransition to throw");
      } catch (err) {
        expect(err).toBeInstanceOf(ApiError);
        expect((err as ApiError).statusCode).toBe(StatusCodes.CONFLICT);
        expect((err as ApiError).message).toContain("Cannot transition");
      }
    });
  });
});
