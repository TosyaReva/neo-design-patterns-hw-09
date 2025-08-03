import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
  protected data: UserData[];

  constructor(path: string) {
    const fileData = readFileSync(path, "utf-8");

    const delimiter = ",";
    const lines = fileData.split("\n").filter((line) => line.trim() !== ""); // Remove empty lines
    const headers = lines[0].split(delimiter);
    const objects: UserData[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(delimiter);
      const obj: { [key: string]: any } = {};
      for (let j = 0; j < headers.length; j++) {
        obj[headers[j].trim()] = values[j] ? values[j].trim() : "";
      }
      objects.push(obj as UserData);
    }

    this.data = objects;
  }

  *[Symbol.iterator](): Generator<UserData> {
    for (let i = 0; i < this.data.length; i++) {
      yield this.data[i];
    }
  }
}
