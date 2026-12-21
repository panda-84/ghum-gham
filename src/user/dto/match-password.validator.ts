
import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from "class-validator";

@ValidatorConstraint({ name: "MatchPassword", async: false })
export class MatchPassword implements ValidatorConstraintInterface {
  validate(value: string, args: ValidationArguments) {
    const [relatedPropertyName] = args.constraints;
    const object = args.object as Record<string, unknown>;

    return value === object[relatedPropertyName];
  }

  defaultMessage() {
    return "Passwords do not match";
  }
}
