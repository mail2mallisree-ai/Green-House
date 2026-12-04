# Green House

A browser-based greenhouse management game. Balance light, soil moisture, and temperature to keep 13 crops healthy, then adapt to changing hazards in Level 2.

## Run locally

The project is static HTML, CSS, and JavaScript; it has no build step or external package dependencies. From the project folder, start a local server:

```powershell
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a modern browser. Stop the server with `Ctrl+C`.

## How to play

### Level 1: Find the balance

Adjust the grow light, watering, and temperature controls. The crop cards show each plant's environmental fit, growth, health, and preferred ranges. Complete the tutorial by adjusting all three controls and getting at least three crops to 80% environmental fit. This unlocks Level 2; the unlock is saved in browser local storage.

### Level 2: Weather watch

Protect all 13 crops for 60 seconds. Five 12-second hazard patterns change greenhouse conditions, and hazards can overlap. Keep every crop above 25% health: a crop at or below 25% ends the run, while surviving the full minute wins.

Use **Pause · Level 1** to leave the challenge; reopening Level 2 resumes it. **Restart Level 2** starts a fresh attempt, restoring crop health and growth, timer, and supplies to their starting values. It resets the score to its value when the challenge first began, while retaining the Level 1 unlock and your control setpoints.

## Controls

- Focus the greenhouse canvas, then move the gardener with **W/A/S/D** or the **arrow keys**.
- The gardener collides with greenhouse boundaries and garden beds.
- Select a crop by clicking it in the canvas or its crop-status card.
- Adjust light, soil moisture, and temperature with the environment sliders. During Level 2, hazards and limited water/energy supplies affect actual readings shown in the HUD.

## Manual checks

- Focus the canvas and move in all four directions; verify the gardener stops at the greenhouse edges and garden beds.
- Click a crop's leaves in the canvas, then select another crop from its status card; verify the selected highlight follows the selection.
- Move each environment slider and confirm the HUD readings and crop fit/health statuses update.
- Complete Level 1 to unlock Level 2, then test a protected 60-second run, a crop-health failure, and restarting after either result.

## HUD and scoring

The game HUD shows the current level, score, remaining time, average and lowest crop health, and actual light, water, and temperature readings. Level 1 has no time limit; Level 2 counts down from 60 seconds. The progress bar shows the Level 1 objective or Level 2 survival progress.

Earn 10 points for each percentage point of crop growth. Completing the Level 1 objective awards 250 points, and winning Level 2 awards 500 points. Scores are session-based and reset when the page is reloaded.

## Project files

- `index.html` - dashboard, greenhouse scene, crop cards, controls, and game panels
- `styles.css` - responsive dashboard and game styling
- `script.js` - canvas rendering, player movement, crop simulation, levels, scoring, and challenge state
- `README.md` - setup and gameplay guide
