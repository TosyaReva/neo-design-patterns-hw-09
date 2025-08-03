import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class JsonIterator implements Iterable<UserData> {
  protected data: UserData[];

  constructor(path: string) {
    const fileData = readFileSync(path, "utf-8");
    this.data = JSON.parse(fileData);
  }

  *[Symbol.iterator](): Generator<UserData> {
    for (let i = 0; i < this.data.length; i++) {
      yield this.data[i];
    }
  }
}
