// ============================================================================
// GLOBAL SKILLS SYSTEM
// ============================================================================

const GLOBAL_SKILLS = [
    {
        id: 'power_strike',
        name: 'Power Strike',
        damage: 25,
        cost: 1000,
        effect: (attacker, target) => {
            const dmg = GLOBAL_SKILLS.find(s => s.id === 'power_strike').damage;
            target.takeDamage(dmg, attacker);
            attacker.addLog(`${attacker.name} menggunakan Power Strike! ${target.name} menerima ${dmg} damage.`, 'damage');
        }
    },
    {
        id: 'fireball',
        name: 'Fireball',
        damage: 30,
        cost: 1500,
        effect: (attacker, target) => {
            const dmg = GLOBAL_SKILLS.find(s => s.id === 'fireball').damage;
            target.takeDamage(dmg, attacker);
            target.addEffect('burning', 3, { damagePerTurn: 5 });
            attacker.addLog(`${attacker.name} melempar Fireball! ${target.name} terkena ${dmg} damage dan kepanasan!`, 'damage');
        }
    },
    {
        id: 'ice_shard',
        name: 'Ice Shard',
        damage: 20,
        cost: 1200,
        effect: (attacker, target) => {
            const dmg = GLOBAL_SKILLS.find(s => s.id === 'ice_shard').damage;
            target.takeDamage(dmg, attacker);
            target.addEffect('stun', 2);
            attacker.addLog(`${attacker.name} melempar Ice Shard! ${target.name} terkena ${dmg} damage dan stunned!`, 'damage');
        }
    },
    {
        id: 'shadow_strike',
        name: 'Shadow Strike',
        damage: 35,
        cost: 2000,
        effect: (attacker, target) => {
            const dmg = GLOBAL_SKILLS.find(s => s.id === 'shadow_strike').damage;
            target.takeDamage(dmg, attacker);
            target.addEffect('bleeding', 4, { damagePerTurn: 3 });
            attacker.addLog(`${attacker.name} menyerang dengan Shadow Strike! ${target.name} terkena ${dmg} damage dan berdarah!`, 'damage');
        }
    },
    {
        id: 'heal',
        name: 'Heal',
        healing: 40,
        cost: 1500,
        effect: (attacker, target) => {
            const heal = GLOBAL_SKILLS.find(s => s.id === 'heal').healing;
            attacker.heal(heal);
            attacker.addLog(`${attacker.name} menggunakan Heal dan memulihkan ${heal} HP!`, 'heal');
        }
    },
    {
        id: 'regen',
        name: 'Regeneration',
        duration: 5,
        cost: 1300,
        effect: (attacker, target) => {
            attacker.addEffect('regen', 5, { healing: 8 });
            attacker.addLog(`${attacker.name} mengaktifkan Regeneration!`, 'effect');
        }
    },
    {
        id: 'sleep_spell',
        name: 'Sleep Spell',
        cost: 1100,
        effect: (attacker, target) => {
            target.addEffect('sleeping', 3);
            attacker.addLog(`${attacker.name} menyebabkan ${target.name} tertidur!`, 'effect');
        }
    },
    {
        id: 'poison_gas',
        name: 'Poison Gas',
        cost: 1400,
        effect: (attacker, target) => {
            target.addEffect('poison', 5, { damagePerTurn: 4 });
            attacker.addLog(`${attacker.name} mengeluarkan Poison Gas! ${target.name} terpoisoning!`, 'damage');
        }
    },
    {
        id: 'shield_barrier',
        name: 'Shield Barrier',
        cost: 1000,
        effect: (attacker, target) => {
            attacker.addEffect('shield', 4, { damageReduction: 0.3 });
            attacker.addLog(`${attacker.name} membentuk Shield Barrier!`, 'effect');
        }
    },
    {
        id: 'berserk',
        name: 'Berserk',
        cost: 800,
        effect: (attacker, target) => {
            attacker.addEffect('berserk', 4, { damageMultiplier: 1.5, speedMultiplier: 1.5 });
            attacker.addLog(`${attacker.name} memasuki mode Berserk!`, 'effect');
        }
    },
    {
        id: 'weakness',
        name: 'Weakness Curse',
        cost: 900,
        effect: (attacker, target) => {
            target.addEffect('weakness', 4, { damageMultiplier: 0.5 });
            attacker.addLog(`${attacker.name} melakukan Weakness Curse pada ${target.name}!`, 'effect');
        }
    },
    {
        id: 'holy_light',
        name: 'Holy Light',
        damage: 15,
        healing: 20,
        cost: 1800,
        effect: (attacker, target) => {
            const skill = GLOBAL_SKILLS.find(s => s.id === 'holy_light');
            target.takeDamage(skill.damage, attacker);
            attacker.heal(skill.healing);
            attacker.addLog(`${attacker.name} menggunakan Holy Light! ${target.name} terkena ${skill.damage} damage dan ${attacker.name} heal ${skill.healing} HP!`, 'heal');
        }
    },
    {
        id: 'meteor_storm',
        name: 'Meteor Storm',
        damage: 45,
        cost: 2500,
        effect: (attacker, target) => {
            const dmg = GLOBAL_SKILLS.find(s => s.id === 'meteor_storm').damage;
            const actualDmg = dmg + Math.random() * 10;
            target.takeDamage(actualDmg, attacker);
            if (Math.random() > 0.4) {
                target.addEffect('stun', 1);
            }
            attacker.addLog(`${attacker.name} membangkitkan Meteor Storm! ${target.name} terkena ${actualDmg.toFixed(1)} damage!`, 'damage');
        }
    }
];

// ============================================================================
// STATUS EFFECTS SYSTEM
// ============================================================================

const STATUS_EFFECTS = {
    stun: {
        name: 'Stun',
        modifier: { attackSpeedMultiplier: 0 },
        tickEffect: null
    },
    bleeding: {
        name: 'Bleeding',
        modifier: { damageReduction: 0 },
        tickEffect: (character, effect) => {
            if (effect.damagePerTurn) {
                character.takeDamage(effect.damagePerTurn, null);
                character.game.addLog(`${character.name} menerima damage dari bleeding sebesar ${effect.damagePerTurn}!`, 'damage');
            }
        }
    },
    tired: {
        name: 'Tired',
        modifier: { attackSpeedMultiplier: 0.5, damageMultiplier: 0.7 },
        tickEffect: null
    },
    regen: {
        name: 'Regen',
        modifier: {},
        tickEffect: (character, effect) => {
            if (effect.healing) {
                character.heal(effect.healing);
                character.game.addLog(`${character.name} memulihkan ${effect.healing} HP dari regen!`, 'heal');
            }
        }
    },
    sleeping: {
        name: 'Sleeping',
        modifier: { attackSpeedMultiplier: 0, defenseMultiplier: 0.5 },
        tickEffect: null
    },
    poison: {
        name: 'Poison',
        modifier: { defenseMultiplier: 0.8 },
        tickEffect: (character, effect) => {
            if (effect.damagePerTurn) {
                character.takeDamage(effect.damagePerTurn, null);
                character.game.addLog(`${character.name} menerima poison damage sebesar ${effect.damagePerTurn}!`, 'damage');
            }
        }
    },
    shield: {
        name: 'Shield',
        modifier: {},
        tickEffect: null
    },
    berserk: {
        name: 'Berserk',
        modifier: {},
        tickEffect: null
    },
    weakness: {
        name: 'Weakness',
        modifier: {},
        tickEffect: null
    },
    burning: {
        name: 'Burning',
        modifier: {},
        tickEffect: (character, effect) => {
            if (effect.damagePerTurn) {
                character.takeDamage(effect.damagePerTurn, null);
                character.game.addLog(`${character.name} terbakar menerima ${effect.damagePerTurn} damage!`, 'damage');
            }
        }
    }
};

// ============================================================================
// CHARACTER CLASS
// ============================================================================

class Character {
    constructor(name, maxHealth, game, isEnemy = false) {
        this.name = name;
        this.maxHealth = maxHealth;
        this.currentHealth = maxHealth;
        this.game = game;
        this.isEnemy = isEnemy;
        this.isDead = false;
        
        // Skills
        this.skills = [];
        this.selectedSkill = null;
        
        // Effects management
        this.effects = {}; // { effectName: { duration, properties } }
        
        // Attack timing
        this.baseAttackSpeed = 1000 + Math.random() * 500; // 1-1.5 seconds
        this.attackTimer = 0;
        this.timeoutId = null;
        this.isPaused = false;
        
        // Damage calculation modifiers
        this.damageMultiplier = 1;
        this.defenseMultiplier = 1;
        this.attackSpeedMultiplier = 1;
    }
    
    learnSkill(skillId) {
        const skill = GLOBAL_SKILLS.find(s => s.id === skillId);
        if (skill && !this.skills.find(s => s.id === skillId)) {
            this.skills.push(skill);
        }
    }
    
    addEffect(effectName, duration, properties = {}) {
        if (this.isDead) return;
        
        this.effects[effectName] = {
            duration,
            ...properties
        };
    }
    
    removeEffect(effectName) {
        delete this.effects[effectName];
    }
    
    getActiveEffects() {
        return Object.entries(this.effects).map(([name, effect]) => ({
            name,
            ...effect
        }));
    }
    
    takeDamage(damage, attacker) {
        if (this.isDead) return;
        
        let actualDamage = damage;
        
        // Attacker's berserk multiplier increases outgoing damage
        if (attacker && attacker.effects.berserk) {
            actualDamage *= attacker.effects.berserk.damageMultiplier || 1.5;
        }
        
        // Shield effect reduces incoming damage
        if (this.effects.shield) {
            actualDamage *= (1 - (this.effects.shield.damageReduction || 0.3));
        }
        
        // Weakness curse reduces attacker's outgoing damage, not incoming
        // This is handled in executeAttack, not here
        
        this.currentHealth = Math.max(0, this.currentHealth - actualDamage);
        
        if (this.currentHealth <= 0) {
            this.currentHealth = 0;
            this.isDead = true;
            this.game.addLog(`${this.name} sudah mati!`, 'info');
        }
        
        this.updateDisplay();
    }
    
    heal(amount) {
        if (this.isDead) return;
        this.currentHealth = Math.min(this.maxHealth, this.currentHealth + amount);
        this.updateDisplay();
    }
    
    processEffects() {
        const effectsToRemove = [];
        
        for (const [effectName, effect] of Object.entries(this.effects)) {
            // Tick effect
            if (STATUS_EFFECTS[effectName]?.tickEffect) {
                STATUS_EFFECTS[effectName].tickEffect(this, effect);
            }
            
            // Reduce duration
            effect.duration--;
            
            if (effect.duration <= 0) {
                effectsToRemove.push(effectName);
            }
        }
        
        effectsToRemove.forEach(name => this.removeEffect(name));
    }
    
    calculateModifiers() {
        let attackSpeedMult = 1;
        let damageMult = 1;
        let defenseMult = 1;
        
        for (const [effectName, effect] of Object.entries(this.effects)) {
            const statusEffect = STATUS_EFFECTS[effectName];
            if (!statusEffect) continue;
            
            if (statusEffect.modifier.attackSpeedMultiplier !== undefined) {
                attackSpeedMult *= statusEffect.modifier.attackSpeedMultiplier;
            }
            if (statusEffect.modifier.damageMultiplier !== undefined) {
                damageMult *= statusEffect.modifier.damageMultiplier;
            }
            if (statusEffect.modifier.defenseMultiplier !== undefined) {
                defenseMult *= statusEffect.modifier.defenseMultiplier;
            }
            
            // Berserk bonus for outgoing damage
            if (effectName === 'berserk') {
                damageMult *= effect.damageMultiplier || 1.5;
                attackSpeedMult *= effect.speedMultiplier || 1.5;
            }
            
            // Weakness reduces outgoing damage
            if (effectName === 'weakness') {
                damageMult *= effect.damageMultiplier || 0.5;
            }
        }
        
        this.attackSpeedMultiplier = attackSpeedMult;
        this.damageMultiplier = damageMult;
        this.defenseMultiplier = defenseMult;
    }
    
    canAct() {
        return !this.effects.stun && !this.effects.sleeping && !this.isDead;
    }
    
    isBlockedFromAttack() {
        // Completely blocked from attacking - stun prevents action
        return !!this.effects.stun;
    }
    
    selectRandomSkill() {
        if (this.skills.length === 0) return null;
        return this.skills[Math.floor(Math.random() * this.skills.length)];
    }
    
    startAttackTimer() {
        if (this.isPaused || this.isDead) return;
        
        clearTimeout(this.timeoutId);
        this.calculateModifiers(); // Calculate modifiers before setting timer
        
        // If stunned, completely skip this attack
        if (this.isBlockedFromAttack()) {
            // Still set timer but longer (until stun wears off)
            this.timeoutId = setTimeout(() => {
                this.startAttackTimer();
            }, this.baseAttackSpeed);
            return;
        }
        
        const skill = this.selectRandomSkill();
        if (!skill) {
            this.startAttackTimer();
            return;
        }
        
        let actualSpeed = this.baseAttackSpeed / this.attackSpeedMultiplier;
        actualSpeed = Math.max(200, actualSpeed); // Minimum 200ms between attacks
        
        this.attackTimer = actualSpeed;
        
        this.timeoutId = setTimeout(() => {
            this.executeAttack(skill);
            this.startAttackTimer();
        }, actualSpeed);
    }
    
    executeAttack(skill) {
        this.processEffects();
        this.calculateModifiers();
        
        // Check if can act (includes stun check)
        if (!this.canAct()) {
            this.game.addLog(`${this.name} tidak bisa bertindak karena ${Object.keys(this.effects).join(', ')}!`, 'info');
            return;
        }
        
        // Select target
        let target;
        if (this.isEnemy) {
            target = this.game.player;
        } else {
            target = this.game.selectRandomEnemy();
        }
        
        // Validate target exists and is not dead
        if (!target || target.isDead) {
            return;
        }
        
        // Create modified skill that applies damage multiplier
        const attackerDamageMult = this.damageMultiplier;
        const originalEffect = skill.effect;
        const modifiedSkill = {
            ...skill,
            effect: (attacker, target) => {
                // Wrap target.takeDamage temporarily to apply damage multiplier
                const originalTakeDamage = target.takeDamage.bind(target);
                target.takeDamage = (dmg, att) => {
                    originalTakeDamage(dmg * attackerDamageMult, att);
                };
                
                originalEffect(attacker, target);
                
                // Restore original takeDamage
                target.takeDamage = originalTakeDamage;
            }
        };
        
        modifiedSkill.effect(this, target);
        target.updateDisplay();
        this.updateDisplay();
    }
    
    updateDisplay() {
        const displayId = this.isEnemy ? 'enemies-display' : 'player-display';
        const container = document.getElementById(displayId);
        
        const healthPercent = (this.currentHealth / this.maxHealth) * 100;
        const healthStatus = healthPercent <= 30 ? 'low' : '';
        
        const effectsHTML = this.getActiveEffects()
            .map(effect => {
                const count = effect.duration > 1 ? `(${effect.duration})` : '';
                return `<span class="status-badge ${effect.name.toLowerCase()}">${STATUS_EFFECTS[effect.name]?.name || effect.name} ${count}</span>`;
            })
            .join('');
        
        const progressPercent = this.isEnemy ? (this.attackTimer / this.baseAttackSpeed) * 100 : 0;
        
        if (!this.isEnemy) {
            container.innerHTML = `
                <div class="character-card player">
                    <div class="character-name">${this.name}</div>
                    <div class="health-bar">
                        <div class="health-label">
                            <span>HP</span>
                            <span>${this.currentHealth.toFixed(0)}/${this.maxHealth}</span>
                        </div>
                        <div class="health-container">
                            <div class="health-fill ${healthStatus}" style="width: ${healthPercent}%">
                            </div>
                        </div>
                    </div>
                    ${effectsHTML ? `<div class="status-effects">${effectsHTML}</div>` : ''}
                </div>
            `;
        }
    }
    
    addLog(message, type = 'info') {
        this.game.addLog(message, type);
    }
    
    pause() {
        this.isPaused = true;
        clearTimeout(this.timeoutId);
    }
    
    resume() {
        this.isPaused = false;
        this.startAttackTimer();
    }
    
    reset() {
        this.currentHealth = this.maxHealth;
        this.isDead = false;
        this.effects = {};
        this.attackTimer = 0;
        this.damageMultiplier = 1;
        this.defenseMultiplier = 1;
        this.attackSpeedMultiplier = 1;
        clearTimeout(this.timeoutId);
        this.updateDisplay();
    }
}

// ============================================================================
// GAME MANAGER
// ============================================================================

class GameManager {
    constructor() {
        this.player = new Character('Player', 150, this, false);
        this.enemies = [];
        this.isPaused = false;
        this.gameLog = [];
        this.maxLogEntries = 50;
        this.timerUpdateId = null; // For real-time UI updates
        
        // Initialize player with random skills
        const skillCount = 5 + Math.floor(Math.random() * 3);
        for (let i = 0; i < skillCount; i++) {
            const randomSkill = GLOBAL_SKILLS[Math.floor(Math.random() * GLOBAL_SKILLS.length)];
            this.player.learnSkill(randomSkill.id);
        }
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        document.getElementById('spawn-enemy-btn').addEventListener('click', () => this.spawnEnemy());
        document.getElementById('start-btn').addEventListener('click', () => this.start());
        document.getElementById('pause-btn').addEventListener('click', () => this.togglePause());
        document.getElementById('reset-btn').addEventListener('click', () => this.reset());
    }
    
    spawnEnemy() {
        const names = ['Goblin', 'Orc', 'Troll', 'Dragon', 'Skeleton', 'Zombie', 'Vampire', 'Werewolf', 'Ghost', 'Demon'];
        const name = names[Math.floor(Math.random() * names.length)] + ' #' + (this.enemies.length + 1);
        
        const enemy = new Character(name, 80 + Math.random() * 40, this, true);
        
        // Give enemy random skills
        const skillCount = 3 + Math.floor(Math.random() * 4);
        const selectedSkills = new Set();
        while (selectedSkills.size < skillCount) {
            const randomSkill = GLOBAL_SKILLS[Math.floor(Math.random() * GLOBAL_SKILLS.length)];
            selectedSkills.add(randomSkill.id);
        }
        
        selectedSkills.forEach(skillId => enemy.learnSkill(skillId));
        
        this.enemies.push(enemy);
        this.addLog(`${name} muncul dengan skills: ${Array.from(selectedSkills).map(id => {
            const skill = GLOBAL_SKILLS.find(s => s.id === id);
            return skill.name;
        }).join(', ')}`, 'info');
        
        enemy.updateDisplay();
        
        if (!this.isPaused) {
            enemy.startAttackTimer();
        }
        
        this.renderEnemies();
    }
    
    selectRandomEnemy() {
        const aliveEnemies = this.enemies.filter(e => !e.isDead);
        if (aliveEnemies.length === 0) return null;
        return aliveEnemies[Math.floor(Math.random() * aliveEnemies.length)];
    }
    
    start() {
        if (this.enemies.length === 0) {
            this.spawnEnemy();
        }
        
        this.player.startAttackTimer();
        this.enemies.forEach(enemy => {
            if (!enemy.isDead) {
                enemy.startAttackTimer();
            }
        });
        
        // Start real-time UI update
        this.startTimerUpdate();
        
        this.addLog('Battle dimulai!', 'info');
    }
    
    startTimerUpdate() {
        // Update enemy timers in real-time
        this.timerUpdateId = setInterval(() => {
            if (!this.isPaused && this.enemies.length > 0) {
                this.renderEnemies();
            }
        }, 100); // Update every 100ms
    }
    
    stopTimerUpdate() {
        if (this.timerUpdateId) {
            clearInterval(this.timerUpdateId);
            this.timerUpdateId = null;
        }
    }
    
    togglePause() {
        this.isPaused = !this.isPaused;
        
        if (this.isPaused) {
            this.player.pause();
            this.enemies.forEach(enemy => enemy.pause());
            this.stopTimerUpdate();
            this.addLog('Game dijeda', 'info');
            document.getElementById('pause-btn').textContent = 'Resume';
        } else {
            this.player.resume();
            this.enemies.forEach(enemy => {
                if (!enemy.isDead) {
                    enemy.resume();
                }
            });
            this.startTimerUpdate();
            this.addLog('Game dilanjutkan', 'info');
            document.getElementById('pause-btn').textContent = 'Pause';
        }
    }
    
    reset() {
        this.stopTimerUpdate();
        this.player.reset();
        this.enemies.forEach(enemy => enemy.reset());
        this.gameLog = [];
        this.addLog('Game direset', 'info');
        this.renderEnemies();
        this.player.updateDisplay();
        
        if (!this.isPaused) {
            this.start();
        }
    }
    
    addLog(message, type = 'info') {
        this.gameLog.unshift({ message, type });
        if (this.gameLog.length > this.maxLogEntries) {
            this.gameLog.pop();
        }
        this.renderLog();
    }
    
    renderLog() {
        const logContainer = document.getElementById('battle-log');
        logContainer.innerHTML = this.gameLog
            .map(entry => `<div class="log-entry ${entry.type}">${entry.message}</div>`)
            .join('');
    }
    
    renderEnemies() {
        const container = document.getElementById('enemies-display');
        container.innerHTML = this.enemies
            .map((enemy, index) => {
                const healthPercent = (enemy.currentHealth / enemy.maxHealth) * 100;
                const healthStatus = healthPercent <= 30 ? 'low' : '';
                const deadClass = enemy.isDead ? 'dead' : '';
                
                const effectsHTML = enemy.getActiveEffects()
                    .map(effect => {
                        const count = effect.duration > 1 ? `(${effect.duration})` : '';
                        return `<span class="status-badge ${effect.name.toLowerCase()}">${STATUS_EFFECTS[effect.name]?.name || effect.name} ${count}</span>`;
                    })
                    .join('');
                
                const progressPercent = (enemy.attackTimer / enemy.baseAttackSpeed) * 100;
                
                return `
                    <div class="character-card enemy ${deadClass}">
                        <div class="character-name enemy">${enemy.name}</div>
                        <div class="health-bar">
                            <div class="health-label">
                                <span>HP</span>
                                <span>${enemy.currentHealth.toFixed(0)}/${enemy.maxHealth}</span>
                            </div>
                            <div class="health-container">
                                <div class="health-fill ${healthStatus}" style="width: ${healthPercent}%">
                                </div>
                            </div>
                        </div>
                        ${effectsHTML ? `<div class="status-effects">${effectsHTML}</div>` : ''}
                        <div class="attack-timer">Serangan dalam: ${(enemy.attackTimer / 1000).toFixed(1)}s</div>
                        <div class="timer-bar">
                            <div class="timer-fill" style="width: ${progressPercent.toFixed(1)}%"></div>
                        </div>
                    </div>
                `;
            })
            .join('');
    }
}

// ============================================================================
// INITIALIZE GAME
// ============================================================================

let game;

document.addEventListener('DOMContentLoaded', () => {
    game = new GameManager();
    game.player.updateDisplay();
    game.addLog('Game siap! Klik "Spawn Enemy" untuk mulai', 'info');
    game.addLog(`Player memiliki skills: ${game.player.skills.map(s => s.name).join(', ')}`, 'info');
});
