// const app = new PIXI.Application({
//     view: document.getElementById('canvas'),
//     autoStart: true,
//     backgroundColor: 0x1e1e1e,
//     resizeTo: window
// });

// PIXI.live2d.Live2DModel.from('Live2D/tuzi_mian/tuzi_mian.model3.json').then(model => {
//     app.stage.addChild(model);
//     model.scale.set(0.4);
//     model.x = window.innerWidth / 2;
//     model.y = window.innerHeight * 0.9;
// });

// const app = new PIXI.Application({
//   view: document.getElementById('canvas'),
//   autoStart: true,
//   backgroundColor: 0x1e1e1e,
//   resizeTo: window
// });

// const { Live2DModel } = PIXI.live2d;

// Live2DModel.from('Live2D/tuzi_mian/tuzi_mian.model3.json').then(model => {
//   app.stage.addChild(model);
//   model.scale.set(0.4);
//   model.x = window.innerWidth / 2;
//   model.y = window.innerHeight * 0.9;
// });

// const app = new PIXI.Application({
//   view: document.getElementById("canvas"),
//   autoStart: true,
//   backgroundColor: 0x1e1e1e,
//   resizeTo: window,
// });

// const modelPath = "/Live2D/tuzi_mian/tuzi_mian.model3.json";

// PIXI.live2d.Live2DModel.from(modelPath).then((model) => {
//   app.stage.addChild(model);
//   model.scale.set(0.4);
//   model.x = window.innerWidth / 2;
//   model.y = window.innerHeight * 0.9;

//   console.log("✅ Model loaded successfully!");
// });

// Tạo app PixiJS
const app = new PIXI.Application({
  view: document.getElementById("canvas"),
  autoStart: true,
  backgroundAlpha: 0,
  resizeTo: window,
});

// Đảm bảo plugin Live2D được gắn vào PIXI
const { Live2DModel } = PIXI.live2d;

(async function main() {
  // Load model
  const model = await Live2DModel.from("/tuzi_mian__2_/tuzi mian.model3.json");
  app.stage.addChild(model);

  // Căn giữa model
  model.x = innerWidth / 2;
  model.y = innerHeight * 0.9;
  model.anchor.set(0.5, 1);

  // Cho model co giãn theo tỉ lệ màn hình
  model.scale.set(0.5);
})();
