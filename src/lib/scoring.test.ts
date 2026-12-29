import { describe, expect, test } from "bun:test";
import { computeScore, type SignalInput } from "./scoring";

const calm: SignalInput = {
  meeting_count_today: 0,
  back_to_back_chains: 0,
  avg_gap_mins: 120,
  focus_blocks_available: 4,
  days_without_break: 0,
  meetings_after_hours: 0,
  avg_response_time_mins: 30,
  message_length_trend: "STABLE",
  sentiment_score: 0.5,
  sentiment_trend: "STABLE",
  messages_after_hours: 0,
  parallel_open_prs: 0,
  avg_tasks_in_progress: 0,
  ticket_reassignments: 0,
};

describe("computeScore", () => {
  test("returns bounded score and alert level", () => {
    const result = computeScore(calm, []);
    expect(result.score).toBeGreaterThanOrEqual(0);
    expect(result.score).toBeLessThanOrEqual(100);
    expect(result.alert_level).toBeTruthy();
  });

  test("heavier load produces a higher score than calm", () => {
    const overloaded: SignalInput = {
      ...calm,
      meeting_count_today: 10,
      back_to_back_chains: 6,
      avg_gap_mins: 5,
      focus_blocks_available: 0,
      days_without_break: 12,
      meetings_after_hours: 6,
      avg_response_time_mins: 240,
      messages_after_hours: 60,
      sentiment_score: -0.9,
      sentiment_trend: "DEGRADING",
      parallel_open_prs: 12,
      avg_tasks_in_progress: 10,
      ticket_reassignments: 10,
    };
    expect(computeScore(overloaded, []).score).toBeGreaterThan(computeScore(calm, []).score);
  });
});
