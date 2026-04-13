import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ScenarioService } from './scenario.service';
import { RunScenarioDto } from './dto/run-scenario.dto';

@Controller('api/scenarios')
export class ScenarioController {
  constructor(private readonly scenarioService: ScenarioService) {}

  @Post()
  async runScenario(@Body() dto: RunScenarioDto) {
    return this.scenarioService.run(dto);
  }

  @Get()
  async listRuns() {
    return this.scenarioService.listRuns();
  }

  @Get('types')
  async listTypes() {
    return this.scenarioService.listScenarioTypes();
  }

  @Get(':id')
  async getRun(@Param('id') id: string) {
    return this.scenarioService.getRun(id);
  }
}
