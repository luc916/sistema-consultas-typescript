// Importações

import { Especialidade } from './types/especialidade';
import { Paciente } from './types/paciente';
import { StatusConsulta } from './types/statusConsulta';
import { Medico } from './interfaces/medico';
import { Consulta } from './interfaces/consulta';

// DADOS BASE //

    //Especialidade

const cardiologia: Especialidade = {
    id: 1,
    nome: "Cardiologia",
};

const ortopedia: Especialidade = {
    id: 2,
    nome: "Ortopedia",
};

const pediatria: Especialidade = {
    id: 3,
    nome: "Pediatria",
};

    // Médicos

const medico1: Medico = {
    id: 1,
    nome: "Dr. Mauricio Souza",
    crm: "CRM67676",
    especialidade: cardiologia,
    ativo: true,
};

const medico2: Medico = {
    id: 2,
    nome: "Dra. Sandra Alessandra",
    crm: "CRM12345",
    especialidade: ortopedia,
    ativo: true,
};

const medico3: Medico = {
    id: 3,
    nome: "Dr Roberto Silva",
    crm: "CRM54321",
    especialidade: pediatria,
    ativo: true,
};

    // Pacientes

const paciente1: Paciente = {
    id: 1,
    nome: "Cassio Ceni",
    cpf: "123.456.789-00",
    email: "cassio@ceni.com",
};

const paciente2: Paciente = {
    id: 2,
    nome: "Hugo Souza",
    cpf: "123.789.456-00",
    email: "hugo@gmail.com",
};

const paciente3: Paciente = {
    id: 3,
    nome: "Bruno Silva",
    cpf: "987.654.321-00",
    email: "bruno.silva@gmail.com",
};

// Criar consulta

function criarConsulta(
    id: number,
    medico: Medico,
    paciente: Paciente,
    data: Date,
    valor: number,
): Consulta {
    return {
        id,
        medico,
        paciente,
        data,
        valor,
        status: "agendada",
    };
}

// Confirmar consulta

function confirmarConsulta(consulta: Consulta): Consulta {
    return{
        ...consulta,
        status: "confirmada",
    };
}

// Cancelar consulta

function cancelarConsulta(consulta: Consulta): Consulta | null {
    if (consulta.status === "realizada") {
        return null;
    }
    return {
        ...consulta,
        status: "cancelada",
    };
}

// Exibir consulta

function exibirConsulta(consulta: Consulta): string{
    const valorFormatado = consulta.valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
    return `
Consulta #${consulta.id}
Médico: ${consulta.medico.nome}
Paciente: ${consulta.paciente.nome}
Especialidade: ${consulta.medico.especialidade.nome}
Data: ${consulta.data.toLocaleDateString("pt-BR")}
Valor: ${valorFormatado}
Status: ${consulta.status}
`;
}

const consulta1 = criarConsulta(
    1,
    medico1,
    paciente1,
    new Date(),
    350
);

const consulta2 = criarConsulta(
    2,
    medico2,
    paciente2,
    new Date(),
    670
);

const consulta3 = criarConsulta(
    3,
    medico3,
    paciente3,
    new Date(),
    150
);

const consulta4 = criarConsulta(
    4,
    medico1,
    paciente2,
    new Date(),
    300
);
const consulta5 = criarConsulta(
    5,
    medico2,
    paciente3,
    new Date(),
    500
);

const consultaConfirmada = confirmarConsulta(consulta1);
console.log("=== CONSULTA CONFIRMADA ===");
console.log(exibirConsulta(consultaConfirmada));
