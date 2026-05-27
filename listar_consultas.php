<?php

$arquivo = "dados/consultas.json";

if (!file_exists($arquivo)) {
    echo "<h2>Nenhuma consulta encontrada.</h2>";
    echo "<a href='agendamento.html'>Voltar</a>";
    exit;
}

$dadosJson = file_get_contents($arquivo);
$consultas = json_decode($dadosJson, true);

if (empty($consultas)) {
    echo "<h2>Nenhuma consulta cadastrada.</h2>";
    echo "<a href='agendamento.html'>Voltar</a>";
    exit;
}

echo "<h1>Minhas Consultas</h1>";

foreach ($consultas as $consulta) {
    echo "<div style='border:1px solid #ccc; padding:10px; margin:10px;'>";
    echo "<p><strong>Especialidade:</strong> " . $consulta["especialidade"] . "</p>";
    echo "<p><strong>Médico:</strong> " . $consulta["medico"] . "</p>";
    echo "<p><strong>Data:</strong> " . $consulta["data"] . "</p>";
    echo "<p><strong>Horário:</strong> " . $consulta["horario"] . "</p>";
    echo "</div>";
}

echo "<a href='agendamento.html'>Voltar</a>";

?>