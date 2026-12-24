import { describe, expect, it } from "vitest";
import { keywordRoute } from "./keywordRouter";

describe("keywordRouter", () => {
  it("routes email queries to contact response", () => {
    const result = keywordRoute("What's his email?");
    expect(result).not.toBeNull();
    expect(result!.category).toBe("contact");
    expect(result!.response).toContain("surajsinghchauhan1709@gmail.com");
  });

  it("routes GitHub queries to github response", () => {
    const result = keywordRoute("Show me his GitHub");
    expect(result).not.toBeNull();
    expect(result!.category).toBe("github");
    expect(result!.response).toContain("github.com/surajsrox");
  });

  it("routes resume queries to cv response", () => {
    const result = keywordRoute("Can I download his resume?");
    expect(result).not.toBeNull();
    expect(result!.category).toBe("resume");
    expect(result!.response).toContain("surajsinghchauhan1709@gmail.com");
  });

  it("returns null for ambiguous/semantic queries", () => {
    const result = keywordRoute("How does he approach building scalable systems?");
    expect(result).toBeNull();
  });

  it("routes location questions", () => {
    const result = keywordRoute("Where is he based in India?");
    expect(result).not.toBeNull();
    expect(result!.category).toBe("location");
    expect(result!.response).toContain("Mathura");
  });

  it("does not name the underlying model when asked what askSuraj is", () => {
    const result = keywordRoute("What are you?");
    expect(result).not.toBeNull();
    expect(result!.category).toBe("self_identification");
    expect(result!.response).not.toMatch(/gpt|gemini|openai|deepseek/i);
  });

  it("reflects Suraj's internship and tech stack", () => {
    const current = keywordRoute("Tell me about his internship");
    expect(current).not.toBeNull();
    expect(current!.response).toContain("Quickranks Digital Solutions");
    expect(current!.response).toContain("BrokerCRM");

    const intro = keywordRoute("Who is Suraj?");
    expect(intro).not.toBeNull();
    expect(intro!.response).toContain("GLA University");

    const stack = keywordRoute("What's his tech stack?");
    expect(stack!.response).toContain("AI & Machine Learning");
    expect(stack!.response).toContain("Next.js");
    expect(stack!.response).toContain("Django");
  });
});
