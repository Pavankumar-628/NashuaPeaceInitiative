<?php
/**
 * Student Name: Pavan Kumar Borra
 * Course: COMP-699-B CS Web Applications | Practice 11
 * Program Title: Diplomatic Dispatch Cipher & Integrity Checksum Generator
 * Description: Demonstrates PHP string manipulation, Caesar shift encoding,
 *              and SHA-256 verification digests for Black Sea diplomatic memos.
 */

function caesarShift($text, $shift) {
    $result = "";
    $shift = (($shift % 26) + 26) % 26;
    for ($i = 0; $i < strlen($text); $i++) {
        $ch = $text[$i];
        if (ctype_upper($ch)) {
            $result .= chr(((ord($ch) - 65 + $shift) % 26) + 65);
        } elseif (ctype_lower($ch)) {
            $result .= chr(((ord($ch) - 97 + $shift) % 26) + 97);
        } else {
            $result .= $ch;
        }
    }
    return $result;
}

$message = $_POST['dispatch_text'] ?? "Black Sea Maritime Corridor Summit Confirmed for November 2026.";
$shiftKey = intval($_POST['shift_key'] ?? 5);
$encoded = caesarShift($message, $shiftKey);
$sha256Digest = hash('sha256', $message);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Diplomatic Cipher Tool — PHP</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 30px; background: #f8fafc; color: #0f172a; }
        .card { max-width: 800px; margin: auto; background: #fff; padding: 24px; border-radius: 10px; border: 1px solid #cbd5e1; }
        textarea, input { width: 100%; padding: 10px; margin: 8px 0 16px; border: 1px solid #94a3b8; border-radius: 6px; box-sizing: border-box; }
        button { background: #0f766e; color: #fff; padding: 10px 18px; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; }
        pre { background: #0f172a; color: #38bdf8; padding: 14px; border-radius: 8px; overflow-x: auto; }
    </style>
</head>
<body>
<div class="card">
    <h2>NPI Diplomatic Dispatch Encoder (PHP String &amp; Hash Engine)</h2>
    <form method="POST">
        <label><strong>Plaintext Diplomatic Message:</strong></label>
        <textarea name="dispatch_text" rows="3"><?php echo htmlspecialchars($message); ?></textarea>
        <label><strong>Rotation Shift Key (1–25):</strong></label>
        <input type="number" name="shift_key" min="1" max="25" value="<?php echo $shiftKey; ?>">
        <button type="submit">Encrypt &amp; Sign Dispatch</button>
    </form>
    <h3>Encoded Ciphertext:</h3>
    <pre><?php echo htmlspecialchars($encoded); ?></pre>
    <h3>SHA-256 Integrity Digest:</h3>
    <pre><?php echo $sha256Digest; ?></pre>
</div>
</body>
</html>