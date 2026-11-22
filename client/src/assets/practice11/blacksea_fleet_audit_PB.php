<?php
/**
 * Student Name: Pavan Kumar Borra
 * Course: COMP-699-B CS Web Applications | Practice 11
 * Program Title: Black Sea Humanitarian Vessel & Port Telemetry Audit
 * Description: Evaluates humanitarian aid vessels across Black Sea ports using
 *              PHP multidimensional arrays, custom risk scoring, and JSON export.
 */

$vessels = [
    ["callsign" => "NPI-MV-01", "vessel" => "MV Danubia Relief", "port" => "Constanta, RO", "cargo_tons" => 420, "fuel_pct" => 88, "weather_idx" => 2],
    ["callsign" => "NPI-MV-02", "vessel" => "SS Odesa Hope", "port" => "Odesa, UA", "cargo_tons" => 610, "fuel_pct" => 54, "weather_idx" => 7],
    ["callsign" => "NPI-MV-03", "vessel" => "MV Batumi Star", "port" => "Batumi, GE", "cargo_tons" => 310, "fuel_pct" => 92, "weather_idx" => 3],
    ["callsign" => "NPI-MV-04", "vessel" => "RV Varna Beacon", "port" => "Varna, BG", "cargo_tons" => 280, "fuel_pct" => 41, "weather_idx" => 6]
];

function evaluateReadiness($fuel, $weather) {
    $score = ($fuel * 0.7) + ((10 - $weather) * 3);
    if ($score >= 75) return ["status" => "CLEARED", "score" => round($score, 1), "color" => "#15803d"];
    if ($score >= 55) return ["status" => "CAUTION", "score" => round($score, 1), "color" => "#d97706"];
    return ["status" => "HOLD IN PORT", "score" => round($score, 1), "color" => "#b91c1c"];
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Black Sea Maritime Telemetry Audit — PHP</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 30px; background: #f1f5f9; }
        table { width: 100%; border-collapse: collapse; background: #fff; }
        th, td { padding: 12px; border: 1px solid #cbd5e1; text-align: left; }
        th { background: #1e293b; color: #fff; }
    </style>
</head>
<body>
    <h2>Black Sea Humanitarian Corridor — Vessel Readiness Audit</h2>
    <table>
        <tr>
            <th>Callsign</th>
            <th>Vessel Name</th>
            <th>Origin Port</th>
            <th>Cargo (Tons)</th>
            <th>Fuel (%)</th>
            <th>Readiness Score</th>
            <th>Dispatch Clearance</th>
        </tr>
        <?php foreach ($vessels as $v): 
            $eval = evaluateReadiness($v['fuel_pct'], $v['weather_idx']);
        ?>
        <tr>
            <td><?php echo $v['callsign']; ?></td>
            <td><?php echo htmlspecialchars($v['vessel']); ?></td>
            <td><?php echo htmlspecialchars($v['port']); ?></td>
            <td><?php echo $v['cargo_tons']; ?> t</td>
            <td><?php echo $v['fuel_pct']; ?>%</td>
            <td><?php echo $eval['score']; ?> / 100</td>
            <td style="color: <?php echo $eval['color']; ?>; font-weight: bold;"><?php echo $eval['status']; ?></td>
        </tr>
        <?php endforeach; ?>
    </table>
</body>
</html>