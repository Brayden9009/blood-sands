# Blood Sands bake-off lessons (Dec 31, 2026)

Two AI coding agents were given the same brief (CHALLENGE.md) at 8:39 PM ET.

## Claude Code
- Session: https://claude.ai/code/session_01RfXBz58xVMXgebvdFffq9K
- Branch: `claude/busy-planck-rgsn9c`. No PR has been opened yet.
- Ran about 47 minutes and finished at 9:26 PM.
- Rebuilt the arena, lighting, characters, animation and combat into a 14.1 MB standalone Blood Sands.html.
- On Low settings, draw calls fell from 189–214 to 28.
- Weak spots:
  - Its scripted tester lost all 3 fair attempts on Medium, so balance needs tuning.
  - Integrated-GPU FPS is untested, and phone play was only emulated.
  - Crowds look flat, faces are static, there is clipping, and arena shadows are fixed.
  - The old models and textures were removed (they remain in git history).
- Process notes:
  - Auto mode blocked read access to an external animation repo.
  - Playwright had no browser installed, so an npm test run failed.

## ChatGPT Codex
- Session: https://chatgpt.com/local/6b370394-5f44-83e8-9c16-c3e1e25b017b
- Built the "Travertine Edition" in about 8 minutes: a 10.47 MB standalone HTML, plus a source ZIP and asset credits.
- Improved the lighting, sand, camera and shadows, with 53% fewer triangles on Low and zero errors in its final tests.
- Output exists only inside Codex: there is no branch, commit or PR.
- Replaced audio it couldn't verify with synthesized effects.

## Lessons
1. Neither agent got close to photorealism in a browser game. The ceiling comes from the assets and the rendering engine, not from effort.
2. Codex was about 6 times faster and cleaner. Claude was more ambitious but broke the game's balance.
3. Record a license for every asset up front. Both agents flagged art and audio with no source.
4. Test on real target hardware, such as an integrated GPU or a phone. Both agents only tested with software rendering.
5. Require agents to push to a branch or PR, so the work doesn't stay locked inside one tool.
