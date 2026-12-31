import coffeeImg from "./assets/coffee_cup.jpg" ;
import ispyImg from "./assets/ispy_homebrew.jpg";
import hikeImg from "./assets/hiking.jpg"
import woodImg from "./assets/woodcarving.jpg"
import crochetImg from "./assets/crochet.jpg"
import birdImg from "./assets/bird_draw.jpg"
import runImg from "./assets/running_shoes.jpg"
import {type Tag} from "./tags";

export type Hobby = {
    title: string;
    image: string;
    imageFile: string;
    details: string;
    id: number;
    tags: Tag[];
    punchFile: string;
    punchImage: string;
    punchGoal: number;
};

export const builtinImages: Record<string, string> = {
  "builtin:coffee": coffeeImg,
  "builtin:ispy": ispyImg,
  "builtin:hiking": hikeImg,
  "builtin:woodcarving": woodImg,
  "builtin:crochet": crochetImg,
  "builtin:running": runImg,
  "builtin:draw": birdImg
}