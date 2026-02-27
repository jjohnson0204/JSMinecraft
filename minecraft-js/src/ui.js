import { GUI } from "three/addons/libs/lil-gui.module.min.js";
import { resources } from "./blocks";

export function createUI(scene, world, player) {
  const gui = new GUI();

  const sceneFolder = gui.addFolder("Scene");
  sceneFolder.add(scene.fog, "near", 1, 200, 1).name("Fog Near");
  sceneFolder.add(scene.fog, "far", 1, 200, 1  ).name("Fog Far");

  const playerFolder = gui.addFolder("Player");
  playerFolder.add(player, "maxSpeed", 1, 20).name("Max Speed");
  playerFolder.add(player.cameraHelper, "visible").name("Show Camera Helper");
  playerFolder.add(player.position, "x", -100, 100).name("Position X");
  playerFolder.add(player.position, "y", -100, 100).name("Position Y");
  playerFolder.add(player.position, "z", -100, 100).name("Position Z");

  const terrainFolder = gui.addFolder("Terrain");
  terrainFolder.add(world, "asyncLoading").name("Async Chunk Loading");
  terrainFolder.add(world, "drawDistance", 0, 5, 1).name("Draw Distance");
  terrainFolder.add(world.params, "seed", 0, 10000).name("Seed");
  terrainFolder.add(world.params.terrain, "scale", 1, 100, 1).name("Scale");
  terrainFolder
    .add(world.params.terrain, "magnitude", 0.1, 1)
    .name("Magnitude");
  terrainFolder.add(world.params.terrain, "offset", 0, 1).name("Offset");

  const resourcesFolder = gui.addFolder("Resources");

  resources.forEach((resource) => {
    const resourceFolder = resourcesFolder.addFolder(resource.name);
    resourceFolder.add(resource, "scarcity", 0, 1).name("Scarcity");

    const scaleFolder = resourceFolder.addFolder("Scale");
    scaleFolder.add(resource.scale, "x", 10, 100).name(`${resource.name} X`);
    scaleFolder.add(resource.scale, "y", 10, 100).name(`${resource.name} Y`);
    scaleFolder.add(resource.scale, "z", 10, 100).name(`${resource.name} Z`);
  });

  gui.onChange(() => {
    world.generate();
  });
}
