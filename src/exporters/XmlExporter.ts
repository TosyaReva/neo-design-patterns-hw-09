import { DataExporter } from "./DataExporter";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { XMLBuilder } from "fast-xml-parser";

export class XmlExporter extends DataExporter {
  protected render(): string {
    const builder = new XMLBuilder({ format: true, ignoreAttributes: false });
    return builder.build({ users: { user: this.data } });
  }

  protected afterRender(): void {
    this.result += `\\n<!-- Експорт згенеровано: ${new Date().toISOString()} -->`;
  }

  protected save(): void {
    const output = "./dist";
    const filePath = join(output, "users.xml");

    const outputDir = dirname(filePath);

    if (!existsSync(outputDir)) {
      mkdirSync(outputDir, { recursive: true });
    }

    writeFileSync(filePath, this.result, "utf-8");
  }
}
