<?php
/**
 * Student Name: Pavan Kumar Borra
 * Course: COMP-699-B CS Web Applications (Fall 2026) | Practice 13
 * Program Title: MySQLi Database Connection & 5-Table Schema Diagnostic
 */

$db_host = "localhost";
$db_user = "pborra";          // Update to your csmysql username (or 'root' on local AVD)
$db_pass = "0063399";                // Enter your csmysql / MySQL Workbench password
$db_name = "pborra"; // Or your assigned student database on csmysql

mysqli_report(MYSQLI_REPORT_OFF);
$conn = @new mysqli($db_host, $db_user, $db_pass, $db_name);
$connected = ($conn && !$conn->connect_error);

$tablesChecked = ["regional_hubs", "class_president_candidates", "president_ballot_audit", "npi_diplomatic_projects", "project_rating_reviews"];
$tableCounts = [];
if ($connected) {
    foreach ($tablesChecked as $tbl) {
        $res = @$conn->query("SELECT COUNT(*) AS cnt FROM `$tbl`");
        $tableCounts[$tbl] = ($res && $row = $res->fetch_assoc()) ? $row['cnt'] . " rows" : "Not created yet";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Test MySQL Connection — Pavan Kumar Borra</title>
    <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; margin: 30px; background: #090d16; color: #f8fafc; }
        .card { max-width: 820px; margin: auto; background: #1e293b; padding: 28px; border-radius: 14px; border: 1px solid #334155; }
        .ok { background: #065f46; color: #d1fae5; padding: 14px; border-radius: 8px; font-weight: bold; }
        .warn { background: #78350f; color: #fef3c7; padding: 14px; border-radius: 8px; }
        table { width: 100%; border-collapse: collapse; margin-top: 16px; }
        th, td { padding: 10px 12px; border-bottom: 1px solid #334155; text-align: left; }
        th { background: #0f172a; color: #38bdf8; }
        .nav-links { margin-top: 20px; display: flex; gap: 16px; }
        a { color: #38bdf8; font-weight: bold; text-decoration: none; }
    </style>
</head>
<body>
<div class="card">
    <h2>MySQL Database Connection &amp; 5-Table Verification (Practice 13)</h2>
    <p><strong>Student:</strong> Pavan Kumar Borra | <strong>Host:</strong> <?php echo htmlspecialchars($db_host); ?> | <strong>Database:</strong> <?php echo htmlspecialchars($db_name); ?></p>

    <?php if ($connected): ?>
        <div class="ok">
            ✓ CONNECTION VERIFIED: Connected to MySQL v<?php echo htmlspecialchars($conn->server_info); ?> (<?php echo htmlspecialchars($conn->host_info); ?>).
        </div>
        <table>
            <tr><th>Relational Table Name</th><th>Record Status</th></tr>
            <?php foreach ($tableCounts as $name => $status): ?>
                <tr><td><code><?php echo $name; ?></code></td><td><?php echo htmlspecialchars($status); ?></td></tr>
            <?php endforeach; ?>
        </table>
        <?php $conn->close(); ?>
    <?php else: ?>
        <div class="warn">
            ⚠ CONNECTION NOTICE: <?php echo htmlspecialchars($conn->connect_error ?? "Configure csmysql credentials in test_mysql_connection_PB.php"); ?>
        </div>
    <?php endif; ?>

    <div class="nav-links">
        <a href="../../index.html">← Back to Nashua Peace Initiative</a>
        <a href="https://csmysql.campus.rivier.edu/webfolders/mmalita/index.html" target="_blank">← Back to COMP-699-B Class</a>
    </div>
</div>
</body>
</html>
