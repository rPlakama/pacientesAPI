import { Controller, Get, Post, Body, Param } from "@nestjs/common";
import { PacienteService } from "./paciente.service";
import type { Paciente } from "./paciente.interface";

@Controller("paciente")
export class PacienteController {
  constructor(private readonly pacienteService: PacienteService) { }

  @Post()
  cadastrar(@Body() paciente: Paciente): Paciente {
    return this.pacienteService.cadastrar(paciente);
  }

  @Get()
  listarTodos(): Paciente[] {
    return this.pacienteService.listarTodos();
  }

  @Get(":cpf")
  buscarPorCpf(@Param("cpf") cpf: string): Paciente | undefined {
    return this.pacienteService.buscarPorCpf(cpf);
  }
}
