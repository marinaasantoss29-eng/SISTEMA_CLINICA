<?php

$servidor = "127.0.0.1";
$usuario = "root";
$senha = "123456";
$banco = "clinica_bem_estar";
$porta = 3306;

$conexao = mysqli_connect($servidor, $usuario, $senha, $banco, $porta);

if (!$conexao) {
    die("Erro ao conectar com o banco de dados: " . mysqli_connect_error());
}

mysqli_set_charset($conexao, "utf8");

?>