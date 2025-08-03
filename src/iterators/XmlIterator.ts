import { readFileSync } from "fs";
import { UserData } from "../data/UserData";
import { XMLParser } from "fast-xml-parser";

export class XmlIterator implements Iterable<UserData> {
  protected data: UserData[];

  constructor(path: string) {
    const fileData = readFileSync(path, "utf-8");
    const parser = new XMLParser();
    this.data = parser.parse(fileData).users.user;
  }

  *[Symbol.iterator](): Generator<UserData> {
    for (let i = 0; i < this.data.length; i++) {
      yield this.data[i];
    }
  }
}
