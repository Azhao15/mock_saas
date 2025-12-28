import { UserPreferences } from "@/lib/mockData";
import { EmailVO } from "./value-objects/email.vo";
import { NameVO } from "./value-objects/name.vo";

export class UserEntity {
  constructor(
    public _id: string,
    public _email: EmailVO,
    public _name: NameVO,
    public _plan: "free" | "pro" | "enterprise",
    public _preferences?: UserPreferences
  ) {}

  public static create(
    _id: string,
    _email: EmailVO,
    _name: NameVO,
    _plan: "free" | "pro" | "enterprise",
    _preferences?: UserPreferences
  ) {
    if (!_preferences) {
      _preferences = {
        theme: "light",
        emailNotifications: false,
        language: "en",
      };
    }
    return new UserEntity(_id, _email, _name, _plan, _preferences);
  }

  get email() {
    return this._email.email;
  }
  get name() {
    return this._name.name;
  }
  get plan() {
    return this._plan;
  }
  get preferences() {
    return this._preferences;
  }
  get id() {
    return this._id;
  }
}
