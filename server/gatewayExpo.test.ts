import { describe, expect, it } from "vitest";
import {
  dashboardPathForRole,
  EXPO_PATH,
  GAME_PATH,
  loginHref,
  readAuthDestination,
} from "../client/src/lib/authDestination";
import { expoDateTime, formatExpoDate } from "../client/src/lib/expoSchedule";

describe("Gateway destinations", () => {
  it("carries the Expo and existing gaming or project deep links through sign-in", () => {
    expect(loginHref(EXPO_PATH)).toBe("/login?redirectTo=%2Fexpo");
    for (const target of [
      EXPO_PATH,
      `${GAME_PATH}?chapter=abu-dhabi#book-content`,
      "/project-submission/17",
    ]) {
      expect(
        readAuthDestination(loginHref(target).slice("/login".length))
      ).toBe(target);
    }
  });

  it.each([
    "https://external.example",
    "//external.example",
    "/\\external.example",
    "/%5Cexternal.example",
    "/\texternal.example",
    "/%2fexternal.example",
    "/a/..//external.example",
    "/%2e//external.example",
    "/anything/../login",
    "/%6cogin?redirectTo=/expo",
    "/signup/",
    "/choose-role",
    "/%",
  ])("rejects unsafe or looping redirection to %s", destination => {
    expect(
      readAuthDestination(`redirectTo=${encodeURIComponent(destination)}`)
    ).toBeNull();
  });

  it.each(["admin", "teacher", "student"])(
    "sends %s to their dashboard",
    role => {
      expect(dashboardPathForRole(role)).toBe(`/${role}/dashboard`);
    }
  );
});

describe("Expo schedule", () => {
  it("renders the administrator’s calendar day in Abu Dhabi", () => {
    const next = expoDateTime("2099-05-20");
    expect(next).toBe("2099-05-20T00:00:00+04:00");
    expect(formatExpoDate(next!)).toBe("May 20, 2099");
  });

  it.each([undefined, "", "2099-05-45", "2099-02-29", "2099-05-20T09:00:00"])(
    "rejects absent and ambiguous dates (%s)",
    raw => {
      expect(expoDateTime(raw)).toBeNull();
    }
  );
});
