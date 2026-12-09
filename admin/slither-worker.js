// Runs the slitherlink solver off the page's main thread.
importScripts('slither.js?v=20261210b');

self.onmessage = function (event) {
  const job = event.data;
  try {
    if (job.type === 'check') {
      const started = Date.now();
      const result = self.Slither.countSolutions(job.size, job.clues, {
        limit: 2,
        timeoutMs: job.timeoutMs || 15000,
      });
      self.postMessage({ id: job.id, ok: true, result, ms: Date.now() - started });
    } else if (job.type === 'reduce') {
      const clues = self.Slither.reduceClues(job.size, job.clues, {
        target: job.target,
        seed: job.seed,
        onProgress: (visible) => self.postMessage({ id: job.id, progress: visible }),
      });
      self.postMessage({ id: job.id, ok: true, result: { clues } });
    }
  } catch (error) {
    self.postMessage({ id: job.id, ok: false, error: String(error && error.message || error) });
  }
};
