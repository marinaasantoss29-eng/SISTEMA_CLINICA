<?php

include("conexao.php");

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $nome = $_POST["nome"];
    $cpf = $_POST["cpf"];
    $telefone = $_POST["telefone"];
    $nascimento = $_POST["nascimento"];
    $email = $_POST["email"];
    $senha = $_POST["senha"];

    if (
        empty($nome) ||
        empty($cpf) ||
        empty($telefone) ||
        empty($nascimento) ||
        empty($email) ||
        empty($senha)
    ) {
        echo "Erro: preencha todos os campos.";
        exit;
    }

    $senhaCriptografada = password_hash($senha, PASSWORD_DEFAULT);

    $sqlUsuario = "INSERT INTO usuarios (nome, email, senha, tipo)
                   VALUES ('$nome', '$email', '$senhaCriptografada', 'paciente')";

    if (mysqli_query($conexao, $sqlUsuario)) {

        $idUsuario = mysqli_insert_id($conexao);

        $sqlPaciente = "INSERT INTO pacientes (id_usuario, cpf, telefone, data_nascimento)
                        VALUES ('$idUsuario', '$cpf', '$telefone', '$nascimento')";

        if (mysqli_query($conexao, $sqlPaciente)) {
            header("Location: agendamento.html");
            exit;
        } else {
            echo "Erro ao cadastrar paciente: " . mysqli_error($conexao);
        }

    } else {
        echo "Erro ao cadastrar usuário: " . mysqli_error($conexao);
    }

} else {
    echo "Acesso inválido.";
}

?>