const projectCategories = {

  "ESP-Projekte": [
    {
      title: "Space Invaders - aktualisierter Bau",
      description: "Space Invaders mit OLED-Display und Potentiometer aktualisierter.",
      specs: ["2x Steckbrett", "1x ESP32", "0.96\" I2C OLED", "1x Buzzer", "1x Potentiometer"],
      date: "Mai 2025",
      image: "img/space_invaders_neu1.webp",
  },
  {
      title: "Präsentations Klicker mit ESP32 auch als F13 und F14 Tasten nutzbar", 
      description: "Ein einfacher Klicker für Präsentationen, per bluetooth gesteuert mit einem Touch sensor.",
      specs: ["1x ESP32", "2x TTP223B"],
      date: "8.8.2025",
      image: "img/esp32_klicker1.webp",
      
  },
  {
      title: "Flappybird",
      description: "Flappybird Spiel mit dem ESP32.",
      specs: ["1x ESP32","1x Steckbrett","0.96\" I2C OLED","1x Button"],
      date: "1.8.2025",
      image: "img/Flappybird1.webp",
      image2: "img/Flappybird2.webp",
      image3: "img/Videos/Flappybird3.mp4",
      videoThumbnail: "img/Thumbnail/Flappybird3.webp"
  },
  //{
    //  title: "ESP32 Chat",
      //description: "Ein ESP32 der einen WiFi Chat Server betreibt.",
      //specs: ["1x ESP32"],
      //date: "10.8.2025",
      //image: "img/esp_chat1.webp",


  //},
  {
      title: "ESP8266 Licht an und aus schalten",
      description: "Ein ESP8266 schaltet ein Licht ein und aus.(das bild ist von https://github.com/Enjoy-Mechatronics/ESP8266-Smart-Switch)",
      specs: ["1x ESP8266", "1x LED", "1x 220Ω Widerstand"],
      date: "15.8.2025",
      image: "img/Circuit-Diagram.webp",
      
  },
  {
      title: "ESP8266 Deauther",
      description: "Ein ESP8266 death Github",
      specs: ["1x ESP8266"],
      date: "12.8.2025",
      image: "img/esp_deauther1.webp",


  },
  {
      title: "ESP32-C3 1,54Inch E-Ink Display von Waveshare",
      description: "ESP32-C3 1,54 Zoll E-Ink Display Es ist ein einfaches Projekt für den ESP32-C3  bsp. die Uhrzeit zuzeigen. Idee von (@VolosProjects auf YouTube).", 
      specs: ["1x ESP32-C3", "1x 1,54 Zoll E-Ink Display von Waveshare"],
      date: "15.8.2025",
      image: "img/esp32_c3_eink1.webp",
      
  },
  ],
     "Raspberry Pi Pico 2/Pico WH": [
  {
      title: "Raspberry Pi Pico 2",
      description: "Eine einafaches an und aus der eingebauten LED mit MicroPython.",
      specs: ["1x Raspberry Pi Pico 2", "MicroPython"],
      date: "15.8.2025",
      image: "img/pico_led1.webp",
      image2: "img/pico_led2.webp",
      
  }, 
  {
      title: "Raspberry Pi Pico 2 - External LED",
      description: "Ein Raspberry Pi Pico 2 schaltet eine externe LED ein und aus. Es ist ein einfaches Projekt um die GPIO Pins des Pico 2 zu testen(das aller erstemal den pico 2 benutzt).",
      specs: ["1x Raspberry Pi Pico 2", "1x LED", "1x 220Ω Widerstand"],
      date: "15.8.2025",
      image: "img/pico_led_ext1.webp",
      image2: "img/pico_led_ext2.webp",

  },
  {

      title: "Raspberry Pi Pico 2 - GIF Display",
      description: "Ein Raspberry Pi Pico 2 mit einem OLED Display das GIFs anzeigen kann. Es ist ein lustiges Projekt um die Möglichkeiten des Pico 2 zu zeigen.",
      date: "15.8.2025",
      specs: ["1x Raspberry Pi Pico 2", "1x OLED Display", "MicroPython"],
      image: "img/pico_gif1.webp",
      image3: "img/Videos/pico_gif2.mp4",
      videoThumbnail: "img/Thumbnail/pico_gif1.webp",
  },
  {
      title: "Raspberry Pi Pico WH - Tisch uhr",
      description: "Ein Raspberry Pi Pico WH mit einem OLED Display das die aktuelle Zeit anzeigt. Es ist ein einfaches Projekt um die Möglichkeiten des Pico WH zu zeigen.",
      date: "15.8.2025",
      specs: ["1x Raspberry Pi Pico WH", "1x OLED Display", "MicroPython",],
      image: "img/pico_uhr1.webp",
      image2: "img/pico_uhr2.webp",
      image3: "img/pico_uhr3.webp",
  
  },
  {
      title: "Namens schild mit einem E-Ink Display.",
      description:"Ein  Pi Pico das mit einem E-Ink Display mit meinem Namen",
      date: "22.5.26",
      specs:["Pi Pico alle versionen", "E-Ink Display",],
      image: "img/pico_namensschild1.webp",
      image2: "img/pico_namensschild2.webp",
      image3: "img/pico_namensschild3.webp",
   },
    {
      title: "RP2350 Board von Waveshare (Pi Pico 2) Emulatoren",
      description: "GitHub REPO hat mir die aufmerksamkeit auf das Waveshare RP2350 Board gebracht.Ich nutze es als Emulatoren Hub für GBA, NES, SMS und GB per Bootloader. Es ist ein lustiges Projekt, https://github.com/fhoedemakers/pico-bootLoader",
      date: "8.8.2026",
      specs: ["RP2350 Board von Waveshare", "Bootloader", "GBA Emulator", "NES Emulator", "SMS Emulator"],
      image: "img/pico_rp2350_1.webp",
      image2: "img/pico_rp2350_2.webp",
    },  
  ],
  
  
  "Arduino UNO R3 Projekte": [
  {
      title: "LED-Roulette",
      description: "5 LEDs mit Zufallswurf.",
      specs: ["1x Steckbrett", "5x LED","5x 220Ω Widerstand"],
      date: "18.5.2025",
      image: "img/led-roulette1.webp",
      image2: "img/led-roulette2.webp",
      image3: "img/Videos/led-roulette3.mp4",
      videoThumbnail: "img/Thumbnail/led-roulette3.webp"
  },
  {
      title: "Space Invaders - alte Version",
      description: "Space Invaders mit OLED-Display und Potentiometer. Alte Version hier ohne, weil mein Potentiometer kaputt ging :(",
      specs: ["1x Steckbrett", "1x Arduino UNO R3", "0.96\" SPI OLED", "1x Potentiometer"],
      date: "Mai 2025",
      image: "img/space_invaders_alt1.webp",
  },
  {
      title: "Servo Gate",
      description: "Ein gate das mit einem ultraschall sensor geöffnet und geschlossen wird. Es ist mehr ein Test ob die Servos funktionieren, aber es ist trotzdem ganz lustig geworden.",
      specs: ["1x Servo Motor","xy Jumper Kabel"],
      date: "30.8.2025",
      image: "img/Servo1.webp",
      image2: "img/Servo2.webp", 
  },
  //{
    //  title: "Arduino UNO R3 - RGB-LED- Selber steuern",
      //description: "Ein Arduino UNO R3 der eine RGB-LED steuert. Es ist ein einfaches Projekt dazu ist ein 0.92\" SPI OLED verbunden der die HEX-Werte anzeigt.",
      //specs: ["1x Arduino UNO R3", "1x RGB-LED", "1x 0.92\" SPI OLED","1x Potentiometer"],
      //date: "19.7.2025",
      //image: "img/arduino_rgb_led1.webp",
  //},
  ],

  
  "Raspberry Pi's ": [
  {
      title: "Raspberry Pi Lite with E-Ink Display (Universal)",
      description: "Ich habe ein E-Ink Display übrig gehabt dabei ist mir eigefallen ich habe vom besten Lehrer der welt ein Pi 2 übrig gehabt. Ich habe das E-Ink Display mit dem Pi 2 verbunden und bissel mit python gecodet und Zack ich kann Pi OS lite mit eiem E-Ink nutzen.",
      specs: ["1x Raspberry Pi 2", "1x E-Ink Display", "1x Micro SD Karte Min 8GB"],
      date: "15.8.2025",
      image: "img/pi2_eink3.webp",
      image3: "img/Videos/pi2_eink3.mp4",
      videoThumbnail: "img/Thumbnail/pi2_eink3.webp",
    },

  {
      title: "Raspberry Pi 5",
      description: "Server tool für ein Minecraft Server, man kann damit den Server starten, stoppen und neustarten. Es zeigt auch die Server Konsole man kann mit modifikationen auch speielen.",
      specs: ["Raspberry Pi 5", "Minecraft Server", "Playit"],
      date: "In Arbeit",
      image: "img/pi5.webp",
      image2: "img/pi5_1.webp",
      
  },
    
  { 
      title: "Raspberry Pi Zero 2W P4wnP1 A.L.O.A.",
      description: "Ein Raspberry Pi Zero 2W mit P4wnP1 A.L.O.A. installiert. Es ist ein Tool für Penetrationstests und kann als USB-Gadget fungieren, um verschiedene Angriffe durchzuführen.",
      specs: ["1x Raspberry Pi Zero 2W", "P4wnP1 A.L.O.A.", "Pi OS Lite","Micro SD Karte Min 16GB"],
      date: "15.8.2025",
      image: "img/pi_zero2w1.webp",
  },
  {
      title: "Pwny (Pwnagotchi)",
      description: "Ein Rasberry Pi Zero 2W der WiFi Pakete abfängt die man später ablesen kann (nutzbar auch auf anderen Raspberry Pi's).",
      specs: ["1x Raspberry Pi Zero 2W", "1x 16GB Micro SD-Kart", ""],
      date: "29.4.26",
      image: "img/pwny1.webp",
      image2: "img/pwny2.webp",


  }, 
  {
      title: "Raspberry Pi Zero 2W Bjorn's WiFi Wiking not mine picture",
      description: "Bjorn",
      specs: ["Bjorn", "Bjorn", "Bjorn"],
      date: "Bjorn",
      image: "img/pi_zero2w_bjorn1.webp",
  },

  {
      title: "Raspberry Pi 2",
      description: "Ich habe ein Raspberry PI 2 von meinem Klassen Lehrer bekommen! Ich habe nur basic sachen mit dem PI image gemacht, wie z.B. Recalbox installiert und ein bisschen mit PI OS rumgespielt. Ich habe auch ein bisschen mit Python und GPIO Pins rumgespielt, aber nichts großes gemacht.",
      date: "20.2.2026",
      specs: ["Raspberry Pi 2", "Recalbox", "Python", "GPIO Pins"],
      image: "img/raspberry_pi2.webp",
      image2: "img/raspberry_pi2.webp",
      image3: "img/raspberry_pi2.webp",
  },

  ],
  
  
  "Modding": [
  {
      title: "3DS Modding",
      description: "Modifizierter Nintendo 3DS mit neuer Software. Mehr Hilfe bei https://3ds.hacks.guide/",
      specs: ["Nintendo 3DS", "Homebrew Launcher", "Micro SD Karte Min 32GB"],
      date: "2025",
      image: "img/3ds_mod1.webp",
  },
  {
      title: "Samsung S6 Edge Modding",
      description: "Modifizierter Samsung S6 Edge mit neuer Software.(Unoffical Custom ROM LineageOS Andorid 11 mit Gapps) OEM entsperrt. Bootloader entsperrt. Odin ist Benötigt.",
      specs: ["Samsung S6 Edge", "Custom ROM", "Micro SD Karte Min 8GB"],
      date: "23.12.2025",
      image: "img/s6_edge_mod1.webp",
      image2: "img/s6_edge_mod2.webp",
  },
  {
      title: "Samsung J5  Modding",
      description: "Modifizierter Samsung J5 mit neuer Software.(Unoffical Custom ROM LineageOS Andorid 11 mit Gapps) OEM entsperrt. Bootloader entsperrt. Odin ist Benötigt.",
      specs: ["Samsung J5", "Custom ROM", "Micro SD Karte Min 8GB"],
      date: "20.12.2025",
      image: "img/j5_mod1.webp",
      image2: "img/j5_mod2.webp",
  },
  {
      title:"Microsoft Lumia 640 Modding",
      description: "Modifizierter Microsoft Lumia 640 mit neuer Software.(Bootloader entsperrt.) Jailbreak ist Benötigt. Guide: https://www.youtube.com/watch?v=Uz0npcZxet8&t=576s Es werden 2 Custom Softwares, Insterliert Per Appdloyer CMD Injector und Live Store damit funktioniert der Microsoft Store inkulusive custom Apps, Wie Youtbe oder Discord",
      specs: ["Microsoft Lumia 640", "PC ", "Jailbreak", ""],
      date: "20.12.2025",
      image: "img/lumia640_mod1.webp",
      image2: "img/lumia640_mod2.webp",
  }
  ],  
  
  
  "Nur mit Strom/Steckbrett(Basic)": [
  {
      title: "Lichtschaltung",
      description: "Eine LED wird per Knopfdruck ausgeschaltet. Lässt man den Knopf los, geht die andere LED an.",
      specs: ["1x Steckbrett", "2x LED","1x Knopf", "1x 220Ω Widerstand"],
      date: "16.4.2025",
      image: "img/lichtpoten1.webp",
      image2: "img/lichtpoten2.webp",
  },
  {
      title: "LED-Helligkeit",
      description: "Eine einfache Lichtsteuerung mit einem Potentiometer.",
      specs: ["1x Steckbrett","1x LED", "1x Potentiometer", "1x 220Ω Widerstand"],
      date: "16.4.2025",
      image: "img/led-helligkeit1.webp",
      image2: "img/led-helligkeit2.webp",
  },
  {
      title: "Buzzer Peep",
      description: "Ein Buzzer piept, bis ein Knopf gedrückt wird. Lässt man ihn los, piept er weiter.",
      specs: ["1x Steckbrett", "1x LED","1x 220Ω Widerstand", "1x Button", "1x Aktiver Buzzer"],
      date: "16.4.2025",
      image: "img/buzzer_peep1.webp",
  },
  {
      title: "Stolperfalle",
      description: "Stolperfalle ohne das Stolpern halt.",
      specs: ["1x Steckbrett", "1x LED", "1x 10KΩ Widerstand", "1x BC547 Transistor", "1x LDR", "1x Buzzer", "1x Laser"],
      date: "1.8.2025",
      image: "img/Stolerfalle1.webp",
      image2: "img/Stolerfalle2.webp",
  },
  {
      title: "Fan zu abkühlen",
      description: "Ein kleiner Lüfter der jemanden schön abkühlen kann mit ca. 60dB.",
      specs: ["1x Steckbrett", "Handvoll mit Jumper-Kabeln", "1x DC Motor", "1x Potentiometer"],
      date: "4.8.2025",
      image: "img/Fan1.webp",
      image2: "img/Fan2.webp",
      image3: "img/Videos/Fan3.mp4",
      videoThumbnail: "img/Thumbnail/Fan2.webp",
  },
  ],
};

const projectsDiv = document.getElementById('projects');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const searchInput = document.getElementById('searchInput');

let currentLanguage = 'de';

const translations = {


  
// ===== PROFILE TRANSLATIONS =====
"Elektronik Enthusiast der zeigen möchte das Alter kaum was sagt": {
  en: "Electronics enthusiast who wants to show that age hardly matters."
},
"Schaut euch die Projekte an und Habt Spaß! Dazu brauche ich eine meinung zu meiner website.": {
  en: "Check out the projects and have fun! I also need an opinion on my website."
},
 "Meldet euch bei mir per Mail:": { en: "Contact me via email:" },
"Abgeschlossene Projekte": { en: "Completed Projects" },
"Jahre Erfahrung": { en: "Years of Experience" },
"Verschiedene Boards": { en: "Different Boards" },



  // Category names
  "ESP-Projekte": { en: "ESP Projects" },
  "Arduino UNO R3 Projekte": { en: "Arduino UNO R3 Projects" },
  "Raspberry Pi Zero 2W": { en: "Raspberry Pi Zero 2W" },
  "Raspberry Pi Pico 2": { en: "Raspberry Pi Pico 2" },
  "Raspberry Pi Pico 2W/WH": { en: "Raspberry Pi Pico 2W/WH" },
  "Raspberry Pi 2": { en: "Raspberry Pi 2" },
  "Raspberry Pi 5": { en: "Raspberry Pi 5" },
  "Modding": { en: "Modding" },
  "Nur mit Strom/Steckbrett(Basic)": { en: "Power/Breadboard Only (Basic)" },

  // Project titles and descriptions
  //ESP Projekte
  "Space Invaders - aktualisierter Bau": { en: "Space Invaders - Updated Build" },
  "Space Invaders mit OLED-Display und Potentiometer aktualisierter.": { en: "Space Invaders with OLED display and updated potentiometer." },
  "Präsentations Klicker mit ESP32 auch als F13 und F14 Tasten nutzbar": { en: "Presentation Clicker with ESP32 also usable as F13 and F14 keys" },
  "Ein einfacher Klicker für Präsentationen, per bluetooth gesteuert mit einem Touch sensor.": { en: "A simple clicker for presentations, controlled via Bluetooth with a touch sensor." },
  "Flappybird": { en: "Flappybird" },
  "Flappybird Spiel mit dem ESP32.": { en: "Flappybird game with the ESP32." },
  "ESP8266 Licht an und aus schalten": { en: "ESP8266 Light On/Off" },
  "Ein ESP8266 schaltet ein Licht ein und aus.(das bild ist von https://github.com/Enjoy-Mechatronics/ESP8266-Smart-Switch)": { en: "An ESP8266 that turns a light on and off.(the image is from https://github.com/Enjoy-Mechatronics/ESP8266-Smart-Switch)" },
  "ESP32 Chat": { en: "ESP32 Chat" },
  "Ein ESP32 der einen WiFi Chat Server betreibt.": { en: "An ESP32 that runs a WiFi Chat Server." },
  "ESP8266 Deauther": { en: "ESP8266 Deauther" },
  "Ein ESP8266 death Github": { en: "An ESP8266 Deauther tool on Github." },
  "ESP32-C3 1,54Inch E-Ink Display von Waveshare": { en: "ESP32-C3 1.54 Inch E-Ink Display from Waveshare" },
  "ESP32-C3 1,54 Zoll E-Ink Display Es ist ein einfaches Projekt für den ESP32-C3  bsp. die Uhrzeit zuzeigen. Idee von (@VolosProjects auf YouTube).": { en: "ESP32-C3 1.54 inch E-Ink Display. It's a simple project for the ESP32-C3 to display the time, for example. Idea from (@VolosProjects on YouTube)." },
  //Arduino UNO R3
  "LED-Roulette": { en: "LED Roulette" },
  "5 LEDs mit Zufallswurf.": { en: "5 LEDs with random selection." },
  "Space Invaders - alte Version": { en: "Space Invaders - Old Version" },
  "Space Invaders mit OLED-Display und Potentiometer. Alte Version hier ohne, weil mein Potentiometer kaputt ging :(": { en: "Space Invaders with OLED display and potentiometer. Old version without it because my potentiometer broke :(" },
  "Servo Gate": { en: "Servo Gate" },
  "Ein gate das mit einem ultraschall sensor geöffnet und geschlossen wird. Es ist mehr ein Test ob die Servos funktionieren, aber es ist trotzdem ganz lustig geworden.": { en: "A gate that is opened and closed with an ultrasonic sensor. It is more of a test to see if the servos work, but it was still quite fun." },
  "Arduino UNO R3 - RGB-LED- Selber steuern": { en: "Arduino UNO R3 - Control RGB LED Yourself" },
  "Ein Arduino UNO R3 der eine RGB-LED steuert. Es ist ein einfaches Projekt dazu ist ein 0.92\" SPI OLED verbunden der die HEX-Werte anzeigt.": { en: "An Arduino UNO R3 that controls an RGB LED. It's a simple project with a 0.92SPI OLED connected that displays the HEX values." },
  //Raspberry Pi Zero 2W
  "Raspberry Pi Zero 2W P4wnP1 A.L.O.A.": { en: "Raspberry Pi Zero 2W P4wnP1 A.L.O.A." },
  "Raspberry Pi Lite with E-Ink Display (Universal)": {en : "Raspberry Pi Lite with E-Ink Display (Universal)"},
  "Ich habe ein E-Ink Display übrig gehabt dabei ist mir eigefallen ich habe vom besten Lehrer der welt ein Pi 2 übrig gehabt. Ich habe das E-Ink Display mit dem Pi 2 verbunden und bissel mit python gecodet und Zack ich kann Pi OS lite mit eiem E-Ink nutzen.": { en: "I had an E-Ink display left over and it occurred to me that I had a Pi 2 left over from the best teacher in the world. I connected the E-Ink display to the Pi 2 and coded a bit with Python, and voila, I can use Pi OS Lite with an E-Ink display." },
   "Ein Raspberry Pi Zero 2W mit P4wnP1 A.L.O.A. installiert. Es ist ein Tool für Penetrationstests und kann als USB-Gadget fungieren, um verschiedene Angriffe durchzuführen.": { en: "A Raspberry Pi Zero 2W with P4wnP1 A.L.O.A. installed. It is a tool for penetration testing and can function as a USB gadget to perform various attacks." }, 
  "Pwny (Pwnagotchi)": { en: "Pwny (Pwnagotchi)"},
  "Ein Rasberry Pi Zero 2W der WiFi Pakete abfängt die man später ablesen kann (nutzbar auch auf anderen Raspberry Pi's).": { en: "A Raspberry Pi Zero 2W that intercepts WiFi packets that can be read later (also usable on other Raspberry Pis)." },
  "Raspberry Pi Zero 2W Bjorn's WiFi Wiking": { en: "Raspberry Pi Zero 2W Bjorn's WiFi Wiking" },
  "Bjorn": { en: "Bjorn" },

  //Raspberry Pi Pico 2
  "Raspberry Pi Pico 2": { en: "Raspberry Pi Pico 2" },
  "Eine einafaches an und aus der eingebauten LED mit MicroPython.": { en: "A simple on and off of the built-in LED with MicroPython." },
  "Raspberry Pi Pico 2 - GIF Display": { en: "Raspberry Pi Pico 2 - GIF Display" },
  "Ein Raspberry Pi Pico 2 mit einem OLED Display das GIFs anzeigen kann. Es ist ein lustiges Projekt um die Möglichkeiten des Pico 2 zu zeigen.": { en: "A Raspberry Pi Pico 2 with an OLED display that can show GIFs. It's a fun project to showcase the capabilities of the Pico 2." },
  "Raspberry Pi Pico 2 - External LED": { en: "Raspberry Pi Pico 2 - External LED" },
  "Ein Raspberry Pi Pico 2 schaltet eine externe LED ein und aus. Es ist ein einfaches Projekt um die GPIO Pins des Pico 2 zu testen(das aller erstemal den pico 2 benutzt).": { en: "A Raspberry Pi Pico 2 turns an external LED on and off. It's a simple project to test the GPIO pins of the Pico 2 (the very first time using the Pico 2)." },
  //Raspberry Pi Pico 2W/WH
  "Raspberry Pi Pico WH - Tisch uhr": { en: "Raspberry Pi Pico WH - Table Clock" },                                                                                     //HIER BEARBEITEN
  "Ein Raspberry Pi Pico WH mit einem OLED Display das die aktuelle Zeit anzeigt. Es ist ein einfaches Projekt um die Möglichkeiten des Pico WH zu zeigen.": { en: "A Raspberry Pi Pico WH with an OLED display that shows the current time. It's a simple project to demonstrate the capabilities of the Pico WH." },
  //Raspberry pico namens schild
  "Namens schild mit einem E-Ink Display.": { en: "an Name Tag with an E-Ink Display" },
  "Ein  Pi Pico das mit einem E-Ink Display mit meinem Namen": { en:"An Pi Pico that has an E-Ink Display  with my name" },
  //Raspberry pico RP2350 Board
  "RP2350 Board von Waveshare (Pi Pico 2) Emulatoren": { en: "RP2350 Board from Waveshare (Pi Pico 2) Emulators" },
  "GitHub REPO hat mir die aufmerksamkeit auf das Waveshare RP2350 Board gebracht.Ich nutze es als Emulatoren Hub für GBA, NES, SMS und GB per Bootloader. Es ist ein lustiges Projekt, https://github.com/fhoedemakers/pico-bootLoader": { en: "GitHub REPO has brought my attention to the Waveshare RP2350 Board. I use it as an emulator hub for GBA, NES, SMS and GB via bootloader. It's a fun project, https://github.com/fhoedemakers/pico-bootLoader" },
  //PI2
  "Raspberry Pi 2": { en: "Raspberry Pi 2" },
  //Projekt Raspberry Pi 2
  "Ich habe ein Raspberry PI 2 von meinem Klassen Lehrer bekommen! Ich habe nur basic sachen mit dem PI image gemacht, wie z.B. Recalbox installiert und ein bisschen mit PI OS rumgespielt. Ich habe auch ein bisschen mit Python und GPIO Pins rumgespielt, aber nichts großes gemacht.": { en: "I got a Raspberry Pi 2 from my class teacher! I only did basic stuff with the Pi image, like installing Recalbox and playing around with Pi OS. I also played a bit with Python and GPIO pins, but didn't do anything big." },
  //PI 5
  "Raspberry Pi 5": { en: "Raspberry Pi 5" },

  //Projekte Raspberry Pi 5
  "Server tool für ein Minecraft Server, man kann damit den Server starten, stoppen und neustarten. Es zeigt auch die Server Konsole man kann mit modifikationen auch speielen.": { en: "Server tool for a Minecraft server, you can use it to start, stop, and restart the server. It also shows the server console and you can play with modifications." },
  //Modding
  "3DS Modding": { en: "3DS Modding" },
  "Modifizierter Nintendo 3DS mit neuer Software. Mehr Hilfe bei https://3ds.hacks.guide/": { en: "Modified Nintendo 3DS with new software. More help at https://3ds.hacks.guide/" },
  "Samsung S6 Edge Modding": { en: "Samsung S6 Edge Modding" },
  "Modifizierter Samsung S6 Edge mit neuer Software.(Unoffical Custom ROM LineageOS Andorid 11 mit Gapps) OEM entsperrt. Bootloader entsperrt. Odin ist Benötigt.": { en: "Modified Samsung S6 Edge with new software. (Unofficial Custom ROM LineageOS Android 11 with Gapps) OEM unlocked. Bootloader unlocked. Odin required." },
  "Samsung J5  Modding": { en: "Samsung J5 Modding" },
  "Modifizierter Samsung J5 mit neuer Software.(Unoffical Custom ROM LineageOS Andorid 11 mit Gapps) OEM entsperrt. Bootloader entsperrt. Odin ist Benötigt.": { en: "Modified Samsung J5 with new software. (Unofficial Custom ROM LineageOS Android 11 with Gapps) OEM unlocked. Bootloader unlocked. Odin required." },
  "Microsoft Lumia 640 Modding": { en: "Microsoft Lumia 640 Modding" },
  "Modifizierter Microsoft Lumia 640 mit neuer Software.(Bootloader entsperrt.) Jailbreak ist Benötigt. Guide: https://www.youtube.com/watch?v=Uz0npcZxet8&t=576s Es werden 2 Custom Softwares, Insterliert Per Appdloyer CMD Injector und Live Store damit funktioniert der Microsoft Store inkulusive custom Apps, Wie Youtbe oder Discord": { en: "Modified Microsoft Lumia 640 with new software. (Bootloader unlocked.) Jailbreak required. Guide: https://www.youtube.com/watch?v=Uz0npcZxet8&t=576s Two custom softwares are installed via Appdloyer CMD Injector and Live Store, allowing the Microsoft Store to function, including custom apps like YouTube or Discord." },
  //Nur mit Strom/Steckbrett
  "Lichtschaltung": { en: "Light Switch" },
  "Eine LED wird per Knopfdruck ausgeschaltet. Lässt man den Knopf los, geht die andere LED an.": { en: "One LED turns off when a button is pressed. Release the button and another LED turns on." },
  "LED-Helligkeit": { en: "LED Brightness" },
  "Eine einfache Lichtsteuerung mit einem Potentiometer.": { en: "Simple light control with a potentiometer." },
  "Buzzer Peep": { en: "Buzzer Beep" },
  "Ein Buzzer piept, bis ein Knopf gedrückt wird. Lässt man ihn los, piept er weiter.": { en: "A buzzer beeps until a button is pressed. Release it and it keeps beeping." },
  "Stolperfalle": { en: "Tripwire Alarm" },
  "Stolperfalle ohne das Stolpern halt.": { en: "Tripwire without the tripping." },
  "Was könnte der neue Teaser sein?": { en: "What could the new teaser be?" },
  "Fan zu abkühlen": { en: "Cooling Fan" },
  "Ein kleiner Lüfter der jemanden schön abkühlen kann mit ca. 60dB.": { en: "A small fan that can cool someone down at about 60dB." },
  // Common terms
  "Komponente": { en: "Component" },
  "Datum": { en: "Date" },
  "Projekt öffnen": { en: "Open Project" },
  "mehr": { en: "more" },
};

function translate(text) {
  if (currentLanguage === 'de') return text;
  return translations[text]?.en || text;
}

const btn = document.getElementById("contactBtn");
const card = document.getElementById("contactCard");
btn.onclick = () => {
    card.classList.toggle("show");
};

document.addEventListener("click", e => {
    if(!card.contains(e.target) && !btn.contains(e.target)){
        card.classList.remove("show");
    }

});

function makeChip(text, badgeText = null) {
  const chip = document.createElement("span");
  chip.className = "chip";
  chip.innerHTML = `${badgeText ? `<span class="badge">${translate(badgeText)}</span>` : ""}${escapeHtml(text)}`;
  return chip;
}


function translateStaticTexts() {

  const subtitle = document.querySelector('.profile-subtitle');
  if (subtitle) {
    subtitle.textContent = translate(
      "Elektronik Enthusiast der zeigen möchte das Alter kaum was sagt"
    );
  }

  
  const description = document.querySelector('.profile-description');
  if (description) {
    description.textContent = translate(
      "Schaut euch die Projekte an und Habt Spaß! Dazu brauche ich eine meinung zu meiner website."
    );
  }
const mailText = document.querySelector('.mailText');

if (mailText) {
  mailText.innerHTML = translate(
    "Meldet euch bei mir per Mail:"
  ) + ` <a href="mailto:Joshkao@protonmail.me">Joshkao@protonmail.me</a>`;
}

document.querySelectorAll('.profile-stat-label').forEach(el => {

  
  if (!el.dataset.original) {
    el.dataset.original = el.textContent.trim();
  }

  el.textContent = translate(el.dataset.original);
});

}


function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function injectProjectSlideAnimations() {
  if (document.getElementById('project-slide-animations')) return;

  const style = document.createElement('style');
  style.id = 'project-slide-animations';
  style.textContent = `
    .project-category {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.55s ease, transform 0.55s ease;
    }
    .project-category.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    .project-card {
      opacity: 0;
      transform: translateY(30px) scale(0.98);
      transition: opacity 0.45s ease, transform 0.45s ease;
      will-change: transform, opacity;
    }
    .project-card.is-visible {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
    `;

  document.head.appendChild(style);
}

function createProjectCard(project) {
  const card = document.createElement('div');
  card.className = 'project-card project-card-animated';
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', translate(project.title) + ' ' + translate('Projekt öffnen'));

  const truncateDescription = (text, maxLength = 100) => {
    const translated = translate(text);
    return translated.length > maxLength ? translated.substring(0, maxLength) + '...' : translated;
  };

card.innerHTML = `
  ${project.image ? 
    `<img src="${project.image}" alt="${translate(project.title)}" class="project-image">`
    :
    `<div class="project-image placeholder">Kein Bild</div>`
  }
  <h3>${translate(project.title)}</h3>
  <p>${truncateDescription(project.description)}</p>
  <small class="date">${project.date}</small>
`;
  const specs = Array.isArray(project.specs) ? project.specs : [];
  if (specs.length) {
    const chipsWrap = document.createElement('div');
    chipsWrap.className = 'chips';
    const maxVisible = 3;
    specs.slice(0, maxVisible).forEach((s, i) => {
      chipsWrap.appendChild(makeChip(s, i === 0 ? "Komponente" : null));
    });
    const remaining = specs.length - maxVisible;
    if (remaining > 0) {
      const moreChip = document.createElement('span');
      moreChip.className = 'chip';
      moreChip.innerHTML = `<span class="badge">+${remaining}</span> ${translate('mehr')}`;
      chipsWrap.appendChild(moreChip);
    }
    card.appendChild(chipsWrap);
  }

  card.onclick = () => openModal(project);
  card.onkeypress = (e) => { if (e.key === 'Enter') openModal(project); };

  return card;
}

let currentImages = [];
let selectedIndex = 0;

function linkifyText(text) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.replace(urlRegex, (url) => {
    return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`;
  });
}

function openModal(project) {
  currentImages = [];

  if (project.image) currentImages.push({ type: 'image', src: project.image });
  if (project.image2) currentImages.push({ type: 'image', src: project.image2 });
  if (project.image3) {
    if (project.image3.toLowerCase().endsWith('.mp4')) {
      currentImages.push({ type: 'video', src: project.image3 });
    } else {
      currentImages.push({ type: 'image', src: project.image3 });
    }
  }

  selectedIndex = 0;
  const selected = currentImages[0];

  const mediaHtml = selected && selected.type === 'video'
    ? `<video id="main-img" class="project-image" controls>
         <source src="${selected.src}" type="video/mp4">
         Dein Browser unterstützt kein Video.
       </video>`
    : `<img id="main-img" src="${selected ? selected.src : ''}" alt="${translate(project.title)}" class="project-image">`;

  const descriptionText = translate(project.description);
  const linkedDescription = linkifyText(descriptionText);

  modalBody.innerHTML = `
    <h2 id="modalTitle">${translate(project.title)}</h2>
    <p>${linkedDescription}</p>
    <ul>${(project.specs || []).map(s => `<li>${s}</li>`).join('')}</ul>
    <p class="date">${translate('Datum')}: ${project.date}</p>
    ${mediaHtml}
    <div class="image-gallery">
      ${currentImages.map((item, i) => {
        let thumbSrc = '';
        if(item.type === 'video') {
          thumbSrc = project.videoThumbnail || 'https://via.placeholder.com/100x70?text=Video';
        } else {
          thumbSrc = item.src;
        }
        return `<img src="${thumbSrc}" data-index="${i}" alt="Bild ${i + 1}" class="${i === 0 ? 'selected' : ''}">`;
      }).join('')}
    </div>
  `;

  modal.style.display = 'flex';
  modal.focus();

  const galleryImgs = modalBody.querySelectorAll('.image-gallery img');
  galleryImgs.forEach(img => { img.onclick = () => { selectImage(parseInt(img.dataset.index)); }; });
}

function selectImage(index) {
  if (index === selectedIndex) return;
  selectedIndex = index;

  const container = document.getElementById('main-img');
  const selected = currentImages[index];
  let newElement;

  if (selected.type === 'video') {
    newElement = document.createElement('video');
    newElement.id = 'main-img';
    newElement.className = 'project-image';
    newElement.controls = true;
    const source = document.createElement('source');
    source.src = selected.src;
    source.type = 'video/mp4';
    newElement.appendChild(source);
  } else {
    newElement = document.createElement('img');
    newElement.id = 'main-img';
    newElement.className = 'project-image';
    newElement.src = selected.src;
    newElement.alt = 'Bild';
  }

  container.replaceWith(newElement);

  const galleryImgs = modalBody.querySelectorAll('.image-gallery img');
  galleryImgs.forEach(img => { img.classList.toggle('selected', parseInt(img.dataset.index) === index); });
}

function closeModal() { modal.style.display = 'none'; modalBody.innerHTML = ''; }
modal.onclick = function(event) { if (event.target === modal) closeModal(); };
document.addEventListener('keydown', function(e) { if (e.key === "Escape" && modal.style.display === 'flex') closeModal(); });

function renderProjects(filter = '') {
  projectsDiv.innerHTML = '';
  injectProjectSlideAnimations();

  for (const [category, projects] of Object.entries(projectCategories)) {
    const filtered = projects.filter(proj =>
      proj.title.toLowerCase().includes(filter.toLowerCase()) ||
      proj.description.toLowerCase().includes(filter.toLowerCase())
    );
    if (filtered.length === 0) continue;

    const catDiv = document.createElement('div');
    catDiv.className = 'project-category';
    const h2 = document.createElement('h2'); h2.textContent = translate(category); catDiv.appendChild(h2);

    const container = document.createElement('div'); container.className = 'project-container';
    filtered.forEach((proj, index) => {
      const card = createProjectCard(proj);
      card.style.transitionDelay = `${index * 60}ms`;
      container.appendChild(card);
    });
    catDiv.appendChild(container);
    projectsDiv.appendChild(catDiv);

    requestAnimationFrame(() => {
      catDiv.classList.add('is-visible');
      const cards = catDiv.querySelectorAll('.project-card');
      cards.forEach((card, index) => {
        setTimeout(() => card.classList.add('is-visible'), index * 70);
      });
    });
  }
}



document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});


document.querySelectorAll(".imp-title").forEach(title => {
  title.addEventListener("click", () => {
    const content = title.nextElementSibling;
    content.classList.toggle("open");
  });
});


const toTop = document.getElementById("toTop");

if (toTop) {
  window.addEventListener("scroll", () => {
    toTop.style.display = window.scrollY > 300 ? "block" : "none";
  });

  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loaded");
});

document.addEventListener("keydown", (e) => {
  if (modal.style.display !== 'flex') return;

  if (e.key === "ArrowRight") {
    selectImage((selectedIndex + 1) % currentImages.length);
  }
  if (e.key === "ArrowLeft") {
    selectImage((selectedIndex - 1 + currentImages.length) % currentImages.length);
  }
});

searchInput.addEventListener('input', (e) => { renderProjects(e.target.value); });

/// Language toggle button 
const langToggle = document.getElementById('langToggle');
if (langToggle) {
  langToggle.addEventListener('click', () => {
    currentLanguage = currentLanguage === 'de' ? 'en' : 'de';
    langToggle.textContent = currentLanguage === 'de' ? '🇬🇧 EN' : '🇩🇪 DE';

    renderProjects(searchInput.value);
    translateStaticTexts(); // 
  });
}

renderProjects();
translateStaticTexts();
