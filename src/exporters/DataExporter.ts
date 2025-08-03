import { UserData } from "../data/UserData";
import fetch from "node-fetch";

export abstract class DataExporter {
  protected data: UserData[] = [];
  protected result: string = "";

  public async export() {
    const loadedData = await this.load();
    const transformedData = this.transform(loadedData);
    this.data = transformedData;

    this.beforeRender();
    this.result = this.render();
    this.afterRender();
    this.save();
  }

  protected async load() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    return response.json();
  }

  protected transform(data: { [key: string]: any }[]): UserData[] {
    return data
      .map(
        ({ id, name, phone, email }): UserData => ({ id, name, phone, email })
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  protected beforeRender() {
    // hook
  }

  protected afterRender() {
    // hook
  }

  protected abstract render(): string;
  protected abstract save(): void;
}
