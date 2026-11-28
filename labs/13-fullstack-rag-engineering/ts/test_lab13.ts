import assert from "node:assert/strict";
import test from "node:test";
import { SSEFrameParser } from "./sse_parser";

test("SSEFrameParser reassembles split Khmer JSON chunks", () => {
  const parser = new SSEFrameParser();
  assert.equal(parser.feed('event: delta\ndata: {"text": "សួ').length, 0);
  const frames = parser.feed('ស្តី"}\n\nevent: done\ndata: {"abstained": false}\n\n');
  assert.equal(frames.length, 2);
  assert.equal(JSON.parse(frames[0].data).text, "សួស្តី");
  assert.equal(frames[1].event, "done");
});
