import assert from "node:assert/strict";
import { test } from "node:test";
import { lateParcels, loadDay } from "../src/parcels.js";

test("a parcel is late when it is still on the road after the promised time", () => {
  const parcels = [{ id: "A", promised: "12:00", delivered: null }, { id: "B", promised: "12:00", delivered: "11:40" }];
  assert.deepEqual(lateParcels(parcels, "12:30").map((p) => p.id), ["A"]);
});

test("the sample day has parcels with a promised time", () => {
  const parcels = loadDay();
  assert.ok(parcels.length > 0);
  for (const p of parcels) assert.match(p.promised, /^\d\d:\d\d$/);
});
