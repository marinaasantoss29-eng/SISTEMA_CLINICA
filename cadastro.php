<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $nome = $_POST["nome"] ?? "";
    $cpf = $_POST["cpf"] ?? "";
    $telefone = $_POST["telefone"] ?? "";
    $nascimento = $_POST["nascimento"] ?? "";
    $email = $_POST["email"] ?? "";
    $senha = $_POST["senha"] ?? "";

    if (
        empty($nome) ||
        empty($cpf) ||
        empty($telefone) ||
        empty($nascimento) ||
        empty($email) ||
        empty($senha)
    ) {
        echo "Erro: preencher todos os campos.";
        exit;
    }

    $arquivo = "dados/pacientes.json";

    $dadosJson = file_get_contents($arquivo);
    $pacientes = json_decode($dadosJson, true);

    $novoPaciente = [
        "nome" => $nome,
        "cpf" => $cpf,
        "telefone" => $telefone,
        "nascimento" => $nascimento,
        "email" => $email,
        "senha" => password_hash($senha, PASSWORD_DEFAULT)
    ];

    $pacientes[] = $novoPaciente;

    file_put_contents($arquivo, json_encode($pacientes, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

    header("Location: agendamento.html");
    exit;

} else {
    echo "Acesso inválido.";
}

?>