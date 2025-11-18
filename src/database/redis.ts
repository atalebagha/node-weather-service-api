import { createClient, RedisClientType } from "redis";

class RedisClient {
  private client: RedisClientType;
  private connected: boolean = false;

  constructor() {
    this.client = createClient({
      url: process.env.REDIS_URL || "redis://redis:6379",
    });

    this.client.on("error", (err) => console.error("Redis Error:", err));
    this.client.on("ready", () => {
      console.log("Redis connected");
      this.connected = true;
    });
    // TODO: handle disconnected
  }

  async connect(): Promise<void> {
    await this.client.connect();
  }

  isConnected(): boolean {
    return this.connected;
  }

  async get<T>(key: string): Promise<T | null> {
    if (!this.connected) return null;
    const data = await this.client.get(key);
    return data ? JSON.parse(data) : null;
  }

  async set(key: string, value: any, ttl: number = 600): Promise<void> {
    if (this.connected) {
      await this.client.setEx(key, ttl, JSON.stringify(value));
    }
  }

  // TODO: handle delete
}

export default new RedisClient();
