# Skill: Add API Endpoint

## When to use
When adding a new REST endpoint to the NestJS API.

## Steps

1. **Create or update module** in `apps/api/src/<feature>/`
   - `<feature>.module.ts` — register controller + service
   - `<feature>.controller.ts` — HTTP handling
   - `<feature>.service.ts` — business logic
   - `dto/<action>.dto.ts` — request validation

2. **DTO with validation**:
```typescript
import { IsString, IsOptional } from 'class-validator';

export class MyDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;
}
```

3. **Controller**:
```typescript
@Controller('api/<feature>')
export class MyController {
  constructor(private readonly service: MyService) {}

  @Post()
  async create(@Body() dto: MyDto) {
    return this.service.create(dto);
  }
}
```

4. **Register module** in `apps/api/src/app.module.ts`

5. **Add observability** — follow the `add-observability` skill
