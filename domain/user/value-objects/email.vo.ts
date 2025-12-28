export class EmailVO {
  constructor(private _email: string) {
    if (!this.validateEmail(_email)) {
      throw new Error("Invalid email format");
    }
  }
  private validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    return emailRegex.test(email);
  }
  get email(): string {
    return this._email;
  }
}
