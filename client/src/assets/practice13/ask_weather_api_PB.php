<?php
/**
 * Student Name: Pavan Kumar Borra
 * Course: COMP-699-B CS Web Applications (Fall 2026) | Practice 13
 * Program Title: Ask for Weather REST API Demo (Open-Meteo JSON Telemetry)
 */
$hubs = [
    "nashua"    => ["name" => "Nashua, NH (Rivier University)", "lat" => 42.7654, "lon" => -71.4676],
    "constanta" => ["name" => "Constanta, Romania (Black Sea)", "lat" => 44.1598, "lon" => 28.6348],
    "odesa"     => ["name" => "Odesa, Ukraine (Black Sea)", "lat" => 46.4825, "lon" => 30.7233],
    "batumi"    => ["name" => "Batumi, Georgia (Black Sea)", "lat" => 41.6168, "lon" => 41.6367]
];
$key = $_GET['hub'] ?? 'nashua';
if (!isset($hubs[$key])) { $key = 'nashua'; }
$hub = $hubs[$key];
$url = "https://api.open-meteo.com/v1/forecast?latitude={$hub['lat']}&longitude={$hub['lon']}&current_weather=true&temperature_unit=fahrenheit&windspeed_unit=mph";
$raw = @file_get_contents($url);
$json = $raw ? json_decode($raw, true) : null;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Ask for Weather API — Pavan Kumar Borra</title>
    <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; margin: 30px; background: #0f172a; color: #f8fafc; }
        .card { max-width: 720px; margin: auto; background: #1e293b; padding: 26px; border-radius: 12px; }
        select, button { padding: 10px 14px; border-radius: 6px; font-size: 14px; }
        button { background: #facc15; color: #0f172a; font-weight: bold; border: none; cursor: pointer; }
    </style>
</head>
<body>
<div class="card">
    <h2>Ask for Weather — Live Open-Meteo API (Pavan Kumar Borra)</h2>
    <form method="GET" style="display:flex; gap:10px; margin-bottom:18px;">
        <select name="hub">
            <?php foreach ($hubs as $k => $v): ?>
                <option value="<?php echo $k; ?>" <?php echo $k === $key ? 'selected' : ''; ?>><?php echo htmlspecialchars($v['name']); ?></option>
            <?php endforeach; ?>
        </select>
        <button type="submit">Ask for Weather</button>
    </form>
    <?php if ($json && isset($json['current_weather'])): $cw = $json['current_weather']; ?>
        <p><strong>Location:</strong> <?php echo htmlspecialchars($hub['name']); ?></p>
        <p><strong>Temperature:</strong> <?php echo $cw['temperature']; ?> °F | <strong>Wind:</strong> <?php echo $cw['windspeed']; ?> mph</p>
        <p><strong>Observation Time (UTC):</strong> <?php echo htmlspecialchars($cw['time']); ?></p>
    <?php else: ?>
        <p>Server outbound HTTP restricted; use the Angular client-side Weather API button for direct browser fetch.</p>
    <?php endif; ?>
</div>
</body>
</html>