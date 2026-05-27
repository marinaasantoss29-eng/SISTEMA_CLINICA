function mostrarDescricao() {
    const especialidade = document.getElementById("especialidade").value;
    const descricao = document.getElementById("descricao");

    if (especialidade === "clinica") {
        descricao.textContent = "Clínica Geral: atendimento inicial para avaliação da saúde e sintomas gerais.";
    } else if (especialidade === "cardiologia") {
        descricao.textContent = "Cardiologia: cuida da saúde do coração e da circulação.";
    } else if (especialidade === "pediatria") {
        descricao.textContent = "Pediatria: atendimento voltado à saúde de crianças e adolescentes.";
    } else if (especialidade === "dermatologia") {
        descricao.textContent = "Dermatologia: trata cuidados com a pele, cabelos e unhas.";
    } else if (especialidade === "ginecologia") {
        descricao.textContent = "Ginecologia: atendimento voltado à saúde da mulher.";
    } else if (especialidade === "ortopedia") {
        descricao.textContent = "Ortopedia: cuida de ossos, músculos, articulações e coluna.";
    } else if (especialidade === "oftalmologia") {
        descricao.textContent = "Oftalmologia: atendimento relacionado à visão e saúde dos olhos.";
    } else if (especialidade === "neurologia") {
        descricao.textContent = "Neurologia: cuida do sistema nervoso, cérebro, nervos e coluna.";
    } else {
        descricao.textContent = "Selecione uma especialidade para ver uma breve descrição.";
    }
}
const formCadastro = document.getElementById("formCadastro");

if (formCadastro) {
    formCadastro.addEventListener("submit", function(event) {
        event.preventDefault();

        const nome = document.getElementById("nome").value;
        const cpf = document.getElementById("cpf").value;
        const telefone = document.getElementById("telefone").value;
        const nascimento = document.getElementById("nascimento").value;
        const email = document.getElementById("email").value;
        const senha = document.getElementById("senha").value;

        const mensagem = document.getElementById("mensagemCadastro");
        const btnAgendamento = document.getElementById("btnAgendamento");

        if (
            nome === "" ||
            cpf === "" ||
            telefone === "" ||
            nascimento === "" ||
            email === "" ||
            senha === ""
        ) {
            mensagem.textContent = "Erro: preencha todos os campos para realizar o cadastro.";
            mensagem.className = "erro";
            btnAgendamento.style.display = "none";
        } else {
            mensagem.textContent = "Cadastro realizado com sucesso!";
            mensagem.className = "sucesso";
            btnAgendamento.style.display = "block";
        }
    });
}
const agendaMedicos = {
    "Dr. João Silva": {
        especialidade: "clinica",
        datas: {
            "2026-05-20": ["08:00", "09:00", "10:00"],
            "2026-05-22": ["14:00", "15:00"]
        }
    },

    "Dra. Ana Paula": {
        especialidade: "clinica",
        datas: {
            "2026-05-25": ["08:30", "09:30", "10:30"],
            "2026-05-27": ["13:00", "14:00"]
        }
    },

    "Dra. Maria Souza": {
        especialidade: "cardiologia",
        datas: {
            "2026-05-21": ["09:00", "10:00", "11:00"],
            "2026-05-23": ["13:00", "14:00", "15:00"]
        }
    },

    "Dr. Paulo Henrique": {
        especialidade: "cardiologia",
        datas: {
            "2026-05-28": ["08:00", "09:00"],
            "2026-05-30": ["15:00", "16:00"]
        }
    },

    "Dr. Carlos Mendes": {
        especialidade: "pediatria",
        datas: {
            "2026-05-24": ["08:00", "08:30", "09:00"],
            "2026-05-26": ["10:00", "10:30", "11:00"]
        }
    },

    "Dra. Larissa Costa": {
        especialidade: "pediatria",
        datas: {
            "2026-05-22": ["13:30", "14:30", "15:30"],
            "2026-05-29": ["08:00", "09:00"]
        }
    },

    "Dra. Fernanda Lima": {
        especialidade: "dermatologia",
        datas: {
            "2026-05-25": ["14:00", "15:00", "16:00"],
            "2026-05-27": ["09:00", "10:00"]
        }
    },

    "Dr. Gustavo Almeida": {
        especialidade: "dermatologia",
        datas: {
            "2026-05-21": ["08:00", "09:00"],
            "2026-05-28": ["13:00", "14:00"]
        }
    },

    "Dra. Juliana Alves": {
        especialidade: "ginecologia",
        datas: {
            "2026-05-28": ["08:00", "09:00", "10:00"],
            "2026-05-30": ["14:00", "15:00"]
        }
    },

    "Dra. Patrícia Moraes": {
        especialidade: "ginecologia",
        datas: {
            "2026-05-22": ["09:30", "10:30"],
            "2026-05-26": ["13:00", "14:00", "15:00"]
        }
    },

    "Dr. Ricardo Nunes": {
        especialidade: "ortopedia",
        datas: {
            "2026-05-21": ["13:00", "14:00"],
            "2026-05-24": ["09:00", "10:00"]
        }
    },

    "Dra. Renata Barbosa": {
        especialidade: "ortopedia",
        datas: {
            "2026-05-27": ["08:00", "09:00", "10:00"],
            "2026-05-31": ["14:00", "15:00"]
        }
    },

    "Dra. Camila Rocha": {
        especialidade: "neurologia",
        datas: {
            "2026-05-26": ["08:00", "09:00"],
            "2026-05-27": ["15:00", "16:00"]
        }
    },

    "Dr. André Vieira": {
        especialidade: "neurologia",
        datas: {
            "2026-05-23": ["10:00", "11:00"],
            "2026-05-29": ["13:00", "14:00"]
        }
    },

    "Dr. Felipe Martins": {
        especialidade: "oftalmologia",
        datas: {
            "2026-05-22": ["10:00", "11:00"],
            "2026-05-25": ["14:00", "15:00"]
        }
    },

    "Dra. Helena Castro": {
        especialidade: "oftalmologia",
        datas: {
            "2026-05-24": ["08:00", "09:00"],
            "2026-05-28": ["15:00", "16:00"]
        }
    },

    "Dra. Beatriz Lima": {
        especialidade: "psicologia",
        datas: {
            "2026-05-23": ["08:00", "09:00", "10:00"],
            "2026-05-29": ["14:00", "15:00"]
        }
    },

    "Dr. Marcelo Teixeira": {
        especialidade: "psicologia",
        datas: {
            "2026-05-21": ["13:00", "14:00"],
            "2026-05-30": ["09:00", "10:00"]
        }
    },

    "Dra. Simone Duarte": {
        especialidade: "endocrinologia",
        datas: {
            "2026-05-22": ["08:00", "09:00"],
            "2026-05-26": ["14:00", "15:00"]
        }
    },

    "Dr. Roberto Farias": {
        especialidade: "endocrinologia",
        datas: {
            "2026-05-27": ["10:00", "11:00"],
            "2026-05-31": ["13:00", "14:00"]
        }
    },

    "Dr. Eduardo Ramos": {
        especialidade: "urologia",
        datas: {
            "2026-05-24": ["09:00", "10:00"],
            "2026-05-29": ["15:00", "16:00"]
        }
    },

    "Dr. Vinícius Lopes": {
        especialidade: "urologia",
        datas: {
            "2026-05-25": ["08:00", "09:00"],
            "2026-05-30": ["13:00", "14:00"]
        }
    },

    "Dra. Aline Martins": {
        especialidade: "nutricao",
        datas: {
            "2026-05-21": ["08:00", "09:00", "10:00"],
            "2026-05-28": ["14:00", "15:00"]
        }
    },

    "Dra. Carla Menezes": {
        especialidade: "nutricao",
        datas: {
            "2026-05-23": ["13:00", "14:00"],
            "2026-05-27": ["09:00", "10:00"]
        }
    },

    "Dra. Mariana Torres": {
        especialidade: "fonoaudiologia",
        datas: {
            "2026-05-22": ["10:00", "11:00"],
            "2026-05-26": ["15:00", "16:00"]
        }
    },

    "Dr. Lucas Ferreira": {
        especialidade: "fonoaudiologia",
        datas: {
            "2026-05-24": ["08:30", "09:30"],
            "2026-05-31": ["13:30", "14:30"]
        }
    },

    "Dr. Nelson Andrade": {
        especialidade: "geriatria",
        datas: {
            "2026-05-25": ["09:00", "10:00"],
            "2026-05-28": ["14:00", "15:00"]
        }
    },

    "Dra. Vera Campos": {
        especialidade: "geriatria",
        datas: {
            "2026-05-21": ["08:00", "09:00"],
            "2026-05-30": ["10:00", "11:00"]
        }
    },

    "Dr. Bruno Carvalho": {
        especialidade: "fisioterapia",
        datas: {
            "2026-05-23": ["08:00", "09:00", "10:00"],
            "2026-05-27": ["13:00", "14:00"]
        }
    },

    "Dra. Sabrina Oliveira": {
        especialidade: "fisioterapia",
        datas: {
            "2026-05-24": ["14:00", "15:00"],
            "2026-05-29": ["09:00", "10:00"]
        }
    }
};

const especialidadeAgendamento = document.getElementById("especialidadeAgendamento");
const medicoAgendamento = document.getElementById("medicoAgendamento");
const dataAgendamento = document.getElementById("dataAgendamento");
const horarioAgendamento = document.getElementById("horarioAgendamento");
const formAgendamento = document.getElementById("formAgendamento");

function formatarData(data) {
    const partes = data.split("-");
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

if (especialidadeAgendamento) {
    especialidadeAgendamento.addEventListener("change", function () {
        const especialidadeSelecionada = especialidadeAgendamento.value;

        medicoAgendamento.innerHTML = '<option value="">Selecione um médico</option>';
        dataAgendamento.innerHTML = '<option value="">Selecione um médico primeiro</option>';
        horarioAgendamento.innerHTML = '<option value="">Selecione uma data primeiro</option>';

        for (let medico in agendaMedicos) {
            if (agendaMedicos[medico].especialidade === especialidadeSelecionada) {
                medicoAgendamento.innerHTML += `<option value="${medico}">${medico}</option>`;
            }
        }
    });
}

if (medicoAgendamento) {
    medicoAgendamento.addEventListener("change", function () {
        const medicoSelecionado = medicoAgendamento.value;

        dataAgendamento.innerHTML = '<option value="">Selecione uma data disponível</option>';
        horarioAgendamento.innerHTML = '<option value="">Selecione uma data primeiro</option>';

        if (medicoSelecionado !== "") {
            const datas = agendaMedicos[medicoSelecionado].datas;

            for (let data in datas) {
                dataAgendamento.innerHTML += `
                    <option value="${data}">
                        ${formatarData(data)}
                    </option>
                `;
            }
        }
    });
}

if (dataAgendamento) {
    dataAgendamento.addEventListener("change", function () {
        const medicoSelecionado = medicoAgendamento.value;
        const dataSelecionada = dataAgendamento.value;

        horarioAgendamento.innerHTML = '<option value="">Selecione um horário disponível</option>';

        if (medicoSelecionado !== "" && dataSelecionada !== "") {
            const horarios = agendaMedicos[medicoSelecionado].datas[dataSelecionada];

            horarios.forEach(function (horario) {
                horarioAgendamento.innerHTML += `<option value="${horario}">${horario}</option>`;
            });
        }
    });
}

if (formAgendamento) {
    formAgendamento.addEventListener("submit", function (event) {
        event.preventDefault();

        const mensagem = document.getElementById("mensagemAgendamento");

        if (
        especialidadeAgendamento.value === "" ||
        medicoAgendamento.value === "" ||
        dataAgendamento.value === "" ||
        horarioAgendamento.value === ""
        ){

        window.location.href = "erro-agendamento.html";

        } else {
            const consulta = {
    paciente: "Paciente cadastrado",
    especialidade: especialidadeAgendamento.options[especialidadeAgendamento.selectedIndex].text,
    medico: medicoAgendamento.value,
    data: dataAgendamento.value,
    horario: horarioAgendamento.value,
    status: "Confirmada"
};

let consultas = JSON.parse(localStorage.getItem("consultas")) || [];

consultas.push(consulta);

localStorage.setItem("consultas", JSON.stringify(consultas));

window.location.href = "confirmacao.html";
        }
    });
}
const formLogin = document.getElementById("formLogin");

if (formLogin) {
    formLogin.addEventListener("submit", function(event) {
        event.preventDefault();

        const tipoUsuario = document.getElementById("tipoUsuario").value;

        if (tipoUsuario === "medico") {
            window.location.href = "medico.html";
        } else if (tipoUsuario === "paciente") {
            window.location.href = "paciente.html";
        } else if (tipoUsuario === "recepcionista") {
            window.location.href = "recepcionista.html";
        } else if (tipoUsuario === "administrador") {
            window.location.href = "administrador.html";
        }
    });
}
const listaConsultasMedico = document.getElementById("listaConsultasMedico");
const listaPacientesMedico = document.getElementById("listaPacientesMedico");
const totalConsultas = document.getElementById("totalConsultas");
const totalPacientes = document.getElementById("totalPacientes");

if (listaConsultasMedico) {
    const consultas = JSON.parse(localStorage.getItem("consultas")) || [];

    const medicoLogado = "Dra. Maria Souza";

    const consultasDoMedico = consultas.filter(function(consulta) {
        return consulta.medico === medicoLogado;
    });

    totalConsultas.textContent = consultasDoMedico.length;
    totalPacientes.textContent = consultasDoMedico.length;

    if (consultasDoMedico.length === 0) {
        listaConsultasMedico.innerHTML = `
            <p class="sem-consulta">Nenhuma consulta agendada no momento.</p>
        `;

        listaPacientesMedico.innerHTML = `
            <p class="sem-consulta">Nenhum paciente vinculado no momento.</p>
        `;
    } else {
        consultasDoMedico.forEach(function(consulta) {
            listaConsultasMedico.innerHTML += `
                <div class="consulta-detalhada">
                    <div>
                        <h3>${consulta.paciente}</h3>
                        <p><strong>Especialidade:</strong> ${consulta.especialidade}</p>
                        <p><strong>Data:</strong> ${formatarData(consulta.data)}</p>
                        <p><strong>Horário:</strong> ${consulta.horario}</p>
                    </div>

                    <span class="status confirmado">${consulta.status}</span>
                </div>
            `;

            listaPacientesMedico.innerHTML += `
                <div class="paciente-card">
                    <h3>${consulta.paciente}</h3>
                    <p><strong>Consulta:</strong> ${consulta.especialidade}</p>
                    <p><strong>Data:</strong> ${formatarData(consulta.data)} às ${consulta.horario}</p>
                </div>
            `;
        });
    }
}
const listaConsultasRecepcao = document.getElementById("listaConsultasRecepcao");
const listaPacientesRecepcao = document.getElementById("listaPacientesRecepcao");
const consultasHojeRecepcao = document.getElementById("consultasHojeRecepcao");
const pacientesHojeRecepcao = document.getElementById("pacientesHojeRecepcao");
const consultasPendentes = document.getElementById("consultasPendentes");
const agendaRecepcao = document.getElementById("agendaRecepcao");

if (listaConsultasRecepcao) {

    const consultas = JSON.parse(localStorage.getItem("consultas")) || [];

    consultasHojeRecepcao.textContent = consultas.length;
    pacientesHojeRecepcao.textContent = consultas.length;
    consultasPendentes.textContent = 0;

    if (consultas.length > 0) {

        agendaRecepcao.innerHTML = "";

        consultas.forEach(function(consulta) {

            listaConsultasRecepcao.innerHTML += `
                <div class="consulta-detalhada">
                    <div>
                        <h3>${consulta.paciente}</h3>

                        <p><strong>Médico:</strong> ${consulta.medico}</p>

                        <p><strong>Especialidade:</strong> ${consulta.especialidade}</p>

                        <p><strong>Data:</strong> ${formatarData(consulta.data)}</p>

                        <p><strong>Horário:</strong> ${consulta.horario}</p>
                    </div>

                    <span class="status confirmado">
                        ${consulta.status}
                    </span>
                </div>
            `;

            listaPacientesRecepcao.innerHTML += `
                <div class="paciente-card">
                    <h3>${consulta.paciente}</h3>

                    <p><strong>Médico:</strong> ${consulta.medico}</p>

                    <p><strong>Consulta:</strong> ${consulta.especialidade}</p>
                </div>
            `;

            agendaRecepcao.innerHTML += `
                <div class="agenda-disponivel">
                    <p>
                        <strong>${formatarData(consulta.data)}</strong>
                        - ${consulta.horario}
                        - ${consulta.medico}
                    </p>
                </div>
            `;
        });
    }
}
const formCadastroRecepcao = document.getElementById("formCadastroRecepcao");

if (formCadastroRecepcao) {
    formCadastroRecepcao.addEventListener("submit", function(event) {
        event.preventDefault();

        const nome = document.getElementById("nomeRecepcao").value;
        const cpf = document.getElementById("cpfRecepcao").value;
        const telefone = document.getElementById("telefoneRecepcao").value;
        const nascimento = document.getElementById("nascimentoRecepcao").value;
        const email = document.getElementById("emailRecepcao").value;

        const mensagem = document.getElementById("mensagemCadastroRecepcao");

        if (
            nome === "" ||
            cpf === "" ||
            telefone === "" ||
            nascimento === "" ||
            email === ""
        ) {
            mensagem.style.display = "block";
            mensagem.className = "erro";
            mensagem.textContent = "Erro: preencha todos os dados do paciente.";
        } else {
            const paciente = {
                nome: nome,
                cpf: cpf,
                telefone: telefone,
                nascimento: nascimento,
                email: email
            };

            let pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

            pacientes.push(paciente);

            localStorage.setItem("pacientes", JSON.stringify(pacientes));

            mensagem.style.display = "block";
            mensagem.className = "sucesso";
            mensagem.textContent = "Paciente cadastrado com sucesso!";

            formCadastroRecepcao.reset();
        }
    });
}
const listaConsultasAdmin = document.getElementById("listaConsultasAdmin");
const listaPacientesAdmin = document.getElementById("listaPacientesAdmin");
const totalConsultasAdmin = document.getElementById("totalConsultasAdmin");
const totalPacientesAdmin = document.getElementById("totalPacientesAdmin");
const consultasConfirmadasAdmin = document.getElementById("consultasConfirmadasAdmin");
const relatorioConsultas = document.getElementById("relatorioConsultas");
const relatorioPacientes = document.getElementById("relatorioPacientes");

if (listaConsultasAdmin) {
    const consultas = JSON.parse(localStorage.getItem("consultas")) || [];
    const pacientes = JSON.parse(localStorage.getItem("pacientes")) || [];

    totalConsultasAdmin.textContent = consultas.length;
    totalPacientesAdmin.textContent = pacientes.length;
    consultasConfirmadasAdmin.textContent = consultas.length;

    relatorioConsultas.textContent = consultas.length;
    relatorioPacientes.textContent = pacientes.length;

    if (consultas.length > 0) {
        listaConsultasAdmin.innerHTML = "";

        consultas.forEach(function(consulta) {
            listaConsultasAdmin.innerHTML += `
                <div class="consulta-detalhada">
                    <div>
                        <h3>${consulta.paciente}</h3>
                        <p><strong>Médico:</strong> ${consulta.medico}</p>
                        <p><strong>Especialidade:</strong> ${consulta.especialidade}</p>
                        <p><strong>Data:</strong> ${formatarData(consulta.data)}</p>
                        <p><strong>Horário:</strong> ${consulta.horario}</p>
                    </div>

                    <span class="status confirmado">
                        ${consulta.status}
                    </span>
                </div>
            `;
        });
    }

    if (pacientes.length > 0) {
        listaPacientesAdmin.innerHTML = "";

        pacientes.forEach(function(paciente) {
            listaPacientesAdmin.innerHTML += `
                <div class="paciente-card">
                    <h3>${paciente.nome}</h3>
                    <p><strong>CPF:</strong> ${paciente.cpf}</p>
                    <p><strong>Telefone:</strong> ${paciente.telefone}</p>
                    <p><strong>Email:</strong> ${paciente.email}</p>
                </div>
            `;
        });
    }
}
