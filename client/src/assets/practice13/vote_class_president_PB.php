<?php
/**
 * Student Name: Pavan Kumar Borra
 * Course: COMP-699-B CS Web Applications (Fall 2026) | Practice 13
 * Program Title: Vote President of This Class (Stored Procedure sp_CastClassPresidentVote)
 */
session_start();

$conn = @new mysqli("localhost", "pborra", "0063399", "pborra");
$useDb = ($conn && !$conn->connect_error);

if (!isset($_SESSION['p13_candidates'])) {
    $_SESSION['p13_candidates'] = [
        ["candidate_id" => 1, "candidate_name" => "Pavan Kumar Borra", "degree_track" => "MS Computer Science (Rivier)", "manifesto_slogan" => "Full-Stack Civic Tech, Open Data & Black Sea Youth Diplomacy", "city_name" => "Nashua", "vote_count" => 24],
        ["candidate_id" => 2, "candidate_name" => "Elena Popescu", "degree_track" => "International Mediation Fellow", "manifesto_slogan" => "Cross-Border Maritime Corridors & Transparent Grant Governance", "city_name" => "Constanta", "vote_count" => 19],
        ["candidate_id" => 3, "candidate_name" => "Dr. Marcus Vance", "degree_track" => "Peace & Conflict Studies Lead", "manifesto_slogan" => "Academic Symposiums & Student-Led Community Mediation", "city_name" => "Nashua", "vote_count" => 15],
        ["candidate_id" => 4, "candidate_name" => "Taras Kovalenko", "degree_track" => "Environmental Security Cohort", "manifesto_slogan" => "Coastal Youth Exchange & Sustainable Port Cooperation", "city_name" => "Odesa", "vote_count" => 12]
    ];
}

$alert = "";
if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST["candidate_id"])) {
    $cid = intval($_POST["candidate_id"]);
    $voter = htmlspecialchars(trim($_POST["voter_label"] ?? "COMP-699-B Student"));
    if ($useDb) {
        $stmt = $conn->prepare("CALL sp_CastClassPresidentVote(?, ?)");
        $stmt->bind_param("is", $cid, $voter);
        $stmt->execute();
        $stmt->close();
        while ($conn->next_result()) {;}
        $alert = "✓ Ballot recorded in MySQL via CALL sp_CastClassPresidentVote($cid, '$voter').";
    } else {
        foreach ($_SESSION['p13_candidates'] as &$c) {
            if ($c['candidate_id'] === $cid) {
                $c['vote_count']++;
                $alert = "✓ Ballot recorded for " . htmlspecialchars($c['candidate_name']) . ".";
            }
        }
    }
}

$rows = $_SESSION['p13_candidates'];
if ($useDb) {
    $res = @$conn->query("CALL sp_GetElectionLeaderboard()");
    if ($res) {
        $rows = [];
        while ($r = $res->fetch_assoc()) { $rows[] = $r; }
    }
    $conn->close();
} else {
    usort($rows, fn($a, $b) => $b['vote_count'] <=> $a['vote_count']);
}
$total = array_sum(array_column($rows, 'vote_count'));
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Vote President of This Class — Pavan Kumar Borra</title>
    <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; margin: 30px; background: #f8fafc; color: #0f172a; }
        .wrap { max-width: 900px; margin: auto; background: #fff; padding: 28px; border-radius: 12px; border: 1px solid #cbd5e1; }
        .ok { background: #dcfce7; color: #14532d; padding: 12px; border-radius: 8px; margin-bottom: 16px; font-weight: bold; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }
        th { background: #0f172a; color: #fff; }
        button { background: #0d9488; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; font-weight: bold; cursor: pointer; }
    </style>
</head>
<body>
<div class="wrap">
    <h2>Vote President of This Class — COMP-699-B Election</h2>
    <p><strong>Student:</strong> Pavan Kumar Borra | <strong>Total Ballots:</strong> <?php echo $total; ?> | <strong>Mode:</strong> <?php echo $useDb ? "MySQL Stored Procedure" : "PHP Session"; ?></p>
    <?php if ($alert): ?><div class="ok"><?php echo $alert; ?></div><?php endif; ?>
    <table>
        <tr><th>Candidate</th><th>Hub</th><th>Manifesto Slogan</th><th>Votes</th><th>Cast Ballot</th></tr>
        <?php foreach ($rows as $r):
            $pct = $total > 0 ? round(($r['vote_count'] / $total) * 100, 1) : 0;
        ?>
        <tr>
            <td><strong><?php echo htmlspecialchars($r['candidate_name']); ?></strong><br><small><?php echo htmlspecialchars($r['degree_track']); ?></small></td>
            <td><?php echo htmlspecialchars($r['city_name']); ?></td>
            <td><?php echo htmlspecialchars($r['manifesto_slogan']); ?></td>
            <td><strong><?php echo $r['vote_count']; ?></strong> (<?php echo $pct; ?>%)</td>
            <td>
                <form method="POST" style="margin:0;">
                    <input type="hidden" name="candidate_id" value="<?php echo $r['candidate_id']; ?>">
                    <button type="submit">Vote</button>
                </form>
            </td>
        </tr>
        <?php endforeach; ?>
    </table>
</div>
</body>
</html>
