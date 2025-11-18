import request from "supertest";

const BASE_URL = "http://localhost:3001";

describe("Weather API", () => {
  it("should get weather with valid coordinates", async () => {
    const response = await request(BASE_URL)
      .get("/api/weather")
      .query({ lat: "37.7749", long: "-122.4194" })
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data).toHaveProperty("forcast");
  });

  it("should return 400 for invalid coordinates", async () => {
    const response = await request(BASE_URL)
      .get("/api/weather")
      .query({ lat: "999", long: "-122.4194" })
      .expect(400);

    expect(response.body.success).toBe(false);
  });
});
