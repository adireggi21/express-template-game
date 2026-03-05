// import { loadWeapons } from "../utility/weapon.js"
import { Weapon } from "../models/weapon.js";

export const index = async (req, res) => {
    const weapons = await Weapon.find()

    res.render("weapon/index", {
        title: "The Unknown Soldier - Weapons",
        weapons
    })
}