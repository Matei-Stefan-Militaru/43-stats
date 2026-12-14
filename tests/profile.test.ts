import test from "node:test";
import assert from "node:assert/strict";
import { formatNumber, statusLabel } from "../src/lib/domain/format.ts";
import { toProfile } from "../src/lib/domain/profile.ts";

const me = {
  login: "alumno",
  usual_full_name: "Alumna Inventada",
  image: { link: "https://cdn.intra.42.fr/users/alumno.jpg" },
  correction_point: 5,
  wallet: 100,
  campus: [{ name: "Barcelona" }],
  cursus_users: [
    { level: 9.5, cursus: { id: 9, slug: "c-piscine" } },
    { level: 4.22, cursus: { id: 21, slug: "42cursus" } },
  ],
  projects_users: [
    { id: 1, status: "finished", final_mark: 100, "validated?": true, updated_at: "2026-01-01", cursus_ids: [21], project: { name: "Libft" } },
    { id: 2, status: "in_progress", final_mark: null, updated_at: "2026-03-01", cursus_ids: [21], project: { name: "NetPractice" } },
    { id: 3, status: "in_progress", updated_at: "2026-04-01", cursus_ids: [9], project: { name: "C 00" } },
  ],
};

test("usa el 42cursus aunque no sea el primero", () => {
  const profile = toProfile(me);
  assert.equal(profile.level, 4.22);
  assert.deepEqual(profile.inProgress, ["NetPractice"]);
  assert.deepEqual(profile.recentProjects.map((p) => p.name), ["NetPractice", "Libft"]);
  assert.equal(profile.recentProjects[0].mark, null);
});

test("sin 42cursus no inventa un nivel 0", () => {
  const profile = toProfile({ ...me, cursus_users: [] });
  assert.equal(profile.level, null);
  assert.equal(profile.recentProjects.length, 3);
});

test("no se rompe con campos ausentes o nulos", () => {
  for (const raw of [{}, null, { image: null, wallet: null }]) {
    const profile = toProfile(raw);
    assert.equal(profile.name, "—");
    assert.equal(profile.image, null);
    assert.equal(profile.wallet, null);
  }
});

test("descarta imágenes que no sean de la CDN de 42", () => {
  assert.equal(toProfile({ image: { link: "https://otro.example/x.jpg" } }).image, null);
});

test("formatea valores y estados", () => {
  assert.equal(formatNumber(null), "—");
  assert.equal(formatNumber(0), "0");
  assert.equal(formatNumber(4.2, 2), "4.20");
  assert.equal(statusLabel("in_progress"), "En curso");
  assert.equal(statusLabel("raro"), "raro");
});
