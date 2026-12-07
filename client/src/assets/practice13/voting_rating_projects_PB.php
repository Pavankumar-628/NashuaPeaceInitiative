<?php
/**
 * Student Name: Pavan Kumar Borra
 * Course: COMP-699-B CS Web Applications (Fall 2026) | Practice 13
 * Program Title: NPI Diplomatic Projects Voting & 5-Star Rating System
 */
session_start();

$conn = @new mysqli("localhost", "pborra", "0063399", "pborra");
$useDb = ($conn && !$conn->connect_error);

if (!isset($_SESSION['p13_projects'])) {
    $_SESSION['p13_projects'] = [
        ["project_id" => 1, "project_code" => "NPI-101", "project_title" => "Black Sea Youth Diplomacy & Coding Exchange", "city_name" => "Constanta", "total_stars" => 48, "rating_count" => 10],
        ["project_id" => 2, "project_code" => "NPI-102", "project_title" => "Greater Nashua Community Mediation Clinics", "city_name" => "Nashua", "total_stars" => 39, "rating_count" => 8],
        ["project_id" => 3, "project_code" => "NPI-103", "project_title" => "Humanitarian Maritime Logistics Corridor", "city_name" => "Odesa", "total_stars" => 57, "rating_count" => 12],
        ["project_id" => 4, "project_code" => "NPI-104", "project_title" => "Caucasus-Black Sea Environmental Peace Forum", "city_name" => "Batumi", "total_stars" => 31, "rating_count" => 7]
    ];
}

$msg = "";
if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST["project_id"], $_POST["stars"])) {
    $pid = intval($_POST["project_id"]);
    $stars = max(1, min(5, intval($_POST["stars"])));
    $reviewer = htmlspecialchars(trim($_POST["reviewer"] ?? "COMP-699-B Reviewer"));
    $comment = htmlspecialchars(trim($_POST["comment"] ?? "Evaluated via Practice 13 portal."));

    if ($useDb) {
        $stmt = $conn->prepare("CALL sp_SubmitProjectRating(?, ?, ?, ?)");
        $stmt->bind_param("isis", $pid, $reviewer, $stars, $comment);
        $stmt->execute();
        $stmt->close();
        while ($conn->next_result()) {;}
        $msg = "✓ Saved $stars-star review via CALL sp_SubmitProjectRating($pid, '$reviewer', $stars).";
    } else {
        foreach ($_SESSION['p13_projects'] as &$p) {
            if ($p['project_id'] === $pid) {
                $p['total_stars'] += $stars;
                $p['rating_count']++;
                $msg = "✓ Submitted $stars-star rating for " . htmlspecialchars($p['project_code']) . ".";
            }
        }
    }
}

$projects = $_SESSION['p13_projects'];
if ($useDb) {
    $res = @$conn->query("CALL sp_GetProjectRatingsSummary()");
    if ($res) {
        $projects = [];
        while ($r = $res->fetch_assoc()) { $projects[] = $r; }
    }
    $conn->close();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Voting &amp; Rating System — Pavan Kumar Borra</title>
    <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; margin: 30px; background: #f8fafc; color: #0f172a; }
        .wrap { max-width: 920px; margin: auto; background: #fff; padding: 28px; border-radius: 12px; border: 1px solid #cbd5e1; }
        .info { background: #e0f2fe; color: #075985; padding: 12px; border-radius: 8px; margin-bottom: 16px; font-weight: bold; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }
        th { background: #1e293b; color: #fff; }
        select, button { padding: 6px 10px; border-radius: 6px; }
        button { background: #0284c7; color: #fff; border: none; font-weight: bold; cursor: pointer; }
    </style>
</head>
<body>
<div class="wrap">
    <h2>NPI Diplomatic Projects — Voting &amp; 5-Star Rating</h2>
    <p><strong>Student:</strong> Pavan Kumar Borra</p>
    <?php if ($msg): ?><div class="info"><?php echo $msg; ?></div><?php endif; ?>
    <table>
        <tr><th>Code</th><th>Project Title</th><th>Hub</th><th>Average Rating</th><th>Rate (1–5)</th></tr>
        <?php foreach ($projects as $p):
            $avg = $p['rating_count'] > 0 ? round($p['total_stars'] / $p['rating_count'], 2) : 0;
        ?>
        <tr>
            <td><strong><?php echo htmlspecialchars($p['project_code']); ?></strong></td>
            <td><?php echo htmlspecialchars($p['project_title']); ?></td>
            <td><?php echo htmlspecialchars($p['city_name']); ?></td>
            <td><strong>★ <?php echo number_format($avg, 2); ?> / 5.00</strong> (<?php echo $p['rating_count']; ?> votes)</td>
            <td>
                <form method="POST" style="display:flex; gap:6px; margin:0;">
                    <input type="hidden" name="project_id" value="<?php echo $p['project_id']; ?>">
                    <select name="stars">
                        <option value="5">★★★★★ (5)</option>
                        <option value="4">★★★★☆ (4)</option>
                        <option value="3">★★★☆☆ (3)</option>
                        <option value="2">★★☆☆☆ (2)</option>
                        <option value="1">★☆☆☆☆ (1)</option>
                    </select>
                    <button type="submit">Rate</button>
                </form>
            </td>
        </tr>
        <?php endforeach; ?>
    </table>
</div>
</body>
</html>
