import assert from "node:assert/strict";
const base = "http://127.0.0.1:5089";
const health = await (await fetch(base + "/health")).json();
assert.equal(health.mode, "public-demo");
assert.equal(health.acceptsApplications, false);
const samples = await (await fetch(base + "/samples")).json();
assert.equal(samples.length, 2);
assert(samples.every(item => item.company.startsWith("Demo ")));
for (const route of ["/applications", "/samples"]) {
  for (const method of ["POST", "PUT", "DELETE"]) {
    const response = await fetch(base + route, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ company: "private-test" }) });
    assert([404,405].includes(response.status), method + " " + route + " must not accept data");
  }
}
assert.equal((await fetch(base+"/applications")).status, 404);
assert.deepEqual(await (await fetch(base + "/samples")).json(), samples);
assert.equal((await fetch(base + "/samples", { headers: { Origin: "https://khaled-abidi-tech.github.io" } })).headers.get("access-control-allow-origin"), "https://khaled-abidi-tech.github.io");
assert.equal((await fetch(base + "/samples", { headers: { Origin: "https://unrelated.example" } })).headers.get("access-control-allow-origin"), null);
console.log("Anonymous demo: fixed samples, no writes, no private applications endpoint.");
