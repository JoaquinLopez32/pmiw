// Video Explicativo del Codigo en Youtube:  https://youtu.be/JS0UZC7sYFE


var animCreditos = [];

//pantalla 18


// Animación 

var frameCreditos = 0;
var velocidadAnimCreditos = 150;


// Posición y tamaño de la animación dentro de la primera caja
var animX = 480;
var animY = 25;


// IMAGENES QUE SUBEN

// Imagen 1
var creditoX1 = 285;
var creditoY1 = 273; // Posición final
var creditoYInicial1 = 520;


// Imagen 2
var creditoX2 = 347;
var creditoY2 = 273; // Posición final
var creditoYInicial2 = 520;


// Control de la subida
var subidaIniciada = false;
var tiempoInicioSubida = 0;
var duracionSubida = 2000;


// Variables de las cajas de diálogo

// Primera caja
var caja18X = 10;
var caja18Y = 7;
var caja18Ancho = 461;
var caja18Alto = 108;

// Segunda caja
var caja18X2 = 10;
var caja18Y2 = 140;
var caja18Ancho2 = 461;
var caja18Alto2 = 108;


// Botón
var boton18X = 10;
var boton18Y = 273;
var boton18Ancho = 239;
var boton18Alto = 56;


function preload() {


    imagen[0] = loadImage("data/fondo1.png");
    imagen[1] = loadImage("data/micha.png");
    imagen[2] = loadImage("data/fondo2.png");
    imagen[3] = loadImage("data/murcielago.png");
    imagen[4] = loadImage("data/paloma.png");
    imagen[5] = loadImage("data/babosa.png");
    imagen[6] = loadImage("data/sapo.png");
    imagen[7] = loadImage("data/laucha.png");
    imagen[8] = loadImage("data/fondoMurcielago.png");
    imagen[9] = loadImage("data/murcielago2.png");
    imagen[10] = loadImage("data/fondoPaloma.png");
    imagen[11] = loadImage("data/paloma2.png");
    imagen[12] = loadImage("data/fondoBabosa.png");
    imagen[13] = loadImage("data/babosa2.png");
    imagen[14] = loadImage("data/fondoSapo.png");
    imagen[15] = loadImage("data/sapo2.png");
    imagen[16] = loadImage("data/fondoLaucha.png");
    imagen[17] = loadImage("data/laucha2.png");
    imagen[18] = loadImage("data/michaAcusa.png");
    imagen[19] = loadImage("data/michaLlora.png");
    imagen[20] = loadImage("data/michaFesteja.png");
    imagen[21] = loadImage("data/pensionados.png");
    imagen[22] = loadImage("data/fondo3.png");
    imagen[23] = loadImage("data/michalinda1.png");
    imagen[24] = loadImage("data/michalinda2.png");

    //-------------------------------------------//

    for (var i = 0; i <= 3; i++) {
        animCreditos[i] = loadImage("data/mano" + i + ".png")
    }

    //-------------------------------------------//

    texto[0] = "OH NOO!, uno de estos animales saqueó mi cofre y me dejó sin comida. Me quedan 10 min antes de que el ultimo humano abandone la casa, y si no descubro quien fue, los humanos me van culpar a mi. No lo puedo permitir. Tengo tiempo solo para preguntarle a 3 bestias";

    texto[1] = "Uno de estos 5 fue... Pero quiennnn...";
    texto[2] = "FUISTE VOSSSSSSSSSSSSSSSSSS!?"; //repite//
    texto[3] = "Naaaaa nada que ver mostro";
    texto[4] = "Eeeeeeeee no ni idea";
    texto[5] = "No chabon no se nada yo";
    texto[6] = "que? que yo hice que?";
    texto[7] = "guatafac nada que ver chabon";
    texto[8] = "Tengo que ya mismo agarrar al culpable, y creo que ya se quien fue...";
    texto[9] = "TE AGARRÉ FUISTE VOS CHABÓN"; //repite//
    texto[10] = "No flaco la posta que no fui yo";
    texto[11] = "Es verdad, anduvo con migo toda la mañana";
    texto[12] = "Bueno si me atrapaste perdón chabon";
    texto[13] = "yo ya sabía pero soy escuerzo, no sapo";
    texto[14] = "Despues de no haber encontrado a un responsable, la micha calló en un castigo sebero, sin premios, y la mitad de su racion de comida, porque quedó marcada como angurrienta";
    texto[15] = "Despues de encontrar al resposable, lo entregó, y convencion a los humanos de que guarden mejor su alimento, y le dieron premios por resolverlo solita ";
    texto[16] = "-A.U.N PRESENTA- \n *La Busqueda de la Micha*";
    texto[17] = "|Precione para empezar|";
    texto[18] = "Creditos: Joaquin Lopez Bravo / Perdon por el fuera de fecha profe :(, no me organicé bien y mi compañera me dejó en banda";
    texto[19] = "Todos los sucesos son basados en hechos reales, y locaciones locales (mi casa). Agradecimientos especiales a la Micha";




    //-------------------------------------------//


    sonido[0] = loadSound("sonidos/acusacion pensando.mp3");
    sonido[1] = loadSound("sonidos/acusacionmomento.wav");
    sonido[2] = loadSound("sonidos/cambio de escena.wav");
    sonido[3] = loadSound("sonidos/enojadomiaw.wav");
    sonido[4] = loadSound("sonidos/llanto.wav");
    sonido[5] = loadSound("sonidos/miawlargo.wav");
    sonido[6] = loadSound("sonidos/normalmiaw.wav");
    sonido[7] = loadSound("sonidos/organodramatico.mp3");
    sonido[8] = loadSound("sonidos/paloma.mp3");
    sonido[9] = loadSound("sonidos/rana.mp3");
    sonido[10] = loadSound("sonidos/sonido raro (larva).mp3");

}



function setup() {
    createCanvas(800, 450);

}

function draw() {



    ellipse(mouseX, mouseY, 100, 100);
    console.log("x=", round(mouseX), "y=", round(mouseY), "pantalla=", pantalla);


    switch (pantalla) {

        case 0:
            background(100);

            //titulado
            fill(0);
            textAlign(CENTER);
            textSize(40);
            noStroke();

            text(texto[16], width / 2, 140);
            textSize(25);
            text(texto[17], width / 2, 250);

            //boton
            rectMode(CENTER);
            fill(0, 100);
            stroke(255);
            rect(width / 2, 320, 300, 60, 20);
            triangle(375, 300, 375, 340, 418, 320)

            break;

        case 1:
            textoActual = texto[dialogo]

            if (millis() - ultimoCaracter > velocidad && cantidad < textoActual.length) {

                cantidad++
                ultimoCaracter = millis()
            }

            image(imagen[0], 0, 0);
            //541
            if (posx1 > 541) {
                posx1 -= 5
            }
            image(imagen[1], posx1, 245);

            rectMode(CORNER)
            fill(0, 200)
            stroke(255)
            rect(10, 300, 535, 138, 20)

            noStroke()
            textAlign(LEFT, CENTER)
            textSize(20)
            fill(255)

            text(textoActual.substring(0, cantidad), 15, 300, 535, 138)




            //--------------Transicion del Inicio------------
            if (posy1 > -400) {
                posy1 -= 10;
            }
            rectMode(CORNER)
            fill(100)
            noStroke()
            rect(0, posy1, 800, 400)
            fill(0);
            textAlign(CENTER);
            textSize(40);
            noStroke();
            text(texto[16], width / 2, posy1 + 140);
            textSize(25);
            text(texto[17], width / 2, posy1 + 250);

            //boton
            rectMode(CENTER);
            fill(0, 100);
            stroke(255);
            rect(width / 2, posy1 + 290, 300, 60, 20);
            triangle(375, posy1 + 270, 375, posy1 + 310, 418, posy1 + 290)
            //---------------------------------------------

            break;

        case 2:
            textoActual = texto[dialogo];

            image(imagen[2], 0, 0)


            if (tamx1 < 500) {
                tamx1 += 10

                if (tamy1 < 80) {
                    tamy1 += 5
                }
            } else if (tamx1 == 500) {
                if (millis() - ultimoCaracter > velocidad &&
                    cantidad < textoActual.length) {
                    cantidad++;
                    ultimoCaracter = millis();
                }
            }

            rectMode(CENTER)
            fill(0, 200)
            stroke(255)
            rect(width / 2, height / 2, tamx1, tamy1, 20)

            if (tamx1 == 500) {
                noStroke()
                textAlign(LEFT)
                fill(255)
                text(textoActual.substring(0, cantidad), 180, 230)
            }

            break;

        case 3:
            textoActual = texto[dialogo];
            imageMode(CORNER)
            image(imagen[2], 0, 0)

            if (pantalla == 3 && transparencia1 < 255) {
                transparencia1 += 10;
            }

            tint(255, transparencia1)
            imageMode(CENTER);
            //babosa
            image(imagen[5], 570, 135)
            //sapo
            image(imagen[6], 440, 300)
            //laucha
            image(imagen[7], 280, 345)
            //murcielago
            image(imagen[3], 213, 129)
            //paloma
            image(imagen[4], 370, 120)


            image(imagen[18], mouseX, mouseY)

            noTint()

            break;

        case 4:
            MichaInterroga(imagen[16], imagen[17], 314, 300)
            break;

        case 5:
            MichaInterroga(imagen[8], imagen[9], 314, 250)
            break;

        case 6:
            MichaInterroga(imagen[10], imagen[11], 314, 190)
            break;

        case 7:
            MichaInterroga(imagen[12], imagen[13], 530, 180)
            break;

        case 8:
            MichaInterroga(imagen[14], imagen[15], 223, 243)
            break;

        case 9:

            textoActual = texto[dialogo];

            imageMode(CORNER)
            image(imagen[2], 0, 0)

            imageMode(CENTER);
            //babosa
            image(imagen[5], 570, 135)
            //sapo
            image(imagen[6], 440, 300)
            //laucha
            image(imagen[7], 280, 345)
            //murcielago
            image(imagen[3], 213, 129)
            //paloma
            image(imagen[4], 370, 120)


            fill(0, 100)
            rectMode(CENTER)
            stroke(255)
            rect(width / 2, height / 2, 500, 80, 20)

            // DIÁLOGO DE LA MICHA
            if (cantidad < textoActual.length &&
                millis() - ultimoCaracter > velocidad) {

                cantidad++;
                ultimoCaracter = millis();
            }

            // Texto de la Micha
            fill(255);
            noStroke();
            textAlign(LEFT, TOP);
            text(textoActual.substring(0, cantidad), 400, 240, 450, 80);

            break;

        case 10:
            textoActual = texto[dialogo];

            dibujartodoslosanimales()



            break;

        case 11:
            dibujartodoslosanimales()
            michaAcusaMal(380, 366, 487, 210, 272, 88, 278, 308)



            break;

        case 12:
            dibujartodoslosanimales()
            michaAcusaMal(514, 130, 284, 9, 468, 295, 407, 114)

            break;

        case 13:

            //pantalla de derrota
            imageMode(CORNER);
            image(imagen[2], 0, 0);

            imageMode(CENTER);
            image(imagen[19], 400, 325);


            textoActual = texto[dialogo];

            if (cantidad < textoActual.length &&
                millis() - ultimoCaracter > velocidad) {

                cantidad++;
                ultimoCaracter = millis();
            }

            // Caja
            rectMode(CORNER);
            fill(0, 180);
            stroke(255);
            rect(15, 15, 770, 65, 20);

            // Texto
            fill(255);
            noStroke();
            textSize(18);
            textAlign(LEFT, TOP);

            text(
                textoActual.substring(0, cantidad),
                30, 30, 740, 90
            );

            // Botón: aparece cuando termina el diálogo
            if (cantidad >= textoActual.length) {

                rectMode(CENTER);
                fill(0, 180);
                stroke(255);
                rect(400, 400, 220, 55, 15);

                fill(255);
                noStroke();
                textAlign(CENTER, CENTER);
                textSize(22);
                text("Volver a intentar", 400, 400);
            }

            break;

        case 14:
            dibujartodoslosanimales()
            michaAcusaMal(265, 370, 300, 250, 596, 140, 155, 330)

            break;

        case 15:
            dibujartodoslosanimales()
            michaAcusaMal(180, 252, 28, 60, 473, 321, 70, 222)

            break;

        case 16:
            dibujartodoslosanimales()
            michaAcusaMal(543, 200, 608, 35, 151, 332, 445, 144)
            break;

        case 17:
            //pantalla de victoria
            imageMode(CORNER);
            image(imagen[0], 0, 0);

            image(imagen[21], 0, 0)
            image(imagen[20], 552, 227);


            textoActual = texto[dialogo];

            if (cantidad < textoActual.length &&
                millis() - ultimoCaracter > velocidad) {

                cantidad++;
                ultimoCaracter = millis();
            }

            // Caja
            rectMode(CORNER);
            fill(0, 180);
            stroke(255);
            rect(8, 340, 516, 100, 20);

            // Texto
            fill(255);
            noStroke();
            textSize(18);
            textAlign(LEFT, TOP);

            text(
                textoActual.substring(0, cantidad),
                26, 358, 481, 67
            );

            break;

        case 18:
            image(imagen[22], 0, 0)

            textoActual = texto[dialogo];
            textoActual1 = texto[dialogo1];



            if (cantidad < textoActual.length &&
                millis() - ultimoCaracter > velocidad) {

                cantidad++;
                ultimoCaracter = millis();
            }

            // Primera caja de dialogo
            rectMode(CORNER);
            fill(0, 180);
            stroke(255);

            rect(caja18X, caja18Y, caja18Ancho, caja18Alto, 20);

            // Texto del primer dialogo
            fill(255);
            noStroke();
            textSize(20);
            textAlign(LEFT, TOP);

            text(
                textoActual.substring(0, cantidad),
                caja18X + 15,
                caja18Y + 15,
                caja18Ancho - 30,
                caja18Alto - 30
            );

            //animacion

            // Calculamos qué frame corresponde
            frameCreditos = floor(millis() / velocidadAnimCreditos) % 4;


            //animación dentro de la primera caja
            imageMode(CORNER);

            image(animCreditos[frameCreditos], animX, animY);


            // SEGUNDO DIALOGO



            if (cantidad >= textoActual.length) {


                if (subidaIniciada == false) {

                    subidaIniciada = true;
                    tiempoInicioSubida = millis();

                }


                // Efecto de escritura del segundo dialogo
                if (cantidad1 < textoActual1.length &&
                    millis() - ultimoCaracter1 > velocidad) {

                    cantidad1++;
                    ultimoCaracter1 = millis();
                }


                // Segunda caja de dialogo
                rectMode(CORNER);
                fill(0, 180);
                stroke(255);

                rect(caja18X2, caja18Y2, caja18Ancho2, caja18Alto2, 20);


                // Texto del segundo dialogo
                fill(255);
                noStroke();
                textAlign(LEFT, TOP);

                text(textoActual1.substring(0, cantidad1), caja18X2 + 15, caja18Y2 + 15, caja18Ancho2 - 30, caja18Alto2 - 30);


                // --------------asenso de las imagenes

                var progreso = (millis() - tiempoInicioSubida) / duracionSubida;

                progreso = constrain(progreso, 0, 1);

                var suavizado = 1 - pow(1 - progreso, 3);


                var actualY1 = lerp(
                    creditoYInicial1,
                    creditoY1,
                    suavizado
                );

                var actualY2 = lerp(
                    creditoYInicial2,
                    creditoY2,
                    suavizado
                );


                imageMode(CORNER);

                image(imagen[23], creditoX1, actualY1);

                image(imagen[24], creditoX2, actualY2);


                // BOTON VOLVER AL INICIO

                if (cantidad1 >= textoActual1.length) {

                    rectMode(CORNER);
                    fill(0, 180);
                    stroke(255);

                    rect(
                        boton18X,
                        boton18Y,
                        boton18Ancho,
                        boton18Alto,
                        15
                    );

                    fill(255);
                    noStroke();
                    textAlign(CORNER, TOP);
                    textSize(22);

                    text(
                        "Volver al inicio",
                        boton18X + 30,
                        boton18Y + 15
                    );
                }
            }

            break;




    }


    if (pantalla == 3 && visita1 == true && visita2 == true && visita3 == true && visita4 == true && visita5 == true) {
        pantalla = 9
        dialogo = 8;
        cantidad = 0;
        ultimoCaracter = millis();
    }

}

function mouseClicked() {

    //distancias
    //laucha
    var distancia1 = dist(mouseX, mouseY, 275, 335)
    //mur
    var distancia2 = dist(mouseX, mouseY, 207, 124)
    //palo
    var distancia3 = dist(mouseX, mouseY, 375, 120)
    //babo
    var distancia4 = dist(mouseX, mouseY, 568, 130)
    //sapo
    var distancia5 = dist(mouseX, mouseY, 438, 295)


    if (pantalla == 0) {
        if (mouseX > 250 && mouseX < 550 &&
            mouseY > 260 && mouseY < 315) {
            pantalla = 1;
            sonido[2].play();
            sonido[3].play();
        }

    } else if (pantalla == 1) {
        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;
        } else {
            dialogo = 1;
            cantidad = 0;
            ultimoCaracter = millis();
            pantalla = 2;
            sonido[2].play();

        }
    } else if (pantalla == 2) {
        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;
        } else {
            dialogo = 2;
            cantidad = 0;
            ultimoCaracter = millis();
            pantalla = 3;
            sonido[2].play();
        }
    } else if (pantalla == 3 && distancia1 < 50) {
        pantalla = 4

        dialogo = 2;
        cantidad = 0;
        ultimoCaracter = millis();

        dialogo1 = 3;
        cantidad1 = 0;
        ultimoCaracter1 = millis();

        sonido[0].play();

    } else if (pantalla == 4) {

        visita1 = true

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;

        } else if (cantidad1 < textoActual1.length) {
            cantidad1 = textoActual1.length;

        } else {
            pantalla = 3;
            sonido[2].play();
        }
    } else if (pantalla == 3 && distancia2 < 50) {
        pantalla = 5;

        dialogo = 2;
        cantidad = 0;
        ultimoCaracter = millis();

        dialogo1 = 4;
        cantidad1 = 0;
        ultimoCaracter1 = millis();

        sonido[0].play();

    } else if (pantalla == 5) {

        visita2 = true

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;

        } else if (cantidad1 < textoActual1.length) {
            cantidad1 = textoActual1.length;

        } else {
            pantalla = 3;
            sonido[2].play();
        }
    } else if (pantalla == 3 && distancia3 < 50) {
        pantalla = 6;
        sonido[0].play();

        dialogo = 2;
        cantidad = 0;
        ultimoCaracter = millis();

        dialogo1 = 5;
        cantidad1 = 0;
        ultimoCaracter1 = millis();

    } else if (pantalla == 6) {

        visita3 = true

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;

        } else if (cantidad1 < textoActual1.length) {
            cantidad1 = textoActual1.length;

        } else {
            pantalla = 3;
            sonido[2].play();
        }
    } else if (pantalla == 3 && distancia4 < 50) {
        pantalla = 7;
        sonido[0].play();

        dialogo = 2;
        cantidad = 0;
        ultimoCaracter = millis();

        dialogo1 = 6;
        cantidad1 = 0;
        ultimoCaracter1 = millis();

    } else if (pantalla == 7) {

        visita4 = true

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;

        } else if (cantidad1 < textoActual1.length) {
            cantidad1 = textoActual1.length;

        } else {
            pantalla = 3;
            sonido[2].play();
        }
    } else if (pantalla == 3 && distancia5 < 50) {
        pantalla = 8;
        sonido[0].play();

        dialogo = 2;
        cantidad = 0;
        ultimoCaracter = millis();

        dialogo1 = 7;
        cantidad1 = 0;
        ultimoCaracter1 = millis();

    } else if (pantalla == 8) {

        visita5 = true

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;

        } else if (cantidad1 < textoActual1.length) {
            cantidad1 = textoActual1.length;

        } else {
            pantalla = 3;

        }
    } else if (pantalla == 9) {

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;
        } else {


            dialogo = 9
            cantidad = 0
            ultimoCaracter = millis()
            pantalla = 10

        }
    } else if (pantalla == 10 && distancia5 < 50) {
        pantalla = 11;
        sonido[7].play();

        // Diálogo de la Micha
        dialogo = 9;
        cantidad = 0;
        ultimoCaracter = millis();

        // Diálogo del acusado
        dialogo1 = 10;
        cantidad1 = 0;
        ultimoCaracter1 = millis();

        // Diálogo del testigo
        dialogo2 = 11;
        cantidad2 = 0;
        ultimoCaracter2 = millis();

    } else if (pantalla == 11) {

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;

        } else if (cantidad1 < textoActual1.length) {
            cantidad1 = textoActual1.length;

        } else if (cantidad2 < textoActual2.length) {
            cantidad2 = textoActual2.length;

        } else {
            pantalla = 13;
            sonido[4].play();

            dialogo = 14;
            cantidad = 0;
            ultimoCaracter = millis();
        }
    } else if (pantalla == 13) {


        if (cantidad < textoActual.length) {

            cantidad = textoActual.length;

        } else {

            if (mouseX > 290 && mouseX < 510 &&
                mouseY > 372 && mouseY < 428) {

                pantalla = 10;
                sonido[2].play();

            }
        }
    } else if (pantalla == 10 && distancia1 < 50) {
        pantalla = 14;
        sonido[7].play();

        // Diálogo de la Micha
        dialogo = 9;
        cantidad = 0;
        ultimoCaracter = millis();

        // Diálogo del acusado
        dialogo1 = 10;
        cantidad1 = 0;
        ultimoCaracter1 = millis();

        // Diálogo del testigo
        dialogo2 = 11;
        cantidad2 = 0;
        ultimoCaracter2 = millis();

    } else if (pantalla == 14) {

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;

        } else if (cantidad1 < textoActual1.length) {
            cantidad1 = textoActual1.length;

        } else if (cantidad2 < textoActual2.length) {
            cantidad2 = textoActual2.length;

        } else {
            pantalla = 13;
            sonido[4].play();

            dialogo = 14;
            cantidad = 0;
            ultimoCaracter = millis();
        }
    } else if (pantalla == 10 && distancia2 < 50) {
        pantalla = 15;
        sonido[7].play();

        // Diálogo de la Micha
        dialogo = 9;
        cantidad = 0;
        ultimoCaracter = millis();

        // Diálogo del acusado
        dialogo1 = 10;
        cantidad1 = 0;
        ultimoCaracter1 = millis();

        // Diálogo del testigo
        dialogo2 = 11;
        cantidad2 = 0;
        ultimoCaracter2 = millis();

    } else if (pantalla == 15) {

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;

        } else if (cantidad1 < textoActual1.length) {
            cantidad1 = textoActual1.length;

        } else if (cantidad2 < textoActual2.length) {
            cantidad2 = textoActual2.length;

        } else {
            pantalla = 13;
            sonido[4].play();

            dialogo = 14;
            cantidad = 0;
            ultimoCaracter = millis();
        }
    } else if (pantalla == 10 && distancia4 < 50) {
        pantalla = 16;
        sonido[7].play();

        // Diálogo de la Micha
        dialogo = 9;
        cantidad = 0;
        ultimoCaracter = millis();

        // Diálogo del acusado
        dialogo1 = 10;
        cantidad1 = 0;
        ultimoCaracter1 = millis();

        // Diálogo del testigo
        dialogo2 = 11;
        cantidad2 = 0;
        ultimoCaracter2 = millis();

    } else if (pantalla == 16) {

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;

        } else if (cantidad1 < textoActual1.length) {
            cantidad1 = textoActual1.length;

        } else if (cantidad2 < textoActual2.length) {
            cantidad2 = textoActual2.length;

        } else {
            pantalla = 13;
            sonido[4].play();
            dialogo = 14;
            cantidad = 0;
            ultimoCaracter = millis();
        }
    } else if (pantalla == 10 && distancia3 < 50) {
        pantalla = 12;
        sonido[7].play();

        // Diálogo de la Micha
        dialogo = 9;
        cantidad = 0;
        ultimoCaracter = millis();

        // Diálogo del acusado
        dialogo1 = 12;
        cantidad1 = 0;
        ultimoCaracter1 = millis();

        // Diálogo del testigo
        dialogo2 = 13;
        cantidad2 = 0;
        ultimoCaracter2 = millis();

    } else if (pantalla == 12) {

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;

        } else if (cantidad1 < textoActual1.length) {
            cantidad1 = textoActual1.length;

        } else if (cantidad2 < textoActual2.length) {
            cantidad2 = textoActual2.length;

        } else {
            pantalla = 17;
            sonido[5].play();

            dialogo = 15;
            cantidad = 0;
            ultimoCaracter = millis();
        }

    } else if (pantalla == 17) {

        if (cantidad < textoActual.length) {
            cantidad = textoActual.length;

        } else {
            pantalla = 18;
            sonido[3].play();


            // Primer diálogo de los créditos
            dialogo = 18;
            cantidad = 0;
            ultimoCaracter = millis();

            // Segundo diálogo de los créditos
            dialogo1 = 19;
            cantidad1 = 0;
            ultimoCaracter1 = millis();

            // Reiniciar la subida de las imágenes
            subidaIniciada = false;
            tiempoInicioSubida = 0;
        }
    } else if (pantalla == 18 && cantidad1 == textoActual1.length && mouseX > boton18X && mouseX < boton18X + boton18Ancho && mouseY > boton18Y && mouseY < boton18Y + boton18Alto) {

        pantalla = 0;
        sonido[2].play();

        dialogo = 0;
        cantidad = 0;
        ultimoCaracter = millis();

        visita1 = false;
        visita2 = false;
        visita3 = false;
        visita4 = false;
        visita5 = false;

    }

}




var boton18X = 10;
var boton18Y = 273;
var boton18Ancho = 239;
var boton18Alto = 56;