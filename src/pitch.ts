export const DRAFT_V1 =
  "Tonight's pizza weighs exactly 1 kg and carries 144 g of protein, all from the supermarket. " +
  "Dough: 250 g bread flour, 280 g 0% Greek yogurt, 10 g baking powder; mix, knead 1 minute, press thin on parchment. " +
  "Sauce: 100 g passata blitzed with 80 g cottage cheese until silky. " +
  "Top with 160 g low-moisture mozzarella, 70 g seared chicken breast, 30 g turkey pepperoni, 20 g Parmesan. " +
  "Slide onto a sheet pan preheated upside down at 250 C; bake 14 minutes until the rim blisters, the cheese bubbles and the pepperoni curls into crisp cups. " +
  "Eight slices, 18 g protein each.";

export const V2_AUDIT = [
  "v1 opened like a spreadsheet and never called itself a high-protein pizza.",
  "The crust got no sensory sell; only the rim and cheese did.",
  "No-yeast, no-rise speed was implied, not promised.",
] as const;

export const DRAFT_V2 =
  "This 1 kg high-protein pizza packs 144 g of protein from supermarket staples. " +
  "No-yeast dough: knead 250 g bread flour, 280 g 0% Greek yogurt and 10 g baking powder for a minute, press thin; it bakes tangy and chewy. " +
  "Blitz 100 g passata with 80 g cottage cheese into a creamy sauce. " +
  "Pile on 160 g low-moisture mozzarella, 70 g seared chicken breast, 30 g turkey pepperoni, 20 g Parmesan. " +
  "Slide it on parchment onto an upturned sheet pan preheated at 250 C. " +
  "In 14 minutes the rim is leopard-spotted, the cheese bubbles and the pepperoni curls into crisp cups. " +
  "Eight slices, 18 g protein each.";

export const V3_AUDIT = [
  "Reorder into the cook's real sequence: heat the pan before mixing.",
  "Move the sensory payoff to the bite: leopard-spotted, tangy, chewy crust.",
  "Cut 'creamy sauce' and 'from supermarket staples' cadence; open with 'Tonight'.",
] as const;

export const DRAFT_V3 =
  "Tonight: a 1 kg high-protein pizza with 144 g of protein, all from the supermarket. " +
  "Heat an upturned sheet pan at 250 C. " +
  "Knead 250 g bread flour, 280 g 0% Greek yogurt and 10 g baking powder for a minute, no yeast, then press thin on parchment. " +
  "Blitz 100 g passata with 80 g cottage cheese until silky. " +
  "Pile on 160 g low-moisture mozzarella, 70 g seared chicken breast, 30 g turkey pepperoni and 20 g Parmesan. " +
  "Slide it onto the hot pan for 14 minutes: a leopard-spotted, tangy, chewy crust, bubbling cheese, pepperoni curled into crisp cups. " +
  "Eight slices, 18 g protein each.";

export const PITCH = DRAFT_V3;
