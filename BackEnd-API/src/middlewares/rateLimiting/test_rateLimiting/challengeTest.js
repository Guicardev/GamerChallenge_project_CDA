import fetch from "node-fetch";

const URL = "http://localhost:3000/api/challenge";
const totalRequests = 51; // plus que le max

async function testRateLimit() {
  for (let i = 1; i <= totalRequests; i++) {
    const res = await fetch(URL);
    console.log(i, res.status, await res.text());
  }
}

testRateLimit();
