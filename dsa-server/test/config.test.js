import test from "node:test";
import assert from "node:assert/strict";

process.env.MONGODB_URI = "mongodb://localhost/dsa-forge-test";
process.env.JWT_ACCESS_SECRET = "a".repeat(32);
process.env.JWT_REFRESH_SECRET = "b".repeat(32);
process.env.GROQ_API_KEY = "test-groq-key";

const { env } = await import("../src/config/env.js");

test("Groq chat configuration uses the OpenAI-compatible endpoint and GPT-OSS 120B", () => {
  assert.equal(env.GROQ_API_KEY, "test-groq-key");
  assert.equal(env.GROQ_BASE_URL, "https://api.groq.com/openai/v1");
  assert.equal(env.GROQ_CHAT_MODEL, "openai/gpt-oss-120b");
});
