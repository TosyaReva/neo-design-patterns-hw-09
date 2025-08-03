import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname, join } from "path";

export class CsvExporter extends DataExporter {
  protected render(): string {
    const head = Object.keys(this.data[0]).join(",");
    const rows = this.data
      .map((user) => Object.values(user).join(","))
      .join("\n");

    return head + "\n" + rows;
  }

  protected save(): void {
    const output = "./dist";
    const filePath = join(output, "users.csv");

    const outputDir = dirname(filePath);

    if (!existsSync(outputDir)) {
      mkdirSync(outputDir, { recursive: true });
    }

    writeFileSync(filePath, this.result, "utf-8");
  }
}
