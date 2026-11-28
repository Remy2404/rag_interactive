export interface ParsedSSEFrame {
  event: string;
  data: string;
}

export class SSEFrameParser {
  private buffer = "";

  feed(chunkText: string): ParsedSSEFrame[] {
    this.buffer += chunkText.replace(/\r\n/g, "\n");
    const frames: ParsedSSEFrame[] = [];
    let idx = this.buffer.indexOf("\n\n");
    while (idx !== -1) {
      const block = this.buffer.slice(0, idx);
      this.buffer = this.buffer.slice(idx + 2);
      let eventName = "message";
      const dataLines: string[] = [];
      for (const line of block.split("\n")) {
        if (line.startsWith("event:")) eventName = line.slice(6).trim();
        else if (line.startsWith("data:")) dataLines.push(line.slice(5).trimStart());
      }
      if (dataLines.length > 0) frames.push({ event: eventName, data: dataLines.join("\n") });
      idx = this.buffer.indexOf("\n\n");
    }
    return frames;
  }
}
