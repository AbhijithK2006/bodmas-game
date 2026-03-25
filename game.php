<?php
session_start();
$current_level = isset($_GET['level']) ? intval($_GET['level']) : 1;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BODMAS Defuser - Ordnance System</title>
    <link rel="stylesheet" href="css/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
</head>
<body class="defuser-theme light-mode grid-bg in-game">
    <div class="hud-top">
        <a href="index.php" class="hud-btn">[ABORT]</a>
        
        <div class="timer-display" id="timerDisplay">
            00:30
        </div>
        
        <div class="hud-center">
            LEVEL: <span id="levelDisplay" class="accent-text"><?php echo $current_level; ?></span>
            <span class="score-display">| SCORE: <span id="scoreDisplay">0</span></span>
        </div>
        
        <button class="hud-btn" onclick="Game.resetLevel()">[RESTART]</button>
    </div>

    <div class="game-core">
        
        <div class="status-panel">
            <div class="panel-box strikes-box">
                <div class="label">STRIKES</div>
                <div id="strikeContainer" class="strike-lights">
                    <span class="strike-light" id="strike-1"></span>
                    <span class="strike-light" id="strike-2"></span>
                    <span class="strike-light" id="strike-3"></span>
                </div>
            </div>
            
            <div class="panel-box target-box">
                <div class="label">NEED HELP?</div>
                <button id="hintBtn" class="cyber-btn secondary" style="padding: 5px 15px; font-size: 1rem;" onclick="Game.showHint()">SHOW HINT</button>
                <div id="busInstruction" class="protocol-text" style="display: none;">ANALYZING...</div>
            </div>
        </div>

        <div class="circuit-area">
            <div id="expressionGrid" class="circuit-grid">
                <!-- Circuit nodes and wire cuts injected via JS -->
            </div>
        </div>
        
    </div>

    <!-- Modals -->
    <div id="gameOverModal" class="cyber-modal">
        <div class="modal-box danger">
            <h2 class="glitch-text">DETONATION</h2>
            <p id="gameOverReason">> Time expired or 3 strikes reached.</p>
            <p>> The laboratory has been compromised.</p>
            <button class="cyber-btn primary" onclick="Game.resetLevel()">RETRY_DEFUSAL</button>
        </div>
    </div>

    <div id="levelClearModal" class="cyber-modal">
        <div class="modal-box success">
            <h2>PAYLOAD SECURED</h2>
            <p>> Math sequence solved correctly.</p>
            <p class="score-breakdown" id="scoreBreakdown">Base Score + Time Bonus</p>
            <button class="cyber-btn primary" onclick="Game.nextLevel()">PROCEED</button>
        </div>
    </div>
    
    <div id="gameCompleteModal" class="cyber-modal">
        <div class="modal-box awesome">
            <h2 class="accent-text">LABORATORY SECURED</h2>
            <p>> All tests successfully completed.</p>
            <p>> Final Score: <span id="finalScore">0</span></p>
            <a href="index.php" class="cyber-btn primary">RETURN_TO_BASE</a>
        </div>
    </div>

    <script>
        const REQUESTED_LEVEL = <?php echo $current_level; ?>;
    </script>
    <script src="js/levels.js"></script>
    <script src="js/game.js"></script>
</body>
</html>