
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  MaxLength,
  Matches,
  Validate,
} from "class-validator";
import { MatchPassword } from "./match-password.validator.js";

export class CreateUserDto {
  @IsEmail({}, { message: "Please enter a valid email" })
  @IsNotEmpty({ message: "Email is required" })
  email!: string;

  @IsString()
  @IsNotEmpty({ message: "Username is required" })
  @MinLength(3, { message: "Username must be at least 3 characters" })
  @MaxLength(20, { message: "Username cannot exceed 20 characters" })
  username!: string;

  @IsString()
  @IsNotEmpty({ message: "Phone number is required" })
  @Matches(/^[0-9]{10}$/, {
    message: "Phone number must contain exactly 10 digits",
  })
  phone_number!: string;

  @IsString()
  @IsNotEmpty({ message: "Password is required" })
  @MinLength(8, {
    message: "Password must be at least 8 characters",
  })
  password!: string;

  @IsString()
  @IsNotEmpty({ message: "Confirm password is required" })
  @Validate(MatchPassword, ["password"], {
    message: "Passwords do not match",
  })
  confirm_password!: string;
}
