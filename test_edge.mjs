const PUB_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjd2xpYWRkeWR0bmFkcXZrYWhrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc0MTI3NzMsImV4cCI6MjA4Mjk4ODc3M30.T1HzspVkIeYOBhYDlzjsBJvnlZOGS2mU7loT1e98KFU";
const BASE_URL = "https://scwliaddydtnadqvkahk.supabase.co/functions/v1";

const tests = [
  {
    name: "ai-mentor",
    url: "/ai-mentor",
    body: { mentorType: "career", message: "Hi, I need career advice." }
  },
  {
    name: "career-counseling",
    url: "/career-counseling",
    body: { assessmentAnswers: { interests: ["coding"], strengths: ["logic"] } }
  },
  {
    name: "newsletter-welcome",
    url: "/newsletter-welcome",
    body: { email: "test@example.com" }
  }
];

async function runTests() {
  for (const test of tests) {
    console.log(`\nTesting ${test.name}...`);
    try {
      const start = Date.now();
      const res = await fetch(`${BASE_URL}${test.url}`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${PUB_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(test.body)
      });
      const data = await res.text();
      console.log(`Status: ${res.status} (${Date.now() - start}ms)`);
      try {
        console.log("Response:", JSON.parse(data));
      } catch (e) {
        console.log("Raw Response:", data);
      }
    } catch (e) {
      console.error("Test failed:", e.message);
    }
  }
}

runTests();
