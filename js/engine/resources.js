// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  collectible: new Image(),// The Image instance for the enemy.
  tile: new Image(),
  checkpoint: new Image(),
  projectile: new Image(),
  house: new Image(),
  background: new Image()
};

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  backgroundm: new Audio("./resources/audio/backgroundm.mp3"),
  jump: new Audio ('./resources/audio/jump.mp3'), // The file path of the jump sound.
  collect: new Audio ('./resources/audio/collect.mp3') // The file path of the collect sound.
  // Add more audio file paths as needed
};

// Set the source of the player image.
Images.player.src = './resources/images/player/Santa.png'; // Update the image path
Images.tile.src = './resources/images/GrassMid.png';
// Set the source of the enemy image.
Images.enemy.src = './resources/images/enemy/grinch.png'; // Update the image path
Images.collectible.src = "./resources/images/collectible/present.png";
Images.checkpoint.src = "./resources/images/checkpoint/darkcheckpoint.png";
Images.projectile.src = "./resources/images/projectile/snowball.png";
Images.background.src = "./resources/images/background/winter.jpg";
Images.house.src = "./resources/images/finish/winterHouse.png";
// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles };
