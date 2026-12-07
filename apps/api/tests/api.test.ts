import assert from "node:assert/strict";
import type { AddressInfo } from "node:net";
import { after, before, describe, it } from "node:test";
import type http from "node:http";
import { createApp } from "../src/app";

let server: http.Server;
let baseUrl = "";

before(async () => {
  const app = createApp();
  await new Promise<void>((resolve) => {
    server = app.listen(0, "127.0.0.1", () => {
      const addr = server.address() as AddressInfo;
      baseUrl = `http://127.0.0.1:${addr.port}/api/v1`;
      resolve();
    });
  });
});

after(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

describe("Hind Guru Academy API Integration Tests", () => {
  let studentToken = "";
  let studentRefreshToken = "";

  it("returns health and OpenAPI spec", async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as { success: boolean; data: { status: string } };
    assert.equal(body.success, true);
    assert.equal(body.data.status, "ok");

    const specRes = await fetch(`${baseUrl}/openapi.json`);
    assert.equal(specRes.status, 200);
  });

  it("registers a new student, logs in, and rotates refresh token", async () => {
    const email = `test.student.${Date.now()}@hindguru.demo`;
    const regRes = await fetch(`${baseUrl}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Zoya Khan",
        email,
        password: "Password@123",
        targetExam: "NEET",
      }),
    });
    assert.equal(regRes.status, 201);
    const regJson = (await regRes.json()) as {
      data: { user: { role: string }; tokens: { accessToken: string; refreshToken: string } };
    };
    assert.equal(regJson.data.user.role, "STUDENT");
    studentToken = regJson.data.tokens.accessToken;
    studentRefreshToken = regJson.data.tokens.refreshToken;

    // Refresh token rotation
    const refRes = await fetch(`${baseUrl}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: studentRefreshToken }),
    });
    assert.equal(refRes.status, 200);

    // Reusing rotated refresh token must fail
    const reuseRes = await fetch(`${baseUrl}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: studentRefreshToken }),
    });
    assert.equal(reuseRes.status, 401);
  });

  it("enforces RBAC on admin endpoints", async () => {
    const res = await fetch(`${baseUrl}/admin/overview`, {
      headers: { Authorization: `Bearer ${studentToken}` },
    });
    assert.equal(res.status, 403);
  });

  it("gates paid lessons until verified demo enrollment", async () => {
    const publicRes = await fetch(`${baseUrl}/courses/neet-one-year-classroom-digital`);
    assert.equal(publicRes.status, 200);
    const pubJson = (await publicRes.json()) as {
      data: { modules: Array<{ lessons: Array<{ isFreePreview: boolean; videoRef: string }> }> };
    };
    const lockedLesson = pubJson.data.modules[0]?.lessons.find((l) => !l.isFreePreview);
    assert.equal(lockedLesson?.videoRef, "LOCKED_ENROLLMENT_REQUIRED");

    // Create order & verify demo payment
    const orderRes = await fetch(`${baseUrl}/payments/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({ courseId: "course-neet-1yr" }),
    });
    assert.equal(orderRes.status, 201);
    const orderJson = (await orderRes.json()) as { data: { id: string } };

    const verifyRes = await fetch(`${baseUrl}/payments/verify-demo`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({ orderId: orderJson.data.id, outcome: "PAID" }),
    });
    assert.equal(verifyRes.status, 200);

    // Now enrolled student gets real lesson ref
    const authedCourseRes = await fetch(`${baseUrl}/courses/neet-one-year-classroom-digital`, {
      headers: { Authorization: `Bearer ${studentToken}` },
    });
    const authedJson = (await authedCourseRes.json()) as {
      data: { modules: Array<{ lessons: Array<{ isFreePreview: boolean; videoRef: string }> }> };
    };
    const unlockedLesson = authedJson.data.modules[0]?.lessons.find((l) => !l.isFreePreview);
    assert.notEqual(unlockedLesson?.videoRef, "LOCKED_ENROLLMENT_REQUIRED");
  });

  it("scores test attempts authoritatively on the server", async () => {
    const startRes = await fetch(`${baseUrl}/tests/test-neet-mock-1/attempts`, {
      method: "POST",
      headers: { Authorization: `Bearer ${studentToken}` },
    });
    assert.equal(startRes.status, 201);
    const startJson = (await startRes.json()) as { data: { attempt: { id: string } } };

    const submitRes = await fetch(`${baseUrl}/tests/attempts/${startJson.data.attempt.id}/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify({
        answers: {
          "q-neet-1": "b", // +4
          "q-neet-2": "c", // +4
          "q-neet-3": "a", // -1
        },
        markedForReview: ["q-neet-4"],
      }),
    });
    assert.equal(submitRes.status, 200);
    const subJson = (await submitRes.json()) as {
      data: { attempt: { score: number; correctCount: number; incorrectCount: number } };
    };
    assert.equal(subJson.data.attempt.correctCount, 2);
    assert.equal(subJson.data.attempt.incorrectCount, 1);
    assert.equal(subJson.data.attempt.score, 7);
  });

  it("prevents Quick Meet double booking", async () => {
    const payload = {
      facultyId: "fac-dr-md-misbahuddin-azhar",
      slotDate: "2026-12-10",
      slotTime: "15:00",
      durationMinutes: 20,
      topic: "Plant Physiology Photosynthesis doubts",
    };

    const first = await fetch(`${baseUrl}/quick-meet/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify(payload),
    });
    assert.equal(first.status, 201);

    const conflict = await fetch(`${baseUrl}/quick-meet/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${studentToken}`,
      },
      body: JSON.stringify(payload),
    });
    assert.equal(conflict.status, 409);
  });
});
