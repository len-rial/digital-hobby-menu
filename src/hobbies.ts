import coffeeImg from "./assets/coffee_cup.jpg" ;
import ispyImg from "./assets/ispy_homebrew.jpg";
import hikeImg from "./assets/hiking.jpg"
import woodImg from "./assets/woodcarving.jpg"
import crochetImg from "./assets/crochet.jpg"
import birdImg from "./assets/bird_draw.jpg"
import runImg from "./assets/running_shoes.jpg"
import {TAGS, type Tag} from "./tags";

export type Hobby = {
    title: string;
    image: string;
    details: string;
    tags: Tag[];
};

export const hobbies: Hobby[] = [
    { title: "Coffee", details: "Drinking coffee at local coffee shops.",
  image: coffeeImg, tags: ["social", "reflective"] },
    { title: "Homemade iSpy", details: "Make your own iSpy! Why not!",
  image: ispyImg, tags: ["creative"] },
  { title: "Hiking", details: "Explore new places outside.",
  image: hikeImg, tags: ["physical"] },
  { title: "Woodcarving", details: "Carve something useful out of wood.",
  image: woodImg, tags: ["creative"] },
  { title: "Crochet", details: "Do some fiber arts!",
  image: crochetImg, tags: ["creative"] },
  { title: "Running", details: "Get outside and work off some stress.",
  image: runImg, tags: ["physical"] },
  { title: "Draw", details: "Create some nice art by hand.",
  image: birdImg, tags: ["creative"] },
  
  ];