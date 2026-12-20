
import { IsString, IsNotEmpty, MaxLength, IsOptional, IsBoolean } from "class-validator";

export class CreateTodoDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    title: string;

    @IsOptional()
    @IsBoolean()
    done: boolean;
}
