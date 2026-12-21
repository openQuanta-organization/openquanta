import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const SYSTEM_INSTRUCTION =
  "You are the official assistant for openQuanta (Quantum-Safe Provenance & x402 USDC Licensing Protocol for Scientific Research on Solana). Keep answers accurate, concise (2-3 sentences max), and never invent token emissions or paywalls for human readers.";

function getRelevantSections(kb: string, question: string): string {
  const q = question.toLowerCase();

  const keywords: Record<string, string[]> = {
    what: ["what", "openquanta", "overview", "about"],
    core: [
      "publish",
      "submit",
      "paper",
      "pqc",
      "quantum",
      "ml-kem",
      "ml-dsa",
      "simd",
      "x402",
      "usdc",
      "license",
      "royalty",
      "split",
      "bounty",
      "verify",
      "review",
    ],
    genesis: ["grant", "superteam", "colosseum", "vertical", "audience", "sponsor"],
    roadmap: ["vault", "qpt", "token", "stripe", "fiat", "v2", "roadmap"],
    tech: ["tech", "stack", "solana", "anchor", "arweave", "next", "mcp"],
  };

  const relevant: string[] = [];

  for (const [section, terms] of Object.entries(keywords)) {
    if (terms.some((term) => q.includes(term))) {
      relevant.push(section);
    }
  }

  if (relevant.length === 0) return kb;

  const lines = kb.split("\n");
  const result: string[] = [];
  let inRelevant = false;

  for (const line of lines) {
    const lower = line.toLowerCase();
    const isHeader = lower.startsWith("## ") || lower.startsWith("# ");

    if (isHeader) {
      inRelevant = relevant.some((r) => lower.includes(r));
    }

    if (inRelevant || lower.includes("openquanta is the")) {
      result.push(line);
    }
  }

  return result.length > 6 ? result.join("\n") : kb;
}

export async function POST(request: Request) {
  try {
    const { question } = await request.json();

    if (!question || typeof question !== "string" || question.trim() === "") {
      return NextResponse.json(
        { error: "Please enter a question" },
        { status: 400 }
      );
    }

    const kbPath = path.join(process.cwd(), "public", "data", "knowledge-base.txt");
    const knowledgeBase = fs.readFileSync(kbPath, "utf-8");
    const relevantKB = getRelevantSections(knowledgeBase, question);

    const prompt = `${SYSTEM_INSTRUCTION}

Context:
${relevantKB}

Q: ${question.trim()}

A:`;

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Chat service not configured (missing GROQ_API_KEY)" },
        { status: 500 }
      );
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + apiKey,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.4,
        max_tokens: 200,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Groq API error:", response.status, errorData);
      return NextResponse.json(
        { error: "Failed to generate response" },
        { status: 500 }
      );
    }

    const data = await response.json();
    const generatedText = data.choices?.[0]?.message?.content;

    if (!generatedText) {
      return NextResponse.json(
        { error: "No response generated" },
        { status: 500 }
      );
    }

    return NextResponse.json({ response: generatedText });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
