function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}
let tela = "inicio";
let botaoIniciar;

function setup() {
  createCanvas(800, 600);
  
  botaoIniciar = createButton('Começar');
  botaoIniciar.position(width/2 - 60, height/2 + 150);
  botaoIniciar.size(120, 50);
  botaoIniciar.mousePressed(() => tela = "principal");
  botaoIniciar.hide();
}

function draw() {
  if (tela === "inicio") {
    telaInicial();
  } else if (tela === "principal") {
    telaPrincipal();
  }
}

function telaInicial() {
  botaoIniciar.show();
  
  // Fundo degradê azul para verde
  for(let i = 0; i <= height; i++){
    let inter = map(i, 0, height, 0, 1);
    let c = lerpColor(color(135,206,250), color(34,139,34), inter);
    stroke(c);
    line(0, i, width, i);
  }

  // Título
  textAlign(CENTER);
  fill(255);
  textSize(36);
  text("Agro forte, futuro sustentável", width/2, height/2 - 100);
  
  // Subtítulo
  textSize(20);
  text("Produção agrícola e meio ambiente em equilíbrio", width/2, height/2 - 50);
  
  // Ícones simples representando agro e natureza
  // Planta
  fill(34,139,34);
  ellipse(width/2 - 100, height/2 + 30, 50, 50);
  fill(139,69,19);
  rect(width/2 - 110, height/2 + 40, 20, 40);

  // Trigo
  fill(218,165,32);
  triangle(width/2 + 100, height/2 + 70, width/2 + 120, height/2 + 20, width/2 + 140, height/2 + 70);
}

function telaPrincipal() {
  botaoIniciar.hide();

  background(135, 206, 235); // Céu

  // Sol animado
  let solX = width - 100;
  let solY = 100 + sin(frameCount * 0.02) * 10;
  fill(255, 204, 0);
  ellipse(solX, solY, 80, 80);

  // Chão
  fill(34, 139, 34);
  rect(0, height/2 + 100, width, height/2 - 100);

  // Plantação crescendo
  for (let i = 50; i < width; i += 60) {
    let h = map(sin(frameCount * 0.02 + i), -1, 1, 30, 70);
    fill(85, 107, 47);
    rect(i, height/2 + 100 - h, 20, h);
  }

  // Árvores crescendo
  for (let i = 100; i <= 700; i += 200) {
    let h = map(sin(frameCount * 0.01 + i), -1, 1, 50, 100);
    fill(139, 69, 19);
    rect(i-15, height/2 + 100 - h, 30, h); // tronco
    fill(34, 139, 34);
    ellipse(i, height/2 + 100 - h, 60, 60); // copa
  }

  // Texto informativo
  fill(0);
  textSize(20);
  textAlign(CENTER);
  text("Produção e meio ambiente crescendo juntos", width/2, 50);
}