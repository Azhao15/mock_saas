export class NameVO {
  constructor(private _name: string) {
    this.validateName(_name);
  }
  private validateName(name: string) {
    if (name.length < 2) {
      throw new Error("Name must be at least 2 characters long");
    }
    if (name.length > 100) {
      throw new Error("Name must be at most 100 characters long");
    }
  }
  get name(): string {
    return this._name;
  }
}
