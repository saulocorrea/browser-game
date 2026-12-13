# Browser Game

A 2D side-scrolling shooter built with HTML5 Canvas, CSS, and vanilla JavaScript (ES modules).

This project is a hands-on exploration of game development, object-oriented design, modular architecture, and frame-rate-independent game mechanics.

Inspired by [Code a 2D Game Using JavaScript, HTML and CSS](https://www.youtube.com/watch?v=7BHs1BzA4fs). The project follows the tutorial's gameplay concepts while organizing the implementation into separate, reusable classes.

## Features

- Four-direction player movement and projectile combat.
- Three enemy types with distinct sprites, health, and scoring behavior.
- Animated sprites and multi-layer parallax scrolling.
- Collision detection, scoring, victory and defeat conditions.
- Ammunition management and automatic regeneration.
- Timed Lucky Fish power-up with dual shooting and accelerated ammunition regeneration.
- Game-controlled shooting cooldown, independent of keyboard auto-repeat.
- Debug mode for collision boundaries.
- Time-based movement, animation, spawning, and gameplay timers.

## Controls

| Key | Action |
| --- | --- |
| Arrow keys | Move the player |
| Space (hold) | Shoot continuously |
| D | Toggle debug mode |

## Architecture

The game separates reusable core functionality from shooter-specific gameplay. `ShooterGame` coordinates the game state, while individual classes manage their own behavior and rendering.

```mermaid
classDiagram
    Game <|-- ShooterGame
    Game --> InputHandler
    ShooterGame *-- Player
    ShooterGame *-- Background
    ShooterGame *-- UI
    ShooterGame *-- Enemy
    Player *-- Projectile
    Background *-- Layer
    Enemy <|-- BasicEnemy
    Enemy <|-- IntermediateEnemy
    Enemy <|-- LuckyFish
```

| Component | Responsibility |
| --- | --- |
| `Game` | Base game state and input handler |
| `InputHandler` | Tracks pressed keys and clears input on window blur |
| `ShooterGame` | Coordinates updates, collisions, spawning, scoring and ammunition |
| `Player` | Movement, animation, shooting and power-up state |
| `Enemy` | Shared enemy behavior |
| `BasicEnemy`, `IntermediateEnemy`, `LuckyFish` | Specialized enemy behavior and attributes |
| `Projectile` | Projectile movement and rendering |
| `Background`, `Layer` | Multi-layer parallax scrolling |
| `UI` | Gameplay information and end-of-game messages |
| `Collision.js` | Shared collision detection function |

## Game loop and delta time

The browser's `requestAnimationFrame()` drives the game loop. Elapsed time is converted from milliseconds to seconds and passed to update methods as `deltaTimeSeconds`.

```mermaid
flowchart TD
    A[requestAnimationFrame] --> B[Calculate deltaTimeSeconds]
    B --> C[Update game timer]
    C --> K{Game over?}
    K -->|No| D[Update background and player]
    D --> E[Regenerate ammunition]
    E --> F[Update enemies and resolve collisions]
    F --> G[Remove deleted entities]
    G --> H[Spawn enemies if game is active]
    H --> I[Draw game]
    K -->|Yes| I
    I --> A
```

Instead of moving a fixed number of pixels per frame, entities use a speed expressed in pixels per second:

```javascript
this.x += this.speedX * deltaTimeSeconds;
```

For example, an entity moving at 120 pixels per second travels approximately the same distance in one second at 30, 60, or 144 FPS under normal execution conditions.

| FPS | Fixed movement: 2 px/frame | Delta time: 120 px/s |
| ---: | ---: | ---: |
| 30 | 60 px/s | 120 px/s |
| 60 | 120 px/s | 120 px/s |
| 144 | 288 px/s | 120 px/s |

Delta time is also used for sprite animation, parallax, enemy spawning, ammunition regeneration, match duration, power-up duration, and shooting cooldown. The game uses a variable timestep, not a fixed-step physics simulation; collision accuracy and timing remain limited by frame sampling.

## Enemy system

| Enemy | Health | Points on destruction | Player collision |
| --- | ---: | ---: | --- |
| Basic Enemy | 1 | 1 | Score penalty |
| Intermediate Enemy | 3 | 3 | Score penalty |
| Lucky Fish | 3 | 15 | Activates power-up |

Enemy subclasses extend the shared `Enemy` class, allowing new enemy types to be introduced without duplicating common movement and rendering logic.

## Power-up system

Colliding with a Lucky Fish activates a temporary power-up. The player changes appearance, restores ammunition to its maximum, gains dual shooting, and regenerates ammunition faster. Another Lucky Fish collision restarts the timer and refills ammunition.

```mermaid
stateDiagram-v2
    [*] --> Normal
    Normal --> PoweredUp: Lucky Fish collision
    PoweredUp --> PoweredUp: New Lucky Fish collision
    PoweredUp --> Normal: 10 seconds elapsed
```

| Mechanic | Normal | Power-up |
| --- | --- | --- |
| Sprite | Standard | Powered-up |
| Projectiles per firing cycle | 1 | Up to 2 |
| Ammunition regeneration interval | 0.4 s | 0.1 s |
| Nominal regeneration rate | 2.5/s | 10/s |
| Duration | Default state | 10 s |

`Player.powerUpEnabled` represents the current power-up state. `ShooterGame` uses this state to select the appropriate ammunition regeneration interval.

## Shooting cooldown (Fire Rate)

Keyboard input and firing cadence are separate responsibilities. `InputHandler` tracks whether Space is held, while `Player` uses `deltaTimeSeconds` to manage the shooting cooldown.

```mermaid
flowchart TD
    A[Player.update] --> B[Decrease shootTimer]
    B --> C{Space held?}
    C -->|No| D[Clamp timer to non-negative value]
    C -->|Yes| E{Cooldown finished?}
    E -->|No| F[Wait for next update]
    E -->|Yes| G[shootTop]
    G --> H{Power-up enabled?}
    H -->|Yes| I[shootDown]
    H -->|No| J[Add shootInterval to timer]
    I --> J
```

The default shooting interval is 0.15 seconds. Each firing method checks ammunition availability before creating a projectile. The cooldown preserves residual elapsed time during continuous firing, reducing timing drift. At most one firing cycle is processed per update.

## Current gameplay configuration

These values are initial balancing parameters and may change as development progresses.

| Parameter | Value |
| --- | ---: |
| Match duration | 60 s |
| Winning score | 30 |
| Maximum ammunition | 50 |
| Enemy spawn interval | 2 s |
| Power-up duration | 10 s |
| Shooting interval | 0.15 s |
| Normal ammunition regeneration | 0.4 s/unit |
| Power-up ammunition regeneration | 0.1 s/unit |
| Nominal normal projectile rate | 6.67/s |
| Nominal powered-up projectile rate | 13.33/s |

Projectile rates assume continuous input and sufficient ammunition.

## Running locally

Clone the repository and serve the project directory using a local HTTP server. Open the served application in a modern browser with JavaScript enabled. Serving over HTTP avoids restrictions associated with loading ES modules directly from the filesystem.

```bash
git clone https://github.com/saulocorrea/browser-game.git
cd browser-game
```

## Development roadmap

- [x] Modular game architecture and game loop
- [x] Player movement, projectiles and collision detection
- [x] Enemy subclasses and sprite animation
- [x] Scoring and match timer
- [x] Parallax background
- [x] Lucky Fish and timed power-up
- [x] Ammunition regeneration and shooting cooldown
- [ ] Custom fonts and UI improvements
- [ ] Particle system and particle rotation
- [ ] Hive Whale and Drone enemies
- [ ] Smoke and fire explosion effects
- [ ] Final gameplay balancing

## Credits

Gameplay inspiration and tutorial: [Code a 2D Game Using JavaScript, HTML and CSS](https://www.youtube.com/watch?v=7BHs1BzA4fs).

