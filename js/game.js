const Game = {
    level: 1,
    expr: [], 
    strikes: 0,
    maxStrikes: 3,
    score: 0,
    timeLeft: 30,
    timerInterval: null,
    
    init() {
        this.level = typeof REQUESTED_LEVEL !== 'undefined' ? REQUESTED_LEVEL : 1;
        this.score = 0;
        this.loadLevel();
    },

    loadLevel() {
        const levelData = LEVELS.find(l => l.id === this.level) || LEVELS[LEVELS.length - 1];
        
        let idCounter = 0;
        this.expr = levelData.expr.map(item => {
            if (item === '(' || item === ')') {
                return { type: 'bracket', val: item, id: 'b_' + (idCounter++) };
            } else if (['+', '-', '*', '/', '^'].includes(item)) {
                return { type: 'op', val: item, id: 'o_' + (idCounter++) };
            } else {
                return { type: 'num', val: item, id: 'n_' + (idCounter++) };
            }
        });
        
        // Difficulty Scaling After Level 4
        if (this.level > 4) {
            this.maxStrikes = 1; // Instant death mode
            this.timeLeft = 25; // Strict timer for late levels
            
            // At level 8+ it gets even faster
            if (this.level >= 8) this.timeLeft = 20;
            
        } else {
            this.maxStrikes = 3;
            this.timeLeft = 30 + (this.level * 5); 
        }
        
        this.strikes = 0;
        this.updateStrikesUI();
        this.renderBoard();
        this.updateProtocol();
        this.updateScoreUI();
        
        document.getElementById('levelDisplay').innerText = this.level > 4 ? `${this.level} (HARDCORE)` : this.level;
        if (this.level > 4) document.getElementById('levelDisplay').style.color = '#dc3545';
        else document.getElementById('levelDisplay').style.color = '#007bff';
        
        document.getElementById('hintBtn').style.display = 'inline-block';
        document.getElementById('busInstruction').style.display = 'none';
        
        this.startTimer();
    },

    startTimer() {
        if(this.timerInterval) clearInterval(this.timerInterval);
        this.updateTimerUI();
        
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            this.updateTimerUI();
            
            if (this.timeLeft <= 0) {
                this.timeLeft = 0;
                this.updateTimerUI();
                this.bombDetonated("Time Expired.");
            }
        }, 1000);
    },
    
    stopTimer() {
        if(this.timerInterval) clearInterval(this.timerInterval);
    },

    updateTimerUI() {
        const display = document.getElementById('timerDisplay');
        let m = Math.floor(this.timeLeft / 60).toString().padStart(2, '0');
        let s = (this.timeLeft % 60).toString().padStart(2, '0');
        display.innerText = `${m}:${s}`;
        
        if (this.timeLeft <= 10) display.classList.add('low-time');
        else display.classList.remove('low-time');
    },
    
    updateScoreUI() {
        document.getElementById('scoreDisplay').innerText = this.score;
    },

    resetLevel() {
        this.stopTimer();
        document.getElementById('gameOverModal').classList.remove('show');
        document.body.classList.remove('screen-shake');
        // Penalty for restarting? Let's just reset the score to 0 or keep it as it was at start of level.
        // For simplicity, we just reset score if they die a lot, or let them keep it. We'll reset it.
        this.score = 0; 
        this.loadLevel();
    },

    nextLevel() {
        document.getElementById('levelClearModal').classList.remove('show');
        this.level++;
        
        fetch('php/save_score.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ level: this.level - 1 })
        });
        
        if (this.level > LEVELS.length) {
            document.getElementById('finalScore').innerText = this.score;
            document.getElementById('gameCompleteModal').classList.add('show');
        } else {
            this.loadLevel();
        }
    },

    bombDetonated(reasonLabel) {
        this.stopTimer();
        document.getElementById('gameOverReason').innerText = "> " + reasonLabel;
        document.getElementById('gameOverModal').classList.add('show');
    },

    renderBoard() {
        const grid = document.getElementById('expressionGrid');
        grid.innerHTML = '';
        
        this.expr.forEach((block, index) => {
            const el = document.createElement('div');
            el.id = block.id;
            
            el.className = block.type === 'num' ? 'node' : 'wire';
            el.innerText = block.val;
            
            if (block.type === 'op' || block.type === 'bracket') {
                el.onclick = () => this.handleWireCut(block.id);
                if (block.type === 'bracket') el.classList.add('brackets');
            }
            
            grid.appendChild(el);
        });
    },

    getValidOperatorIds() {
        let maxDepth = 0;
        let currentDepth = 0;
        let depthMap = [];
        
        this.expr.forEach((b, i) => {
            if (b.val === '(') { currentDepth++; depthMap[i] = currentDepth; }
            else if (b.val === ')') { depthMap[i] = currentDepth; currentDepth--; }
            else { depthMap[i] = currentDepth; }
            
            if (currentDepth > maxDepth) maxDepth = currentDepth;
        });
        
        let highestPrecedence = 0;
        let validIds = [];
        let protocolName = "";
        
        const precedence = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 };
        
        for (let p = 3; p >= 1; p--) {
            for (let i = 0; i < this.expr.length; i++) {
                let b = this.expr[i];
                if (depthMap[i] === maxDepth && b.type === 'op') {
                    if (precedence[b.val] === p) {
                        highestPrecedence = p;
                        validIds.push(b.id);
                    }
                }
            }
            if (highestPrecedence > 0) break;
        }
        
        if (highestPrecedence === 3) protocolName = "PRTCL: ORDERS [ ^ ]";
        else if (highestPrecedence === 2) protocolName = "PRTCL: DIV/MULT [ / , * ]";
        else if (highestPrecedence === 1) protocolName = "PRTCL: ADD/SUB [ + , - ]";
        
        if (highestPrecedence === 0 && maxDepth > 0) {
            protocolName = "PRTCL: BRACKETS [ ( ) ]";
            this.expr.forEach((b, i) => {
                if (b.type === 'bracket' && depthMap[i] === maxDepth) {
                    validIds.push(b.id);
                }
            });
        }
        
        return { validIds, protocolName };
    },

    updateProtocol() {
        const validity = this.getValidOperatorIds();
        const instEl = document.getElementById('busInstruction');
        
        if (validity.validIds.length === 0) {
            if (this.expr.length === 1 && this.expr[0].type === 'num') {
                instEl.innerText = "DEFUSAL_COMPLETE";
                this.stopTimer();
                
                // Calculate time bonus
                let timeBonus = this.timeLeft * 10;
                let levelBase = 100 * this.level;
                this.score += (levelBase + timeBonus);
                this.updateScoreUI();
                
                document.getElementById('scoreBreakdown').innerText = `Base: ${levelBase} | Time Bonus: ${timeBonus}`;
                setTimeout(() => document.getElementById('levelClearModal').classList.add('show'), 800);
            }
            return;
        }
        
        instEl.innerText = validity.protocolName;
    },

    showHint() {
        document.getElementById('hintBtn').style.display = 'none';
        document.getElementById('busInstruction').style.display = 'block';
    },

    handleWireCut(id) {
        let blockIndex = this.expr.findIndex(b => b.id === id);
        let block = this.expr[blockIndex];
        if (!block) return;
        
        let validity = this.getValidOperatorIds();
        
        if (validity.validIds.includes(id)) {
            // Correct wire!
            this.score += 25; // Points per correct snip
            this.updateScoreUI();
            this.executeOperator(id);
        } else {
            // Incorrect wire! Penalty.
            this.applyDamage();
        }
    },

    applyDamage() {
        this.strikes++;
        this.updateStrikesUI();
        
        // Time penalty
        this.timeLeft -= 10;
        if(this.timeLeft < 0) this.timeLeft = 0;
        this.updateTimerUI();
        
        // Point penalty
        this.score -= 15;
        if (this.score < 0) this.score = 0;
        this.updateScoreUI();
        
        // Trigger screen shake and flash
        document.body.classList.remove('screen-shake');
        void document.body.offsetWidth; // trigger reflow
        document.body.classList.add('screen-shake');

        if (this.timeLeft <= 0) {
            this.bombDetonated("Time Expired.");
        } else if (this.strikes >= this.maxStrikes) {
            this.bombDetonated("Maximum Strikes Reached.");
        }
    },

    updateStrikesUI() {
        for (let i = 1; i <= 3; i++) {
            const light = document.getElementById('strike-' + i);
            if (i > this.maxStrikes) {
                // Hide lights that are above max cap
                light.style.display = 'none';
            } else {
                light.style.display = 'block';
                if (i <= this.strikes) {
                    light.classList.add('active');
                } else {
                    light.classList.remove('active');
                }
            }
        }
    },

    executeOperator(id) {
        let blockIndex = this.expr.findIndex(b => b.id === id);
        let block = this.expr[blockIndex];
        
        if (block.type === 'bracket') {
            let validity = this.getValidOperatorIds(); 
            let indices = validity.validIds.map(vid => this.expr.findIndex(b => b.id === vid)).filter(i => i !== -1);
            indices.sort((a,b) => b - a);
            
            indices.forEach(idx => {
                this.expr.splice(idx, 1);
            });
            
            this.renderBoard();
            this.updateProtocol();
            return;
        }
        
        let leftIdx = blockIndex - 1;
        while (leftIdx >= 0 && this.expr[leftIdx].type !== 'num') leftIdx--;
        
        let rightIdx = blockIndex + 1;
        while (rightIdx < this.expr.length && this.expr[rightIdx].type !== 'num') rightIdx++;
        
        if (leftIdx >= 0 && rightIdx < this.expr.length) {
            let leftNum = parseFloat(this.expr[leftIdx].val);
            let rightNum = parseFloat(this.expr[rightIdx].val);
            let res = 0;
            
            switch(block.val) {
                case '+': res = leftNum + rightNum; break;
                case '-': res = leftNum - rightNum; break;
                case '*': res = leftNum * rightNum; break;
                case '/': res = leftNum / rightNum; break;
                case '^': res = Math.pow(leftNum, rightNum); break;
            }
            
            this.expr[leftIdx].val = res;
            
            this.expr.splice(rightIdx, 1);
            this.expr.splice(blockIndex, 1);
            
            this.renderBoard();
            
            // Visual feedback: Node merge glitch
            let newEl = document.getElementById(this.expr[leftIdx].id);
            if (newEl) newEl.classList.add('merged');
            
            this.updateProtocol();
        }
    }
};

window.onload = () => {
    Game.init();
};