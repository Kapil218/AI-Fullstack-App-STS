import { ALLOWED_TRANSITIONS } from "./index";

describe("ALLOWED_TRANSITIONS", () => {
  it("OPEN allows IN_PROGRESS and CANCELLED", () => {
    expect(ALLOWED_TRANSITIONS.OPEN).toEqual(["IN_PROGRESS", "CANCELLED"]);
  });

  it("CLOSED has no transitions", () => {
    expect(ALLOWED_TRANSITIONS.CLOSED).toEqual([]);
  });
});
