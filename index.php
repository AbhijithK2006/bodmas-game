<?php
session_start();
if (!isset($_SESSION['bodmas_defuser_max'])) {
    $_SESSION['bodmas_defuser_max'] = 1;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BODMAS Defuser (Light Theme)</title>
    <link rel="stylesheet" href="css/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
</head>
<body class="defuser-theme light-mode grid-bg">
    <div class="terminal-container">
        <h1 class="neon-title">
            B.O.D.M.A.S DEFUSER
        </h1>
        <p class="sys-msg">LAB PROTOCOL ACTIVATED. TIME-CRITICAL DEFUSAL REQUIRED.</p>
        
        <div class="menu-actions">
            <a href="game.php" class="cyber-btn primary">INITIATE_TEST</a>
            <button onclick="document.getElementById('manualModal').classList.add('show')" class="cyber-btn secondary">READ_MANUAL</button>
        </div>
        
        <div class="status-bar">
            <!-- Max clearance removed per request -->
        </div>
    </div>

    <!-- Manual Modal -->
    <div id="manualModal" class="cyber-modal">
        <div class="modal-box">
            <div class="modal-header">
                <h2>DEFUSAL_MANUAL.TXT</h2>
                <button class="close-btn" onclick="document.getElementById('manualModal').classList.remove('show')">X</button>
            </div>
            <div class="modal-body">
                <p>> The explosive device is wired with mathematical logic.</p>
                <p>> You must snip the connection wires (math operators) in strict <strong>BODMAS</strong> sequence.</p>
                <div class="bodmas-legend">
                    <div><span class="highlight">B</span>RACKETS     (Highest Priority)</div>
                    <div><span class="highlight">O</span>RDERS       (Powers ^)</div>
                    <div><span class="highlight">D</span>IV / <span class="highlight">M</span>ULT (Left to Right)</div>
                    <div><span class="highlight">A</span>DD / <span class="highlight">S</span>UB  (Left to Right)</div>
                </div>
                <p class="warning">! CRITICAL: You are on a timer. Snipping out of sequence removes 10 Seconds and deals 1 Strike. 3 Strikes and the laboratory DETONATES.</p>
            </div>
        </div>
    </div>
</body>
</html>