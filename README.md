# pico, the iphone robot

An iPhone 15 Pro Max case with two legs, two arms and an animated face. Watch Pico walk and wave, and turn it around in 3D.

**[Open it](https://opentoken-projects.vercel.app/pico/)** · **[On OpenToken](https://opentoken2.vercel.app/p/pico)**

Want to change something? Fork it and open a pull request. If it works in the browser, it merges by itself and is live a couple of minutes later. More in [AGENTS.md](AGENTS.md).

This is the 3D model from the post, its CAD files and its parts list. It’s a design study. The walk is an animation, and nothing here has been built or tested on hardware.

## Where things are

Plain JavaScript modules and three.js. No build step.

| | |
|---|---|
| `model.js` | Pico: torso, face, arms and legs, in millimetres |
| `shapes.js` | the phone, the materials and the small shapes everything is made of |
| `viewer.js` | how Pico walks, waves and looks around |
| `studio.js` | lights, shadows, camera and buttons |
| `cad/` | STEP and STL files, the parts list with prices, and engineering notes. Start with [cad/README.md](cad/README.md) |
| `pico-*.webp` | pictures of the model, shown when a browser can’t do 3D |

## Sources

The code and CAD are MIT.

- `lib/`: [three.js](https://threejs.org) r187, MIT, with its rounded box, room lighting and orbit controls.
- The phone’s size comes from Apple’s published accessory drawings. Not affiliated with Apple. Part makers and prices are linked in `cad/Parts.csv`.
