// Slitherlink board model for the admin challenge editor.
// Runs in the page and in slither-worker.js (no DOM use).
//
// Edge keys match the app and the server: `h-row-col` for the top edge of
// cell (row, col) (row 0..n, col 0..n-1) and `v-row-col` for its left edge
// (row 0..n-1, col 0..n). Clues are row-major, null for a hidden cell.
(function (root) {
  'use strict';

  function cellKey(r, c) { return r + ',' + c; }

  /** Loop edges around a set of cells ("r,c" strings). */
  function edgesFromCells(n, cells) {
    const has = (r, c) => cells.has(cellKey(r, c));
    const edges = new Set();
    for (const key of cells) {
      const [r, c] = key.split(',').map(Number);
      if (!has(r - 1, c)) edges.add('h-' + r + '-' + c);
      if (!has(r + 1, c)) edges.add('h-' + (r + 1) + '-' + c);
      if (!has(r, c - 1)) edges.add('v-' + r + '-' + c);
      if (!has(r, c + 1)) edges.add('v-' + r + '-' + (c + 1));
    }
    return edges;
  }

  /** Number of loop edges around every cell. */
  function fullClues(n, edges) {
    const clues = new Array(n * n);
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        clues[r * n + c] =
          edges.has('h-' + r + '-' + c) + edges.has('h-' + (r + 1) + '-' + c) +
          edges.has('v-' + r + '-' + c) + edges.has('v-' + r + '-' + (c + 1));
      }
    }
    return clues;
  }

  /** True when the edges form exactly one closed loop. */
  function isSingleLoop(n, edges) {
    if (edges.size < 4) return false;
    const adj = new Map();
    const link = (a, b) => {
      if (!adj.has(a)) adj.set(a, []);
      if (!adj.has(b)) adj.set(b, []);
      adj.get(a).push(b);
      adj.get(b).push(a);
    };
    for (const e of edges) {
      const [k, rs, cs] = e.split('-');
      const r = Number(rs), c = Number(cs);
      if (k === 'h') link(r * (n + 1) + c, r * (n + 1) + c + 1);
      else link(r * (n + 1) + c, (r + 1) * (n + 1) + c);
    }
    for (const list of adj.values()) if (list.length !== 2) return false;
    const start = adj.keys().next().value;
    const seen = new Set([start]);
    const stack = [start];
    while (stack.length) {
      for (const next of adj.get(stack.pop())) {
        if (!seen.has(next)) { seen.add(next); stack.push(next); }
      }
    }
    return seen.size === adj.size;
  }

  // Small seeded PRNG so a "seed" reproduces a board.
  function rng(seed) {
    let s = (seed >>> 0) || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  }

  function shuffle(list, random) {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  /**
   * Grows a hole-free region from the centre, one cell at a time, the same way
   * the app's level generator does, so its boundary is a single loop.
   */
  function growShape(n, target, random) {
    const occupied = new Set([cellKey(n >> 1, n >> 1)]);
    const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];
    const compact = random() < 0.5;
    while (occupied.size < target) {
      const frontier = new Set();
      for (const key of occupied) {
        const [r, c] = key.split(',').map(Number);
        for (const [dr, dc] of dirs) {
          const rr = r + dr, cc = c + dc;
          if (rr >= 0 && rr < n && cc >= 0 && cc < n && !occupied.has(cellKey(rr, cc))) {
            frontier.add(cellKey(rr, cc));
          }
        }
      }
      const choices = [];
      for (const key of frontier) {
        const [r, c] = key.split(',').map(Number);
        const near = dirs.map(([dr, dc]) => occupied.has(cellKey(r + dr, c + dc)));
        const shared = near.filter(Boolean).length;
        if (shared === 4) continue;
        let safe = true;
        for (let i = 0; i < 4; i++) {
          const j = (i + 1) % 4;
          const diag = occupied.has(cellKey(r + dirs[i][0] + dirs[j][0], c + dirs[i][1] + dirs[j][1]));
          if (!near[i] && !near[j] && diag) safe = false;
        }
        if (shared === 2 && near[0] === near[2]) safe = false;
        if (!safe) continue;
        choices.push(key);
        if (compact === (shared > 1)) choices.push(key, key, key);
      }
      if (!choices.length) break;
      occupied.add(choices[Math.floor(random() * choices.length)]);
    }
    return occupied;
  }

  // ---------------------------------------------------------------------
  // Solver: counts loops up to `limit`, with propagation, early loop-closure
  // checks and branching on open path ends.
  // ---------------------------------------------------------------------

  function buildGraph(n) {
    const H = n * (n + 1);
    const E = 2 * H;
    const V = (n + 1) * (n + 1);
    const h = (r, c) => r * n + c;
    const v = (r, c) => H + r * (n + 1) + c;
    const edgeVerts = new Array(E);
    const vertEdges = Array.from({ length: V }, () => []);
    const edgeCells = Array.from({ length: E }, () => []);
    const cellEdges = new Array(n * n);
    const keys = new Array(E);
    for (let r = 0; r <= n; r++) {
      for (let c = 0; c < n; c++) {
        const e = h(r, c);
        keys[e] = 'h-' + r + '-' + c;
        edgeVerts[e] = [r * (n + 1) + c, r * (n + 1) + c + 1];
      }
    }
    for (let r = 0; r < n; r++) {
      for (let c = 0; c <= n; c++) {
        const e = v(r, c);
        keys[e] = 'v-' + r + '-' + c;
        edgeVerts[e] = [r * (n + 1) + c, (r + 1) * (n + 1) + c];
      }
    }
    for (let e = 0; e < E; e++) {
      vertEdges[edgeVerts[e][0]].push(e);
      vertEdges[edgeVerts[e][1]].push(e);
    }
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const cell = r * n + c;
        cellEdges[cell] = [h(r, c), h(r + 1, c), v(r, c), v(r, c + 1)];
        for (const e of cellEdges[cell]) edgeCells[e].push(cell);
      }
    }
    return { n, E, V, edgeVerts, vertEdges, edgeCells, cellEdges, keys };
  }

  class Timeout extends Error {}

  /**
   * Returns { count, solution, timedOut }. count is capped at `limit` (2 is
   * enough to tell unique from ambiguous). solution holds edge keys of the
   * first loop found.
   */
  function countSolutions(n, clues, options) {
    const opts = options || {};
    const limit = opts.limit || 2;
    const deadline = opts.timeoutMs ? Date.now() + opts.timeoutMs : Infinity;
    const g = buildGraph(n);
    let found = 0;
    let first = null;
    let nodes = 0;

    // Propagates forced edges. Returns false on contradiction.
    function propagate(state) {
      const queueCells = [];
      const queueVerts = [];
      const inCell = new Uint8Array(n * n);
      const inVert = new Uint8Array(g.V);
      for (let i = 0; i < n * n; i++) if (clues[i] != null) { queueCells.push(i); inCell[i] = 1; }
      for (let i = 0; i < g.V; i++) { queueVerts.push(i); inVert[i] = 1; }

      function set(e, value) {
        state[e] = value;
        for (const cell of g.edgeCells[e]) {
          if (clues[cell] != null && !inCell[cell]) { inCell[cell] = 1; queueCells.push(cell); }
        }
        for (const vert of g.edgeVerts[e]) {
          if (!inVert[vert]) { inVert[vert] = 1; queueVerts.push(vert); }
        }
      }

      while (queueCells.length || queueVerts.length) {
        if (queueCells.length) {
          const cell = queueCells.pop();
          inCell[cell] = 0;
          const target = clues[cell];
          let on = 0, unknown = 0;
          for (const e of g.cellEdges[cell]) {
            if (state[e] === 1) on++; else if (state[e] < 0) unknown++;
          }
          if (on > target || on + unknown < target) return false;
          if (!unknown) continue;
          if (on === target) {
            for (const e of g.cellEdges[cell]) if (state[e] < 0) set(e, 0);
          } else if (on + unknown === target) {
            for (const e of g.cellEdges[cell]) if (state[e] < 0) set(e, 1);
          }
        } else {
          const vert = queueVerts.pop();
          inVert[vert] = 0;
          let on = 0, unknown = 0;
          for (const e of g.vertEdges[vert]) {
            if (state[e] === 1) on++; else if (state[e] < 0) unknown++;
          }
          if (on > 2) return false;
          if (on === 1 && unknown === 0) return false;
          if (!unknown) continue;
          if (on === 2) {
            for (const e of g.vertEdges[vert]) if (state[e] < 0) set(e, 0);
          } else if (on === 1 && unknown === 1) {
            for (const e of g.vertEdges[vert]) if (state[e] < 0) set(e, 1);
          } else if (on === 0 && unknown === 1) {
            for (const e of g.vertEdges[vert]) if (state[e] < 0) set(e, 0);
          }
        }
      }
      return true;
    }

    // Looks for a closed loop among the on-edges. If one exists, the board is
    // either finished with it or contradictory.
    // Returns 'open' (keep searching), 'solved' or 'dead'.
    function checkLoops(state) {
      const visited = new Uint8Array(g.E);
      let totalOn = 0;
      for (let e = 0; e < g.E; e++) if (state[e] === 1) totalOn++;
      for (let e0 = 0; e0 < g.E; e0++) {
        if (state[e0] !== 1 || visited[e0]) continue;
        // Walk the path containing e0.
        let size = 0;
        let closed = true;
        const stack = [e0];
        visited[e0] = 1;
        while (stack.length) {
          const e = stack.pop();
          size++;
          for (const vert of g.edgeVerts[e]) {
            let degree = 0;
            for (const f of g.vertEdges[vert]) {
              if (state[f] === 1) {
                degree++;
                if (!visited[f]) { visited[f] = 1; stack.push(f); }
              }
            }
            if (degree !== 2) closed = false;
          }
        }
        if (!closed) continue;
        if (size !== totalOn) return 'dead';
        // The loop is complete: every other edge must be off.
        for (let i = 0; i < n * n; i++) {
          if (clues[i] == null) continue;
          let on = 0;
          for (const e of g.cellEdges[i]) if (state[e] === 1) on++;
          if (on !== clues[i]) return 'dead';
        }
        return 'solved';
      }
      return 'open';
    }

    function pickBranch(state) {
      // Prefer extending an open path end: one on-edge at the vertex.
      for (let vert = 0; vert < g.V; vert++) {
        let on = 0, pick = -1;
        for (const e of g.vertEdges[vert]) {
          if (state[e] === 1) on++;
          else if (state[e] < 0 && pick < 0) pick = e;
        }
        if (on === 1 && pick >= 0) return pick;
      }
      // Then edges around clue cells, smallest slack first.
      let best = -1, bestSlack = 99;
      for (let i = 0; i < n * n; i++) {
        if (clues[i] == null) continue;
        let unknown = 0, pick = -1;
        for (const e of g.cellEdges[i]) if (state[e] < 0) { unknown++; if (pick < 0) pick = e; }
        if (unknown && unknown < bestSlack) { bestSlack = unknown; best = pick; }
      }
      if (best >= 0) return best;
      for (let e = 0; e < g.E; e++) if (state[e] < 0) return e;
      return -1;
    }

    function search(state) {
      if (found >= limit) return;
      if ((++nodes & 255) === 0 && Date.now() > deadline) throw new Timeout();
      if (!propagate(state)) return;
      const loops = checkLoops(state);
      if (loops === 'dead') return;
      if (loops === 'solved') {
        found++;
        if (!first) {
          first = [];
          for (let e = 0; e < g.E; e++) if (state[e] === 1) first.push(g.keys[e]);
        }
        return;
      }
      const branch = pickBranch(state);
      if (branch < 0) return; // no loop and nothing left to try
      for (const choice of [1, 0]) {
        const next = state.slice();
        next[branch] = choice;
        search(next);
        if (found >= limit) return;
      }
    }

    try {
      search(new Int8Array(g.E).fill(-1));
    } catch (error) {
      if (error instanceof Timeout) return { count: found, solution: first, timedOut: true, nodes };
      throw error;
    }
    return { count: found, solution: first, timedOut: false, nodes };
  }

  /**
   * Hides clues one by one (in a seeded random order) while the answer stays
   * unique, stopping at `target` visible clues. Returns the new clue list.
   */
  function reduceClues(n, clues, options) {
    const opts = options || {};
    const random = rng(opts.seed || 1);
    const target = opts.target == null ? 0 : opts.target;
    const perCheckMs = opts.perCheckMs || 4000;
    const out = clues.slice();
    let visible = out.filter((x) => x != null).length;
    const order = shuffle(out.map((_, i) => i).filter((i) => out[i] != null), random);
    for (const i of order) {
      if (visible <= target) break;
      const keep = out[i];
      out[i] = null;
      const result = countSolutions(n, out, { limit: 2, timeoutMs: perCheckMs });
      if (result.count === 1 && !result.timedOut) visible--;
      else out[i] = keep;
      if (opts.onProgress) opts.onProgress(visible);
    }
    return out;
  }

  root.Slither = {
    cellKey, edgesFromCells, fullClues, isSingleLoop, growShape,
    countSolutions, reduceClues, rng,
  };
})(typeof self !== 'undefined' ? self : this);
